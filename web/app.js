/* moonsat web demo — data precomputed by MoonBit (web/data.js). */
"use strict";

const D = window.MOONSAT;
const N = D.meta.n;
const STEP = D.meta.step;
const T0 = D.meta.t0;
const OBS = { lat: D.meta.lat, lon: D.meta.lon };
const PLANES = ["#f5a04b", "#4368d9", "#66a9ea"];
const PLANE_NAMES = ["GEO", "IGSO", "MEO"];
const PLANE_LABELS = ["GEO 定点", "IGSO 8 字", "MEO 中圆"];
const SATS = D.sats.map((s) => ({
  prn: s[0],
  plane: s[1],
  lat: s[2],
  lon: s[3],
  az: s[4],
  el: s[5],
  h: s[6],
  cls: s[7],
}));

let pos = 72; // fractional frame cursor for smooth playback
let idx = 72; // integer frame index for lookups
let playing = false;
let mask = 5;
let pinnedField = null;
let liveTrack = null;
let sppStation = null;
let dopSeries = [];

const $ = (id) => document.getElementById(id);
const mapCanvas = $("map");
const skyCanvas = $("sky");
const sparkCanvas = $("spark");
const mapTip = $("mapTip");

const pad2 = (x) => String(x).padStart(2, "0");

function timeLabel() {
  const sow = T0 + idx * STEP;
  const s = sow % 86400;
  return `${pad2(Math.floor(s / 3600))}:${pad2(Math.floor((s % 3600) / 60))}`;
}

function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 1;
  const h = canvas.clientHeight || 1;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

/* ---------------- ground track map ---------------- */

