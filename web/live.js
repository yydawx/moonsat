// Live decode card: imports the MoonBit library compiled to JS (web/moonsat.js).
// All decoding, orbit computation and ground-track generation below run in
// the browser — nothing here is precomputed.
import { decodeJsonPrn, trackJsonPrn, sppJson } from "./moonsat.js";

const $ = (id) => document.getElementById(id);
const hexArea = $("liveHex");
const status = $("liveStatus");
const result = $("liveResult");
const prnEl = $("livePrn");

if (!hexArea.value) {
  hexArea.value = window.MOONSAT.d1.hex;
}
status.textContent = "MoonBit (JS) 就绪";
status.classList.add("ok");

const f = (x, nd) => (typeof x === "number" ? x.toFixed(nd) : String(x));

function renderResult(r) {
  if (!r.ok) {
    result.innerHTML = `<div class="live-error">解码失败：${r.error}</div>`;
    return;
  }
  result.innerHTML = `
    <div class="panel-title">解码成功 · PRN ${r.prn ?? "—"}（${r.orbitClass || "—"} 轨道模型）· WN ${r.week} · SOW ${r.sow} s</div>
    <div class="live-sec">广播星历</div>
    <div class="live-grid">
      <div class="panel-row"><span>toe / toc</span><b>${r.toe} / ${r.toc} s</b></div>
      <div class="panel-row"><span>URA 指数 / SatH1</span><b>${r.urai} / ${r.sath1 ? "不可用" : "可用"}</b></div>
      <div class="panel-row"><span>a</span><b>${f(r.a, 1)} m</b></div>
      <div class="panel-row"><span>e</span><b>${f(r.e, 8)}</b></div>
      <div class="panel-row"><span>i0</span><b>${f(r.i0, 6)} rad</b></div>
      <div class="panel-row"><span>Ω0 / ω</span><b>${f(r.omega0, 4)} / ${f(r.omega, 4)}</b></div>
    </div>
    <div class="live-sec">ECEF @ toe（浏览器内计算）</div>
    <div class="live-grid">
      <div class="panel-row"><span>x</span><b>${f(r.x, 1)} m</b></div>
      <div class="panel-row"><span>y</span><b>${f(r.y, 1)} m</b></div>
      <div class="panel-row"><span>z</span><b>${f(r.z, 1)} m</b></div>
      <div class="panel-row"><span>|v|</span><b>${f(Math.hypot(r.vx, r.vy, r.vz), 1)} m/s</b></div>
      <div class="panel-row"><span>钟差</span><b>${f(r.clk, 10)} s</b></div>
      <div class="panel-row"><span>解码路径</span><b>BCH → 11+11 解交织</b></div>
    </div>`;
}

function decodeNow() {
  try {
    const prn = prnEl ? Number(prnEl.value) : 11;
    const r = JSON.parse(decodeJsonPrn(hexArea.value.trim(), prn));
    renderResult(r);
    return r;
  } catch (e) {
    result.innerHTML = `<div class="live-error">运行时错误：${e}</div>`;
    status.textContent = "解码异常";
    status.classList.remove("ok");
    status.classList.add("err");
    return null;
  }
}

$("liveDecode").addEventListener("click", decodeNow);
if (prnEl) prnEl.addEventListener("change", decodeNow);

$("liveTrack").addEventListener("click", () => {
  try {
    const prn = prnEl ? Number(prnEl.value) : 11;
    const r = JSON.parse(trackJsonPrn(hexArea.value.trim(), prn));
    if (!r.ok) {
      result.innerHTML = `<div class="live-error">轨迹失败：${r.error}</div>`;
      return;
    }
    if (window.setLiveTrack) {
      window.setLiveTrack(r.track);
      status.textContent = `轨迹已叠加 · ${r.track.length} 点`;
      status.classList.add("ok");
    }
  } catch (e) {
    result.innerHTML = `<div class="live-error">运行时错误：${e}</div>`;
  }
});

// Decode the built-in sample immediately so the card shows a result on load.
decodeNow();

