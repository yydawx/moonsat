/* moonsat web demo — live MoonBit computation in the browser for the map,
   sky plot and DOP; D1 frame layout data comes from web/data.js. */
"use strict";

const D = window.MOONSAT;
const OBS = { lat: 39.9042, lon: 116.4074 };
const PLANES = ["#f5a04b", "#4368d9", "#66a9ea"];
const GROUP_CLS = ["GEO", "IGSO", "MEO"];
const GROUP_LABELS = ["GEO 定点", "IGSO 8 字", "MEO 中圆"];
const N = 145;
const STEP = 600;

// BDT civil epoch 2006-01-01 00:00:00; BDT - UTC = 4 s (no leap seconds in BDT).
const BDT_EPOCH_MS = Date.UTC(2006, 0, 1, 0, 0, 0);
const BDT_MINUS_UTC = 4.0;

function realBdtSec() {
  return (Date.now() - BDT_EPOCH_MS) / 1000 + BDT_MINUS_UTC;
}

function fmtBdt(absSec, withSec = true) {
  const iso = new Date(BDT_EPOCH_MS + absSec * 1000).toISOString();
  return (withSec ? iso.slice(0, 19) : iso.slice(0, 16)).replace("T", " ");
}

let simBdt = realBdtSec();
let dayStartAbs = Math.floor(simBdt / 86400) * 86400;
let playing = true;   // auto-play on open
let speed = 300;      // default accelerated playback so motion is visible at once
let mask = 5;

let bridge = null;
let liveLoaded = false;
let series = null;    // reference curves & DOP curve for the displayed day
let seriesKey = "";
let curSats = [];
let curDop = { nvis: 0, gdop: null, hdop: null, vdop: null };
let liveTrack = null;
let sppStation = null;
let pinnedField = null;
let lastLegendSig = "";
let lastChipSig = "";

const $ = (id) => document.getElementById(id);
const mapCanvas = $("map");
const skyCanvas = $("sky");
const sparkCanvas = $("spark");
const mapTip = $("mapTip");

const pad2 = (x) => String(x).padStart(2, "0");
const sowNow = () => ((simBdt % 604800) + 604800) % 604800;
const dayStartSow = () => ((dayStartAbs % 604800) + 604800) % 604800;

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

function hexA(hex, alpha) {
  const v = Math.round(alpha * 255).toString(16).padStart(2, "0");
  return hex + v;
}

function rebuildSeries() {
  if (!bridge) return;
  series = JSON.parse(bridge.frameSeriesJson(dayStartSow(), OBS.lat, OBS.lon, mask));
  seriesKey = `${dayStartSow()}:${mask}`;
}