function drawMap() {
  const { ctx, w, h } = setupCanvas(mapCanvas);
  const X = (lonDeg) => ((lonDeg + 180) / 360) * w;
  const Y = (latDeg) => ((90 - latDeg) / 180) * h;

  ctx.clearRect(0, 0, w, h);
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "rgba(238, 244, 252, 0.9)");
  bg.addColorStop(1, "rgba(228, 236, 247, 0.9)");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // graticule
  ctx.lineWidth = 1;
  for (let lon = -180; lon <= 180; lon += 30) {
    ctx.strokeStyle = lon === 0 ? "rgba(29,36,51,0.16)" : "rgba(29,36,51,0.06)";
    ctx.beginPath();
    ctx.moveTo(X(lon), 0);
    ctx.lineTo(X(lon), h);
    ctx.stroke();
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    ctx.strokeStyle = lat === 0 ? "rgba(29,36,51,0.16)" : "rgba(29,36,51,0.06)";
    ctx.beginPath();
    ctx.moveTo(0, Y(lat));
    ctx.lineTo(w, Y(lat));
    ctx.stroke();
  }

  // city markers
  const cities = [
    [39.9, 116.4, "北京"],
    [31.2, 121.5, "上海"],
    [23.1, 113.3, "广州"],
    [29.7, 91.1, "拉萨"],
    [43.8, 87.6, "乌鲁木齐"],
  ];
  ctx.fillStyle = "rgba(29,36,51,0.38)";
  ctx.font = '10px "SF Mono", ui-monospace, monospace';
  for (const [lat, lon, name] of cities) {
    ctx.beginPath();
    ctx.arc(X(lon), Y(lat), 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText(name, X(lon) + 5, Y(lat) + 3);
  }

  if (sppStation) {
    const sx = X(sppStation.lon);
    const sy = Y(sppStation.lat);
    ctx.strokeStyle = "#3f5fd6";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(sx, sy, 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sx - 10, sy);
    ctx.lineTo(sx + 10, sy);
    ctx.moveTo(sx, sy - 10);
    ctx.lineTo(sx, sy + 10);
    ctx.stroke();
    ctx.fillStyle = "#3f5fd6";
    ctx.font = '11px "PingFang SC", sans-serif';
    ctx.fillText("SPP 观测站", sx + 10, sy - 8);
  }

  // full-day tracks: highlight GEO and IGSO curves so the 8-shaped loops stand out
  for (const s of SATS) {
    const alpha = s.plane === 0 ? "70" : s.plane === 1 ? "55" : "20";
    ctx.strokeStyle = PLANES[s.plane] + alpha;
    ctx.lineWidth = s.plane === 2 ? 1.0 : 1.5;
    strokeTrack(ctx, s, 0, N - 1, X, Y);
  }

  // 3-hour fading trails + current dots
  const K = 18;
  for (const s of SATS) {
    const from = Math.max(0, idx - K);
    ctx.lineWidth = 1.8;
    for (let i = from; i < idx; i++) {
      const a = ((i - from) / K) * 0.85;
      ctx.strokeStyle = hexA(PLANES[s.plane], a);
      segment(ctx, s, i, i + 1, X, Y);
    }
    const x = X(s.lon[idx]);
    const y = Y(s.lat[idx]);
    ctx.save();
    ctx.shadowColor = PLANES[s.plane];
    ctx.shadowBlur = 9;
    ctx.fillStyle = PLANES[s.plane];
    ctx.beginPath();
    ctx.arc(x, y, 3.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // live track decoded in the browser by MoonBit
  if (liveTrack) {
    ctx.strokeStyle = "rgba(255, 179, 92, 0.95)";
    ctx.lineWidth = 1.7;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    let pen = false;
    let prevLon = 0;
    for (const p of liveTrack) {
      const lat = p[0];
      const lon = p[1];
      const x = X(lon);
      const y = Y(lat);
      if (!pen || Math.abs(lon - prevLon) > 180) {
        ctx.moveTo(x, y);
        pen = true;
      } else {
        ctx.lineTo(x, y);
      }
      prevLon = lon;
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "rgba(255, 179, 92, 0.95)";
    ctx.font = '10px "SF Mono", ui-monospace, monospace';
    ctx.fillText("D1 现场解码轨迹", 10, h - 24);
  }

  ctx.fillStyle = "rgba(29,36,51,0.42)";
  ctx.font = '11px "SF Mono", ui-monospace, monospace';
  ctx.fillText("星下点 · 等经纬投影 · CGCS2000", 10, h - 10);
}

function strokeTrack(ctx, s, i0, i1, X, Y) {
  ctx.beginPath();
  let pen = false;
  for (let i = i0; i <= i1; i++) {
    const x = X(s.lon[i]);
    const y = Y(s.lat[i]);
    if (!pen) {
      ctx.moveTo(x, y);
      pen = true;
    } else if (Math.abs(s.lon[i] - s.lon[i - 1]) > 180) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.stroke();
}

function segment(ctx, s, i0, i1, X, Y) {
  if (Math.abs(s.lon[i1] - s.lon[i0]) > 180) return;
  ctx.beginPath();
  ctx.moveTo(X(s.lon[i0]), Y(s.lat[i0]));
  ctx.lineTo(X(s.lon[i1]), Y(s.lat[i1]));
  ctx.stroke();
}

function hexA(hex, alpha) {
  const v = Math.round(alpha * 255)
    .toString(16)
    .padStart(2, "0");
  return hex + v;
}

/* map hover */
mapCanvas.addEventListener("mousemove", (ev) => {
  const rect = mapCanvas.getBoundingClientRect();
  const mx = ev.clientX - rect.left;
  const my = ev.clientY - rect.top;
  let best = null;
  let bestD = 14;
  for (const s of SATS) {
    const x = ((s.lon[idx] + 180) / 360) * rect.width;
    const y = ((90 - s.lat[idx]) / 180) * rect.height;
    const d = Math.hypot(mx - x, my - y);
    if (d < bestD) {
      bestD = d;
      best = s;
    }
  }
  if (best) {
    mapTip.classList.add("on");
    mapTip.style.left = mx + "px";
    mapTip.style.top = my + "px";
    mapTip.innerHTML = `C${String(best.prn).padStart(2, "0")} · ${best.cls}（${PLANE_LABELS[best.plane]}）<br>${best.lat[idx].toFixed(
      2
    )}°, ${best.lon[idx].toFixed(2)}° · 高度 ${best.h[idx].toFixed(1)} km`;
  } else {
    mapTip.classList.remove("on");
  }
});
mapCanvas.addEventListener("mouseleave", () => mapTip.classList.remove("on"));

/* ---------------- sky plot ---------------- */

function drawSky() {
  const { ctx, w, h } = setupCanvas(skyCanvas);
  const cx = w / 2;
  const cy = h / 2;
  const R = Math.min(w, h) * 0.46;

  ctx.clearRect(0, 0, w, h);
  const bg = ctx.createRadialGradient(cx, cy, 4, cx, cy, R + 8);
  bg.addColorStop(0, "rgba(255,255,255,0.9)");
  bg.addColorStop(1, "rgba(236,242,250,0.7)");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // rings
  ctx.strokeStyle = "rgba(29,36,51,0.10)";
  ctx.lineWidth = 1;
  for (const el of [0, 30, 60]) {
    const r = R * (1 - el / 90);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    if (el > 0) {
      ctx.fillStyle = "rgba(29,36,51,0.3)";
      ctx.font = '9px "SF Mono", ui-monospace, monospace';
      ctx.fillText(`${el}°`, cx + 3, cy - r - 3);
    }
  }
  // cardinal spokes
  ctx.beginPath();
  ctx.moveTo(cx - R, cy);
  ctx.lineTo(cx + R, cy);
  ctx.moveTo(cx, cy - R);
  ctx.lineTo(cx, cy + R);
  ctx.stroke();
  ctx.fillStyle = "rgba(29,36,51,0.45)";
  ctx.font = '10px "SF Mono", ui-monospace, monospace';
  ctx.fillText("N", cx - 4, cy - R - 6);
  ctx.fillText("S", cx - 4, cy + R + 14);
  ctx.fillText("E", cx + R + 6, cy + 3);
  ctx.fillText("W", cx - R - 14, cy + 3);

  // mask ring
  if (mask > 0) {
    ctx.setLineDash([3, 5]);
    ctx.strokeStyle = "rgba(245, 160, 75, 0.55)";
    ctx.beginPath();
    ctx.arc(cx, cy, R * (1 - mask / 90), 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // all-day arcs
  for (const s of SATS) {
    ctx.strokeStyle = PLANES[s.plane] + "30";
    ctx.lineWidth = 1;
    ctx.beginPath();
    let pen = false;
    for (let i = 0; i < N; i++) {
      if (s.el[i] < 0) {
        pen = false;
        continue;
      }
      const r = R * (1 - s.el[i] / 90);
      const a = (s.az[i] * Math.PI) / 180;
      const x = cx + r * Math.sin(a);
      const y = cy - r * Math.cos(a);
      if (!pen) {
        ctx.moveTo(x, y);
        pen = true;
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
  }

  // current positions above mask
  const visible = SATS.filter((s) => s.el[idx] >= mask);
  for (const s of visible) {
    const r = R * (1 - s.el[idx] / 90);
    const a = (s.az[idx] * Math.PI) / 180;
    const x = cx + r * Math.sin(a);
    const y = cy - r * Math.cos(a);
    ctx.save();
    ctx.shadowColor = PLANES[s.plane];
    ctx.shadowBlur = 8;
    ctx.fillStyle = PLANES[s.plane];
    ctx.beginPath();
    ctx.arc(x, y, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = "rgba(29,36,51,0.55)";
    ctx.font = '9px "SF Mono", ui-monospace, monospace';
    ctx.fillText(`P${s.prn}`, x + 5, y - 4);
  }

  ctx.fillStyle = "rgba(29,36,51,0.42)";
  ctx.font = '10px "SF Mono", ui-monospace, monospace';
  ctx.fillText(`天顶图 · 北京 39.9°N 116.4°E · ${timeLabel()}`, 8, h - 8);
}

/* ---------------- metrics + sparkline ---------------- */

function inv4Js(m) {
  const a = new Array(32);
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      a[i * 8 + j] = m[i * 4 + j];
      a[i * 8 + 4 + j] = i === j ? 1 : 0;
    }
  }
  for (let col = 0; col < 4; col++) {
    let piv = col;
    let best = Math.abs(a[col * 8 + col]);
    for (let r = col + 1; r < 4; r++) {
      const v = Math.abs(a[r * 8 + col]);
      if (v > best) { best = v; piv = r; }
    }
    if (best < 1e-12) return null;
    if (piv !== col) {
      for (let j = 0; j < 8; j++) {
        const t = a[col * 8 + j];
        a[col * 8 + j] = a[piv * 8 + j];
        a[piv * 8 + j] = t;
      }
    }
    const d = a[col * 8 + col];
    for (let j = 0; j < 8; j++) a[col * 8 + j] /= d;
    for (let r = 0; r < 4; r++) {
      if (r !== col && a[r * 8 + col] !== 0) {
        const f = a[r * 8 + col];
        for (let j = 0; j < 8; j++) a[r * 8 + j] -= f * a[col * 8 + j];
      }
    }
  }
  const out = new Array(16);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) out[i * 4 + j] = a[i * 8 + 4 + j];
  return out;
}

// Same normal matrix G^T G and mask rule as MoonBit dop() (ICD H rows in local ENU).
function computeDopFrame(i, maskDeg) {
  const rows = [];
  for (const s of SATS) {
    if (s.el[i] < maskDeg) continue;
    const el = (s.el[i] * Math.PI) / 180;
    const az = (s.az[i] * Math.PI) / 180;
    const ue = Math.cos(el) * Math.sin(az);
    const un = Math.cos(el) * Math.cos(az);
    const uu = Math.sin(el);
    rows.push(-ue, -un, -uu, 1);
  }
  const nvis = rows.length / 4;
  const t = T0 + i * STEP;
  if (nvis < 4) return [t, nvis, null, null, null];
  const g = new Array(16).fill(0);
  for (let k = 0; k < nvis; k++) {
    for (let a = 0; a < 4; a++) {
      for (let b = 0; b < 4; b++) g[a * 4 + b] += rows[k * 4 + a] * rows[k * 4 + b];
    }
  }
  const q = inv4Js(g);
  if (!q) return [t, nvis, null, null, null];
  return [
    t,
    nvis,
    Math.sqrt(q[0] + q[5] + q[10] + q[15]),
    Math.sqrt(q[0] + q[5]),
    Math.sqrt(q[10]),
  ];
}

function recomputeDop() {
  dopSeries = [];
  for (let i = 0; i < N; i++) dopSeries.push(computeDopFrame(i, mask));
}

function currentDop() {
  return dopSeries[idx];
}

function updateMetrics() {
  const [t, nvis, gdop, hdop, vdop] = currentDop();
  const gdopEl = $("gdop");
  if (gdop == null) {
    gdopEl.textContent = "--";
    gdopEl.style.color = "";
  } else {
    gdopEl.textContent = gdop.toFixed(2);
    gdopEl.style.color = gdop < 2 ? "#2f9e6a" : gdop < 5 ? "#d9822b" : "#d64545";
  }
  $("hdop").textContent = hdop == null ? "--" : hdop.toFixed(2);
  $("vdop").textContent = vdop == null ? "--" : vdop.toFixed(2);
  $("nvis").textContent = nvis;

  const visible = SATS.filter((s) => s.el[idx] >= mask).sort((a, b) => b.el[idx] - a.el[idx]);
  const list = $("visList");
  list.innerHTML = "";
  for (const s of visible.slice(0, 6)) {
    const chip = document.createElement("span");
    chip.className = "chip ghost";
    chip.style.borderLeft = `3px solid ${PLANES[s.plane]}`;
    chip.textContent = `P${s.prn} ${s.el[idx].toFixed(0)}°`;
    list.appendChild(chip);
  }
  if (visible.length === 0) {
    list.innerHTML = '<span class="chip ghost">无可见卫星</span>';
  }
}

function drawSpark() {
  const { ctx, w, h } = setupCanvas(sparkCanvas);
  ctx.clearRect(0, 0, w, h);
  const vals = dopSeries.map((d) => d[2]);
  let maxV = 6;
  for (const v of vals) if (v != null && v > maxV) maxV = v;
  const X = (i) => (i / (N - 1)) * (w - 8) + 4;
  const Y = (v) => h - 6 - (v / maxV) * (h - 14);

  // area
  ctx.beginPath();
  let pen = false;
  for (let i = 0; i < N; i++) {
    const v = vals[i];
    if (v == null) {
      pen = false;
      continue;
    }
    const x = X(i);
    const y = Y(v);
    if (!pen) {
      ctx.moveTo(x, y);
      pen = true;
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.strokeStyle = "rgba(79,124,247,0.9)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.lineTo(X(N - 1), h - 2);
  ctx.lineTo(X(0), h - 2);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, "rgba(79,124,247,0.22)");
  grad.addColorStop(1, "rgba(245,160,75,0.05)");
  ctx.fillStyle = grad;
  ctx.fill();

  // cursor
  const v = currentDop()[2];
  ctx.strokeStyle = "rgba(29,36,51,0.28)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(X(idx), 2);
  ctx.lineTo(X(idx), h - 2);
  ctx.stroke();
  if (v != null) {
    ctx.fillStyle = "#f5a04b";
    ctx.beginPath();
    ctx.arc(X(idx), Y(v), 3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "rgba(29,36,51,0.4)";
  ctx.font = '9px "SF Mono", ui-monospace, monospace';
  ctx.fillText(`GDOP 24h · max ${maxV.toFixed(1)}`, 6, 10);
}

/* ---------------- D1 frame explorer ---------------- */

const FIELD_COLORS = {
  header: "#a7bdf5",
  status: "#f6d9a8",
  clock: "#f4c09a",
  iono: "#bcd9f2",
  ephem: "#c9cdfa",
};

function fieldCategory(name) {
  if (["Pre", "FraID", "SOW"].includes(name)) return "header";
  if (["SatH1", "AODC", "URAI", "AODE", "WN"].includes(name)) return "status";
  if (["t_oc", "TGD1", "TGD2", "a0", "a1", "a2"].includes(name)) return "clock";
  if (/^[αβ]/.test(name)) return "iono";
  return "ephem";
}

function buildFrameExplorer() {
  const rows = $("sfRows");
  rows.innerHTML = "";
  for (let sf = 1; sf <= 3; sf++) {
    const row = document.createElement("div");
    row.className = "sf-row";
    const label = document.createElement("div");
    label.className = "sf-label";
    label.textContent = `SF${sf} · 300 bit → 10 × (11+4 | 2×11+2×4)`;
    row.appendChild(label);

    const bits = document.createElement("div");
    bits.className = "bits";
    for (let w = 0; w < 10; w++) {
      const word = document.createElement("div");
      word.className = "word";
      const parity = document.createElement("div");
      parity.className = "parity";
      parity.style.width = w === 0 ? `${(4 / 30) * 100}%` : `${(8 / 30) * 100}%`;
      word.appendChild(parity);
      bits.appendChild(word);
    }

    for (const f of D.d1.fields.filter((x) => x[0] === sf)) {
      const [, name, segs, raw, phys] = f;
      for (let k = 0; k < segs.length; k += 2) {
        const start = segs[k];
        const len = segs[k + 1];
        const el = document.createElement("div");
        el.className = "field";
        const wPct = Math.max((len / 300) * 100, 0.7);
        el.style.left = `${((start - 1) / 300) * 100}%`;
        el.style.width = `${wPct}%`;
        el.style.background = FIELD_COLORS[fieldCategory(name)];
        el.dataset.sf = sf;
        el.dataset.name = name;
        if (len >= 14) {
          const span = document.createElement("span");
          span.textContent = name;
          el.appendChild(span);
        }
        el.addEventListener("mouseenter", () => showField(f, el, false));
        el.addEventListener("mouseleave", () => {
          if (pinnedField === null) resetPanel();
        });
        el.addEventListener("click", () => {
          pinnedField = f;
          for (const x of document.querySelectorAll(".field.pinned")) x.classList.remove("pinned");
          el.classList.add("pinned");
          showField(f, el, true);
        });
        bits.appendChild(el);
      }
    }
    row.appendChild(bits);
    rows.appendChild(row);
  }

  const hex = $("hexText");
  hex.textContent = D.d1.sf
    .map(
      (h, i) =>
        `SF${i + 1} ${h}\n`.replace(/(.{60})/g, "$1\n").trimEnd()
    )
    .join("\n\n");
}

function showField(f, el, pinned) {
  const [sf, name, segs, raw, phys] = f;
  const panel = $("fieldPanel");
  const width = segs.reduce((acc, _, i) => (i % 2 === 1 ? acc + segs[i] : acc), 0);
  const segText = [];
  for (let k = 0; k < segs.length; k += 2) {
    segText.push(`[${segs[k]}..${segs[k] + segs[k + 1] - 1}]`);
  }
  panel.innerHTML = `
    <div class="panel-title">${name}</div>
    <div class="panel-sf">SF${sf} · ${width} bit · ${segs.length / 2} 段${pinned ? " · 已固定" : ""}</div>
    <div class="panel-row"><span>原始值</span><b>${raw}</b></div>
    <div class="panel-row"><span>物理量</span><b>${phys || "—"}</b></div>
    <div class="panel-segs">比特位 ${segText.join(" ")}（1-based 发送位序，含 BCH 边界跳段）</div>
  `;
}

function resetPanel() {
  $("fieldPanel").innerHTML = '<div class="panel-empty">悬停或点击任一位域查看解码细节</div>';
}

/* ---------------- interleave visual ---------------- */

function buildInterleave() {
  const host = $("interleave");
  const il = D.d1 && D.d1.interleave;
  if (!host || !il) return;
  const air = Array.from(il.air);
  const data = Array.from(il.data);
  const airHtml = air
    .map((b, i) => {
      let cls;
      if (i < 22) cls = i % 2 === 0 ? "g1" : "g2";
      else cls = (i - 22) % 2 === 0 ? "p1" : "p2";
      return `<span class="il-bit ${cls}">${b}</span>`;
    })
    .join("");
  const dataHtml = data
    .map((b, i) => `<span class="il-bit ${i < 11 ? "g1" : "g2"}${i === 11 ? " sep" : ""}">${b}</span>`)
    .join("");
  host.innerHTML = `
    <div class="il-title">字 2（30 bit）发射位序 → 解交织恢复数据顺序（ICD 5.1.3：22 位信息按 11+11 顺序分组再交织）</div>
    <div class="il-row">${airHtml}</div>
    <div class="il-arrow">▼ <b>解交织</b>：X¹₁X²₁… 奇位 → 组 1（X¹），偶位 → 组 2（X²）；两组码字先做 BCH 纠错，再把信息位拼回 <b>D1..D11 | D12..D22</b></div>
    <div class="il-row">${dataHtml}</div>
    <div class="il-legend">
      <span><i style="background:#f7c896"></i>组 1 信息位（11）</span>
      <span><i style="background:#a9c1f7"></i>组 2 信息位（11）</span>
      <span><i style="background:repeating-linear-gradient(45deg,rgba(120,130,165,.35) 0 3px,#eef1f7 3px 6px)"></i>BCH 校验位（4 + 4）</span>
    </div>`;
}

/* ---------------- shared clock ---------------- */

function render() {
  $("clock").textContent = timeLabel();
  $("clockSub").textContent = `SOW ${T0 + idx * STEP} · 第 ${idx + 1}/${N} 帧（10 min 步进）`;
  $("slider").value = String(idx);
  drawMap();
  drawSky();
  drawSpark();
  updateMetrics();
}

// setInterval instead of requestAnimationFrame: keeps the clock moving even
// when the tab is backgrounded (rAF is fully suspended in hidden tabs).
setInterval(() => {
  if (!playing) {
    return;
  }
  pos = (pos + 0.05 * 6) % N; // 6 frames/s => full day in 24 s
  idx = Math.floor(pos) % N;
  render();
}, 50);

$("play").addEventListener("click", () => {
  playing = !playing;
  $("play").textContent = playing ? "⏸ 暂停" : "▶ 播放";
});

$("slider").addEventListener("input", (ev) => {
  pos = Number(ev.target.value);
  idx = Math.floor(pos) % N;
  render();
});

$("mask").addEventListener("change", (ev) => {
  mask = Number(ev.target.value);
  recomputeDop();
  render();
});

window.addEventListener("resize", () => render());

window.setLiveTrack = (track) => {
  liveTrack = track;
  window.__liveTrack = track;
  drawMap();
};

window.setSppStation = (lat, lon) => {
  sppStation = { lat, lon };
  drawMap();
};

window.getSimSow = () => T0 + idx * STEP;

/* legend */
(function buildLegend() {
  const el = $("planeLegend");
  const counts = [0, 0, 0];
  for (const s of SATS) counts[s.plane]++;
  PLANES.forEach((c, i) => {
    const span = document.createElement("span");
    span.innerHTML = `<i style="background:${c}"></i>${PLANE_NAMES[i]} ${counts[i]} 颗`;
    el.appendChild(span);
  });
})();

buildFrameExplorer();
buildInterleave();
recomputeDop();
render();