// SPP card: synthesize pseudoranges from real IGS BRDC BDS ephemerides and
// real BDSA/BDSB ionosphere coefficients inside MoonBit, solve twice.
(function initSpp() {
  const latEl = $("sppLat");
  const lonEl = $("sppLon");
  const cityEl = $("sppCity");
  const maskEl = $("sppMask");
  const noiseEl = $("sppNoise");
  const out = $("sppResult");
  const st = $("sppStatus");
  if (!out || !st) return;

  const barHtml = (label, val, maxVal, color) => {
    const w = Number.isFinite(val) ? Math.max(3, Math.min(100, (val / maxVal) * 100)) : 0;
    const txt = Number.isFinite(val) ? (val < 0.01 ? val.toExponential(2) : val.toFixed(3)) : "--";
    return `<div>
      <div class="spp-bar-head"><span>${label}</span><b>${txt} m</b></div>
      <div class="spp-bar-track"><div class="spp-bar-fill" style="width:${w}%;background:${color}"></div></div>
    </div>`;
  };

  function run() {
    if ([latEl, lonEl, maskEl, noiseEl].some((el) => el.value.trim() === "")) {
      out.innerHTML = '<div class="live-error">请填写完整的经纬度、截止仰角与噪声参数</div>';
      st.textContent = "参数为空";
      st.classList.remove("ok");
      st.classList.add("err");
      return;
    }
    const lat = Number(latEl.value);
    const lon = Number(lonEl.value);
    const mask = Number(maskEl.value);
    const noise = Number(noiseEl.value);
    const sow = window.getSimSow ? window.getSimSow() : window.MOONSAT.meta.t0;
    try {
      const r = JSON.parse(sppJson(lat, lon, sow, mask, noise));
      if (!r.ok) {
        out.innerHTML = `<div class="live-error">${r.error}</div>`;
        st.textContent = "无法解算";
        st.classList.remove("ok");
        st.classList.add("err");
        return;
      }
      const fmt6 = (x) => Number(x).toFixed(5);
      const mainSol = r.iono || r.noIono;
      if (!mainSol) {
        out.innerHTML = '<div class="live-error">无有效解算结果</div>';
        st.textContent = "无法解算";
        st.classList.remove("ok");
        st.classList.add("err");
        return;
      }
      const eIono = r.iono ? r.iono.err3d : NaN;
      const eRaw = r.noIono ? r.noIono.err3d : NaN;
      const maxErr = Math.max(Number.isFinite(eIono) ? eIono : 0, Number.isFinite(eRaw) ? eRaw : 0, 1e-6);
      out.innerHTML = `
        <div class="live-grid">
          <div class="panel-row"><span>纬度</span><b>${fmt6(mainSol.lat)}°</b></div>
          <div class="panel-row"><span>经度</span><b>${fmt6(mainSol.lon)}°</b></div>
          <div class="panel-row"><span>高程</span><b>${r.iono ? r.iono.h.toFixed(2) : "--"} m</b></div>
          <div class="panel-row"><span>用星 / 可见</span><b>${mainSol.used} / ${r.visible}</b></div>
          <div class="panel-row"><span>迭代次数</span><b>${mainSol.iters} 次</b></div>
          <div class="panel-row"><span>残差 RMS</span><b>${mainSol.rms.toFixed(4)} m</b></div>
        </div>
        <div class="spp-bars">
          ${barHtml("Klobuchar 电离层改正后 3D 误差", eIono, maxErr, "#4f7cf7")}
          ${barHtml("忽略电离层 3D 误差", eRaw, maxErr, "#f5a04b")}
        </div>
        <div class="panel-sf" style="margin-top:8px">水平 / 垂直误差（改正后）${r.iono ? r.iono.errH.toFixed(3) + " / " + r.iono.errV.toFixed(3) : "--"} m · 钟差 ${mainSol.clkM.toFixed(2)} m</div>`;
      st.textContent = "已解算";
      const stTag = $("sppTimeTag");
      if (stTag) {
        const tlab = window.getSimBdtLabel ? window.getSimBdtLabel() : ("SOW " + Math.round(r.sow) + " s");
        stTag.textContent = `解算时刻 ${tlab}`;
      }
      st.classList.add("ok");
      st.classList.remove("err");
      if (window.setSppStation) window.setSppStation(lat, lon);
    } catch (e) {
      out.innerHTML = `<div class="live-error">SPP 运行时错误：${e}</div>`;
      st.textContent = "异常";
      st.classList.remove("ok");
      st.classList.add("err");
    }
  }

  cityEl.addEventListener("change", () => {
    const [la, lo] = cityEl.value.split(",");
    latEl.value = la;
    lonEl.value = lo;
    run();
  });
  for (const el of [latEl, lonEl, maskEl, noiseEl]) el.addEventListener("change", run);
  $("sppRun").addEventListener("click", run);
  $("slider").addEventListener("change", run);
  window.addEventListener("sim-refresh", run);
  window.addEventListener("bridge-ready", run);
  run();
  window.__runSpp = run;
})();
