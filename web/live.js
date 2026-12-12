// Live decode card: imports the MoonBit library compiled to JS (web/moonsat.js).
// All decoding, orbit computation and ground-track generation below run in
// the browser — nothing here is precomputed.
import { decodeJson, trackJson } from "./moonsat.js";

const $ = (id) => document.getElementById(id);
const hexArea = $("liveHex");
const status = $("liveStatus");
const result = $("liveResult");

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
    <div class="panel-title">解码成功 · WN ${r.week} · SOW ${r.sow} s</div>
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
    const r = JSON.parse(decodeJson(hexArea.value.trim()));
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

$("liveTrack").addEventListener("click", () => {
  try {
    const r = JSON.parse(trackJson(hexArea.value.trim()));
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