function render() {
  if (!bridge) return;
  const key = `${dayStartSow()}:${mask}`;
  if (!series || seriesKey !== key) rebuildSeries();

  const sc = JSON.parse(bridge.sceneJson(sowNow(), OBS.lat, OBS.lon, 3600, 12, mask));
  curDop = sc.dop;
  curSats = sc.sats.map((s) => {
    const tl = [];
    const to = [];
    for (let i = 0; i < s[7].length; i += 2) {
      tl.push(s[7][i]);
      to.push(s[7][i + 1]);
    }
    return { prn: s[0], group: s[1], cls: GROUP_CLS[s[1]], lat: s[2], lon: s[3], az: s[4], el: s[5], h: s[6], tlat: tl, tlon: to };
  });

  // clock + mode labels
  const bdtStr = fmtBdt(simBdt, true);
  $("clock").textContent = bdtStr.slice(11);
  const wk = Math.floor(simBdt / 604800);
  $("clockSub").textContent = `${bdtStr.slice(0, 10)} BDT · 第 ${wk} 周 · SOW ${Math.floor(sowNow())} s`;
  const modeText = playing ? (speed === 1 ? "实时跟随 1×" : `自动播放 ${speed}×`) : "已暂停";
  $("clockMode").textContent = modeText;
  $("play").textContent = playing ? "⏸ 暂停" : "▶ 播放";
  const frac = ((sowNow() - dayStartSow()) / 86400) * 144;
  $("slider").value = String(Math.min(143, Math.max(0, Math.round(frac))));

  // explicit data-time annotations
  const meta = series ? series.meta : null;
  if (meta) {
    const hasAbs = Number.isFinite(meta.toeMinAbs) && Number.isFinite(meta.toeMaxAbs) &&
      Number.isFinite(meta.tocMaxAbs);
    const toeMinAbs = hasAbs ? meta.toeMinAbs : meta.week * 604800 + meta.toeMin;
    const toeMaxAbs = hasAbs ? meta.toeMaxAbs : meta.week * 604800 + meta.toeMax;
    const tocMaxAbs = hasAbs ? meta.tocMaxAbs : meta.week * 604800 + meta.tocMax;
    const dMin = fmtBdt(toeMinAbs, false);
    const dMax = fmtBdt(toeMaxAbs, false);
    const toeRange = `${dMin} ~ ${dMax.slice(0, 10) === dMin.slice(0, 10) ? dMax.slice(11) : dMax}`;
    const tocLabel = fmtBdt(tocMaxAbs, false);
    const bm = window.BRDC_META;
    const fetchedLine = liveLoaded
      ? (bm && bm.fetchedAtUtc
        ? `星历抓取更新：${bm.fetchedAtUtc} UTC（BKG IGS nrt 合并）`
        : `星历来源：已加载实时 RINEX（抓取元数据不可用）`)
      : `星历来源：内置固定样本（IGS BRDC 2026-12-18，非实时回退）`;
    $("dataTimeBox").innerHTML = `<b>星历数据时间</b>：toe ${toeRange}<br/>最新 toc ${tocLabel} BDT<br/>${fetchedLine}`;
    $("mapTimeNote").innerHTML =
      `<b>当前显示时刻</b>：${bdtStr} BDT（${modeText}）　·　<b>星历数据时间</b>：toe ${toeRange} BDT，最新 toc ${tocLabel} BDT`;
    const foot = $("footSource");
    if (foot) {
      const ft = liveLoaded
        ? "当前星座：近实时合并北斗星历（BKG IGS nrt 小时合并），页面计算由 MoonBit（JS 后端）完成"
        : "当前星座：内置固定样本（IGS BRDC 2026-12-18，非实时回退），页面计算由 MoonBit（JS 后端）完成";
      if (foot.textContent !== ft) foot.textContent = ft;
    }
  }

  // legend counts
  const counts = [0, 0, 0];
  for (const s of curSats) counts[s.group]++;
  const lsig = counts.join(",");
  if (lsig !== lastLegendSig) {
    lastLegendSig = lsig;
    const el = $("planeLegend");
    el.innerHTML = "";
    PLANES.forEach((c, i) => {
      const span = document.createElement("span");
      span.innerHTML = `<i style="background:${c}"></i>${GROUP_CLS[i]} ${counts[i]}`;
      el.appendChild(span);
    });
    $("mapTag").textContent = `共 ${curSats.length} 星（MoonBit 现场轨道）`;
  }

  drawMap();
  drawSky();
  drawSpark();
  updateMetrics(bdtStr);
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

  const cities = [
    [39.9, 116.4, "北京"], [31.2, 121.5, "上海"], [23.1, 113.3, "广州"],
    [29.7, 91.1, "拉萨"], [43.8, 87.6, "乌鲁木齐"],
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
    ctx.moveTo(sx - 10, sy);
    ctx.lineTo(sx + 10, sy);
    ctx.moveTo(sx, sy - 10);
    ctx.lineTo(sx, sy + 10);
    ctx.stroke();
    ctx.fillStyle = "#3f5fd6";
    ctx.font = '11px "PingFang SC", sans-serif';
    ctx.fillText("SPP 观测站", sx + 10, sy - 8);
  }

  // reference 24 h ground tracks (precomputed by MoonBit for the displayed day)
  if (series && series.tracks.length === curSats.length) {
    for (let i = 0; i < curSats.length; i++) {
      const tr = series.tracks[i];
      const g = curSats[i].group;
      ctx.strokeStyle = PLANES[g] + (g === 0 ? "45" : g === 1 ? "40" : "18");
      ctx.lineWidth = g === 2 ? 1 : 1.3;
      ctx.beginPath();
      let pen = false;
      let prevRefLon = 0;
      for (let p = 0; p < tr.length; p += 2) {
        const x = X(tr[p + 1]);
        const y = Y(tr[p]);
        if (!pen || Math.abs(tr[p + 1] - prevRefLon) > 180) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        pen = true;
        prevRefLon = tr[p + 1];
      }
      ctx.stroke();
    }
  }

  // live trails (computed by MoonBit for t - 1h .. t)
  for (const s of curSats) {
    const n = s.tlat.length;
    if (n < 2) continue;
    for (let j = 0; j < n - 1; j++) {
      if (Math.abs(s.tlon[j + 1] - s.tlon[j]) > 180) continue;
      ctx.strokeStyle = hexA(PLANES[s.group], 0.1 + 0.8 * (j / (n - 1)));
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(X(s.tlon[j]), Y(s.tlat[j]));
      ctx.lineTo(X(s.tlon[j + 1]), Y(s.tlat[j + 1]));
      ctx.stroke();
    }
  }

  // current exact positions
  for (const s of curSats) {
    const x = X(s.lon);
    const y = Y(s.lat);
    ctx.save();
    ctx.shadowColor = PLANES[s.group];
    ctx.shadowBlur = 9;
    ctx.fillStyle = PLANES[s.group];
    ctx.beginPath();
    ctx.arc(x, y, s.group === 0 ? 4.6 : 3.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  if (liveTrack) {
    ctx.strokeStyle = "rgba(255, 179, 92, 0.95)";
    ctx.lineWidth = 1.7;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    let pen = false;
    let prevLon = 0;
    for (const p of liveTrack) {
      const x = X(p[1]);
      const y = Y(p[0]);
      if (!pen || Math.abs(p[1] - prevLon) > 180) {
        ctx.moveTo(x, y);
        pen = true;
      } else {
        ctx.lineTo(x, y);
      }
      prevLon = p[1];
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "rgba(230, 138, 40, 0.95)";
    ctx.font = '10px "SF Mono", ui-monospace, monospace';
    ctx.fillText("D1 现场解码轨迹", 10, h - 24);
  }

  ctx.fillStyle = "rgba(29,36,51,0.42)";
  ctx.font = '11px "SF Mono", ui-monospace, monospace';
  ctx.fillText("星下点 · 等经纬投影 · CGCS2000（MoonBit 按显示时刻实时计算）", 10, h - 10);
}

mapCanvas.addEventListener("mousemove", (ev) => {
  const rect = mapCanvas.getBoundingClientRect();
  const mx = ev.clientX - rect.left;
  const my = ev.clientY - rect.top;
  let best = null;
  let bestD = 16;
  for (const s of curSats) {
    const x = ((s.lon + 180) / 360) * rect.width;
    const y = ((90 - s.lat) / 180) * rect.height;
    const d = Math.hypot(mx - x, my - y);
    if (d < bestD) { bestD = d; best = s; }
  }
  if (best) {
    mapTip.classList.add("on");
    mapTip.style.left = mx + "px";
    mapTip.style.top = my + "px";
    mapTip.innerHTML = `C${String(best.prn).padStart(2, "0")} · ${best.cls}<br>${best.lat.toFixed(2)}°, ${best.lon.toFixed(2)}° · 高度 ${best.h.toFixed(0)} km<br><small>${fmtBdt(simBdt)} BDT</small>`;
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
  ctx.beginPath();
  ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy);
  ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R);
  ctx.stroke();
  ctx.fillStyle = "rgba(29,36,51,0.45)";
  ctx.font = '10px "SF Mono", ui-monospace, monospace';
  ctx.fillText("N", cx - 4, cy - R - 6);
  ctx.fillText("S", cx - 4, cy + R + 14);
  ctx.fillText("E", cx + R + 6, cy + 3);
  ctx.fillText("W", cx - R - 14, cy + 3);

  if (mask > 0) {
    ctx.setLineDash([3, 5]);
    ctx.strokeStyle = "rgba(245, 160, 75, 0.65)";
    ctx.beginPath();
    ctx.arc(cx, cy, R * (1 - mask / 90), 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // reference sky arcs for the day (computed by MoonBit)
  if (series && series.sky.length === curSats.length) {
    for (let i = 0; i < curSats.length; i++) {
      const sk = series.sky[i];
      ctx.strokeStyle = PLANES[curSats[i].group] + "24";
      ctx.lineWidth = 1;
      ctx.beginPath();
      let pen = false;
      for (let j = 0; j < sk.length; j += 2) {
        const az = sk[j];
        const el = sk[j + 1];
        if (el < 0) { pen = false; continue; }
        const r = R * (1 - el / 90);
        const a = (az * Math.PI) / 180;
        const x = cx + r * Math.sin(a);
        const y = cy - r * Math.cos(a);
        if (!pen) { ctx.moveTo(x, y); pen = true; } else { ctx.lineTo(x, y); }
      }
      ctx.stroke();
    }
  }

  for (const s of curSats) {
    if (s.el < mask) continue;
    const r = R * (1 - s.el / 90);
    const a = (s.az * Math.PI) / 180;
    const x = cx + r * Math.sin(a);
    const y = cy - r * Math.cos(a);
    ctx.save();
    ctx.shadowColor = PLANES[s.group];
    ctx.shadowBlur = 8;
    ctx.fillStyle = PLANES[s.group];
    ctx.beginPath();
    ctx.arc(x, y, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = "rgba(29,36,51,0.6)";
    ctx.font = '9px "SF Mono", ui-monospace, monospace';
    ctx.fillText(`C${s.prn}`, x + 5, y - 4);
  }

  ctx.fillStyle = "rgba(29,36,51,0.45)";
  ctx.font = '10px "SF Mono", ui-monospace, monospace';
  ctx.fillText(`天顶图 · 北京 · ${fmtBdt(simBdt, false)} BDT`, 8, h - 8);
}

/* ---------------- metrics + sparkline ---------------- */

function updateMetrics() {
  const gdopEl = $("gdop");
  if (curDop.gdop == null) {
    gdopEl.textContent = "--";
    gdopEl.style.color = "";
  } else {
    gdopEl.textContent = curDop.gdop.toFixed(2);
    gdopEl.style.color = curDop.gdop < 2 ? "#2f9e6a" : curDop.gdop < 5 ? "#d9822b" : "#d64545";
  }
  $("hdop").textContent = curDop.hdop == null ? "--" : curDop.hdop.toFixed(2);
  $("vdop").textContent = curDop.vdop == null ? "--" : curDop.vdop.toFixed(2);
  $("nvis").textContent = curDop.nvis;

  const visible = curSats.filter((s) => s.el >= mask).sort((a, b) => b.el - a.el);
  const sig = visible.slice(0, 6).map((s) => `${s.prn}:${Math.round(s.el)}`).join(",");
  if (sig !== lastChipSig) {
    lastChipSig = sig;
    const list = $("visList");
    list.innerHTML = "";
    for (const s of visible.slice(0, 6)) {
      const chip = document.createElement("span");
      chip.className = "chip ghost";
      chip.style.borderLeft = `3px solid ${PLANES[s.group]}`;
      chip.textContent = `C${s.prn} ${s.el.toFixed(0)}°`;
      list.appendChild(chip);
    }
    if (visible.length === 0) list.innerHTML = '<span class="chip ghost">无可见卫星</span>';
  }
}

function drawSpark() {
  const { ctx, w, h } = setupCanvas(sparkCanvas);
  ctx.clearRect(0, 0, w, h);
  const vals = series ? series.dop.map((d) => d[2]) : [];
  let maxV = 4;
  for (const v of vals) if (v != null && v > maxV) maxV = v;
  const X = (i) => (i / (N - 1)) * (w - 8) + 4;
  const Y = (v) => h - 6 - (v / maxV) * (h - 14);

  if (vals.length) {
    ctx.beginPath();
    let pen = false;
    for (let i = 0; i < vals.length; i++) {
      const v = vals[i];
      if (v == null) { pen = false; continue; }
      const x = X(i);
      const y = Y(v);
      if (!pen) { ctx.moveTo(x, y); pen = true; } else { ctx.lineTo(x, y); }
    }
    ctx.strokeStyle = "rgba(79,124,247,0.85)";
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  const curX = X(((sowNow() - dayStartSow()) / 86400) * (N - 1));
  ctx.strokeStyle = "rgba(29,36,51,0.3)";
  ctx.beginPath();
  ctx.moveTo(curX, 2);
  ctx.lineTo(curX, h - 2);
  ctx.stroke();
  if (curDop.gdop != null) {
    ctx.fillStyle = "#f5a04b";
    ctx.beginPath();
    ctx.arc(curX, Y(curDop.gdop), 3.4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "rgba(29,36,51,0.45)";
  ctx.font = '9px "SF Mono", ui-monospace, monospace';
  ctx.fillText(`GDOP 24h（截止 ${mask}° · max ${maxV.toFixed(1)}）`, 6, 10);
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
    label.textContent = `SF${sf} · 归一化数据序（ICD 位号，斜纹 = BCH 奇偶位槽）`;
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
    <div class="panel-segs">比特位 ${segText.join(" ")}（1-based 数据序位号，跨字跳过奇偶位槽，非发送交织位序）</div>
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


/* ---------------- clock controls ---------------- */

$("play").addEventListener("click", () => {
  playing = !playing;
  render();
});

$("speed").addEventListener("change", (ev) => {
  speed = Number(ev.target.value);
  if (speed === 1) {
    simBdt = realBdtSec();
    const nd = Math.floor(simBdt / 86400) * 86400;
    if (nd !== dayStartAbs) dayStartAbs = nd;
  }
  render();
});

$("nowBtn").addEventListener("click", () => {
  simBdt = realBdtSec();
  dayStartAbs = Math.floor(simBdt / 86400) * 86400;
  playing = true;
  render();
});

$("slider").addEventListener("input", (ev) => {
  simBdt = dayStartAbs + Number(ev.target.value) * STEP;
  dayStartAbs = Math.floor(simBdt / 86400) * 86400;
  render();
});

$("mask").addEventListener("change", (ev) => {
  mask = Number(ev.target.value);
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

window.getSimSow = () => sowNow();
window.getSimBdtLabel = () => fmtBdt(simBdt, true) + " BDT";

buildFrameExplorer();
buildInterleave();
render();

// Load MoonBit -> JS bridge asynchronously and attach fresh near-real-time
// RINEX if published next to the page.
(async () => {
  try {
    const m = await import("./moonsat.js");
    let n = 0;
    if (typeof fetch === "function") {
      try {
        const resp = await fetch("./brdc_latest.rnx", { cache: "no-store" });
        if (resp.ok) {
          const txt = await resp.text();
          const parsed = m.setRinexText(txt);
          if (parsed > 0) {
            n = parsed;
            liveLoaded = true;
          }
        }
      } catch (_) { /* keep default sample */ }
    }
    bridge = m;
    simBdt = realBdtSec();
    dayStartAbs = Math.floor(simBdt / 86400) * 86400;
    rebuildSeries();
    render();
    window.__bridgeReady = true;
    window.dispatchEvent(new Event("bridge-ready"));

    let tickCount = 0;
    setInterval(() => {
      if (playing) {
        if (speed === 1) {
          simBdt = realBdtSec();
        } else {
          simBdt += 0.1 * speed;
        }
      }
      const newDay = Math.floor(simBdt / 86400) * 86400;
      if (newDay !== dayStartAbs) dayStartAbs = newDay;
      render();
      tickCount++;
      if (playing && tickCount % 10 === 0) window.dispatchEvent(new Event("sim-refresh"));
    }, 100);
  } catch (e) {
    $("dataTimeBox").textContent = "MoonBit JS 桥加载失败：" + e;
  }
})();
