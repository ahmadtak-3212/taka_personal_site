/* Thin JavaScript shell: controls, the two SVG diagrams and labels.
   All astronomy and the 3D sky come from the C module (orbit.wasm). */
(function () {
"use strict";
const DAY = 864e5, D2R = Math.PI / 180;
const norm = a => ((a % 360) + 360) % 360, sin = d => Math.sin(d * D2R), cos = d => Math.cos(d * D2R);
const $ = id => document.getElementById(id);
let X, OUT;                                   // wasm exports, Float64Array view of the C output block

/* ---------- calls into C ---------- */
function astro(utcMs, slot) {
  X.sim_compute(utcMs, S.lat, S.lon, slot);
  const o = OUT, b = slot ? 16 : 0;
  return { sunLon: o[b], rs: o[b + 1], mLon: o[b + 2], rm: o[b + 3], phase: o[b + 4], illum: o[b + 5],
    sun: { alt: o[b + 6], az: o[b + 7], dec: o[b + 8], ha: o[b + 9] }, moon: { alt: o[b + 10], az: o[b + 11] } };
}

/* ---------- state ---------- */
const PLACES = [["Washington, DC", 38.9, -77.04, -5], ["Boston", 42.36, -71.06, -5], ["London", 51.51, -0.13, 0], ["Cairo", 30.04, 31.24, 2], ["Baghdad", 33.31, 44.37, 3], ["Tokyo", 35.68, 139.69, 9], ["Sydney", -33.87, 151.21, 10], ["Quito (on the equator)", -0.18, -78.47, -5], ["Tromsø (in the Arctic)", 69.65, 18.96, 1]];
const S = { D: 0, frac: 0, tod: 720, lat: 38.9, lon: -77.04, tz: -5, place: 0, mode: "day", playing: false };
const CAM = { yaw: 180, pitch: 22, fov: 82 };
const el = { place: $("place"), lat: $("lat"), lon: $("lon"), tz: $("tz"), doy: $("doy"), date: $("date"), tod: $("tod") };
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const hhmm = m => { m = Math.round(m); if (m >= 1440) m -= 1440; return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); };
const yearOf = D => new Date(D * DAY).getUTCFullYear();
const jan1 = y => Date.UTC(y, 0, 1) / DAY;
const utcOf = (D, min) => D * DAY + min * 6e4 - S.tz * 36e5;
const placeName = () => S.place >= 0 ? PLACES[S.place][0].replace(/ \(.*/, "") : "your spot";
function setNow() { const w = Date.now() + S.tz * 36e5; S.D = Math.floor(w / DAY); S.tod = Math.floor((w % DAY) / 6e4); S.frac = 0; }

/* ---------- diagram helpers ---------- */
const NS = "http://www.w3.org/2000/svg";
function svgEl(tag, attrs, text) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; return e; }
const P1 = (L, r) => [180 + r * cos(L), 180 - r * sin(L)];
function litPath(r, p, south) {
  const wax = p <= 180, q = wax ? p : 360 - p, rx = (Math.abs(cos(q)) * r).toFixed(2);
  return { d: `M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${rx} ${r} 0 0 ${q > 90 ? 1 : 0} 0 ${-r}Z`, flip: (!wax) !== south };
}
function phaseName(p) { return p < 7 || p > 353 ? "new moon" : p < 83 ? "waxing crescent" : p < 97 ? "first quarter" : p < 173 ? "waxing gibbous" : p < 187 ? "full moon" : p < 263 ? "waning gibbous" : p < 277 ? "last quarter" : "waning crescent"; }
const COMP = ["north", "north-northeast", "northeast", "east-northeast", "east", "east-southeast", "southeast", "south-southeast", "south", "south-southwest", "southwest", "west-southwest", "west", "west-northwest", "northwest", "north-northwest"];
const compass = az => COMP[Math.round(az / 22.5) % 16];

let monthsYear = null;
function drawMonths(y) {
  if (y === monthsYear) return; monthsYear = y; const g = $("months"); g.textContent = "";
  for (let m = 0; m < 12; m++) {
    const L = X.earth_lon(Date.UTC(y, m, 1)), [a, b] = P1(L, 125), [c, d] = P1(L, 135), [tx, ty] = P1(L, 149);
    g.append(svgEl("line", { class: "tick", x1: a, y1: b, x2: c, y2: d }), svgEl("text", { x: tx, y: ty + 3.5, "text-anchor": "middle" }, MON[m]));
  }
}

/* ---------- the 3D sky ---------- */
const canvas = $("sky"), ctx = canvas.getContext("2d"), hud = $("hud");
let img = null, cssW = 1, cssH = 1;
const LABELS = [["N", 0], ["NE", 45], ["E", 90], ["SE", 135], ["S", 180], ["SW", 225], ["W", 270], ["NW", 315]].map(([t, az]) => {
  const s = document.createElement("span"); s.textContent = t; if (t.length > 1) s.className = "minor"; hud.append(s); return { s, az, alt: 0, dy: 5 };
});
const sunTag = document.createElement("span"), moonTag = document.createElement("span");
sunTag.className = moonTag.className = "body"; sunTag.textContent = "Sun"; moonTag.textContent = "Moon"; hud.append(sunTag, moonTag);
let SKY = null;                                // last computed sky state (sun/moon alt-az)

function sizeCanvas() {
  const box = $("viewport"); cssW = box.clientWidth || 1; cssH = box.clientHeight || 1;
  let w = Math.round(cssW * Math.min(window.devicePixelRatio || 1, 1.5));
  w = Math.max(160, Math.min(960, w));
  let h = Math.round(w * cssH / cssW);
  if (h > 768) { h = 768; w = Math.round(h * cssW / cssH); }
  if (canvas.width !== w || canvas.height !== h || !img) {
    canvas.width = w; canvas.height = h;
    img = new ImageData(new Uint8ClampedArray(X.memory.buffer, X.fb_ptr(), w * h * 4), w, h);
  }
}
function tag(node, az, alt, dy, show) {
  if (!show || !X.project(az, alt)) { node.hidden = true; return; }
  const x = OUT[40] * cssW / canvas.width, y = OUT[41] * cssH / canvas.height;
  if (x < -30 || x > cssW + 30 || y < -20 || y > cssH + 10) { node.hidden = true; return; }
  node.hidden = false; node.style.left = x + "px"; node.style.top = (y + dy) + "px";
}
function renderSky() {
  if (!SKY) return;
  sizeCanvas();
  const xray = $("xray").checked;
  X.render(canvas.width, canvas.height, CAM.yaw, CAM.pitch, CAM.fov, (xray ? 1 : 0) | ($("paths").checked ? 2 : 0));
  ctx.putImageData(img, 0, 0);
  drawTrail(xray);
  for (const l of LABELS) tag(l.s, l.az, l.alt, l.dy, true);
  const off = 0.036 * cssW / (2 * Math.tan(CAM.fov * D2R / 2)) + 14;     // just below each disc
  tag(sunTag, SKY.sun.az, SKY.sun.alt, off, xray || SKY.sun.alt > -1);
  tag(moonTag, SKY.moon.az, SKY.moon.alt, off, xray || SKY.moon.alt > -1);
  const p = Math.round(CAM.pitch);
  $("readout").textContent = `${compass(CAM.yaw)} · ${p >= 0 ? p + "° up" : -p + "° down"} · drag to look`;
}
/* ---------- traces: where the Sun and Moon sit at the same clock time, day after day ---------- */
let TRAIL = [];                                // one entry per simulated day while Month or Year is playing
function clearTrail() { TRAIL = []; $("clearTrail").hidden = true; }
function addTrail(D) {
  const a = astro(utcOf(D, S.tod), 1);
  TRAIL.push({ sun: a.sun, moon: a.moon });
  const cap = S.mode === "year" ? 366 : 30; if (TRAIL.length > cap) TRAIL.shift();
  $("clearTrail").hidden = false;
}
function drawTrail(xray) {
  if (!TRAIL.length) return;
  const w = canvas.width, dot = (b, r, fill, glow) => {
    if ((b.alt <= 0 && !xray) || !X.project(b.az, b.alt)) return;
    const x = OUT[40], y = OUT[41]; if (x < -20 || x > w + 20 || y < -20 || y > canvas.height + 20) return;
    if (glow) { ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, y, r * 2.2, 0, 7); ctx.fill(); }
    ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  };
  const rs = Math.max(2.2, w * 0.0052), rm = Math.max(1.6, w * 0.0036);
  for (const p of TRAIL) dot(p.moon, rm, S.mode === "year" ? "rgba(214,222,240,0.5)" : "rgba(214,222,240,0.9)", null);
  for (const p of TRAIL) dot(p.sun, rs, "rgba(255,244,200,0.97)", "rgba(255,214,110,0.28)");
}
/* turn to the middle of the Sun's yearly figure-eight for this clock time */
function faceYearTrace() {
  let sx = 0, sy = 0, alt = 0; const y0 = jan1(yearOf(S.D));
  for (let k = 0; k < 12; k++) { const a = astro(utcOf(y0 + Math.round(k * 30.4), S.tod), 1).sun; sx += sin(a.az); sy += cos(a.az); alt += a.alt / 12; }
  CAM.yaw = norm(Math.atan2(sx, sy) / D2R); CAM.pitch = Math.max(-30, Math.min(70, alt)); if (alt < 12) $("xray").checked = true;
}
function look(dyaw, dpitch) { CAM.yaw = norm(CAM.yaw + dyaw); CAM.pitch = Math.max(-40, Math.min(89, CAM.pitch + dpitch)); renderSky(); }
/* zoom: change the field of view, eased */
const FOV_MIN = 20, FOV_MAX = 125; let fovGoal = CAM.fov, zoomRaf = 0;
function zoomTo(f) {
  fovGoal = Math.max(FOV_MIN, Math.min(FOV_MAX, f));
  $("zoomIn").disabled = fovGoal <= FOV_MIN; $("zoomOut").disabled = fovGoal >= FOV_MAX;
  if (zoomRaf) return;
  const step = () => {
    const d = fovGoal - CAM.fov;
    if (Math.abs(d) < 0.15) { CAM.fov = fovGoal; zoomRaf = 0; } else { CAM.fov += d * 0.25; zoomRaf = requestAnimationFrame(step); }
    renderSky();
  };
  zoomRaf = requestAnimationFrame(step);
}
$("zoomIn").onclick = () => zoomTo(fovGoal / 1.3);
$("zoomOut").onclick = () => zoomTo(fovGoal * 1.3);
canvas.addEventListener("wheel", e => { e.preventDefault(); zoomTo(fovGoal * Math.exp(e.deltaY * (e.deltaMode ? 0.03 : 0.0015))); }, { passive: false });
const PTS = new Map(); let pinch = 0;
const pinchDist = () => { const [a, b] = [...PTS.values()]; return Math.hypot(a.x - b.x, a.y - b.y) || 1; };
let dragId = null, lastX = 0, lastY = 0;
canvas.addEventListener("pointerdown", e => { PTS.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (PTS.size === 2) pinch = pinchDist(); dragId = e.pointerId; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener("pointermove", e => {
  if (PTS.has(e.pointerId)) PTS.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (PTS.size === 2) { const d = pinchDist(); CAM.fov = fovGoal = Math.max(FOV_MIN, Math.min(FOV_MAX, CAM.fov * pinch / d)); pinch = d; renderSky(); return; }
  if (e.pointerId !== dragId) return;
  const k = CAM.fov / cssW; look(-(e.clientX - lastX) * k, (e.clientY - lastY) * k); lastX = e.clientX; lastY = e.clientY;
});
const endDrag = e => { PTS.delete(e.pointerId); dragId = null; };
canvas.addEventListener("pointerup", endDrag); canvas.addEventListener("pointercancel", endDrag);
canvas.addEventListener("keydown", e => {
  const m = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, 4], ArrowDown: [0, -4] }[e.key];
  if (m) { e.preventDefault(); look(m[0], m[1]); }
});
function face(b) { CAM.yaw = b.az; CAM.pitch = Math.max(-35, Math.min(80, b.alt - 8)); if (b.alt < 0) $("xray").checked = true; renderSky(); }
$("faceSun").onclick = () => SKY && face(SKY.sun);
$("faceMoon").onclick = () => SKY && face(SKY.moon);
$("xray").onchange = $("paths").onchange = renderSky;
$("clearTrail").onclick = () => { clearTrail(); render(); };
if (window.ResizeObserver) new ResizeObserver(() => X && renderSky()).observe($("viewport"));
else window.addEventListener("resize", () => X && renderSky());

/* ---------- render everything ---------- */
let dayKey = "";
function render() {
  const y = yearOf(S.D), j1 = jan1(y), tSky = utcOf(S.D, S.tod), tOrb = tSky + S.frac * DAY;
  const A = astro(tOrb, 1), K = astro(tSky, 0), south = S.lat < 0;
  SKY = K;
  const key = [S.D, S.lat, S.lon, S.tz].join();
  if (key !== dayKey) { dayKey = key; X.sim_day(utcOf(S.D, 0), S.lat, S.lon); }
  const T = { sun: { rise: OUT[32], set: OUT[33], up: OUT[34] }, moon: { rise: OUT[35], set: OUT[36], up: OUT[37] } };

  // controls
  const dt = new Date(S.D * DAY);
  $("dateOut").textContent = `${DOW[dt.getUTCDay()]} ${dt.getUTCDate()} ${MON[dt.getUTCMonth()]} ${y}`;
  $("todOut").textContent = hhmm(S.tod);
  el.doy.max = jan1(y + 1) - j1 - 1; el.doy.value = S.D - j1; el.tod.value = Math.round(S.tod);
  if (document.activeElement !== el.date) el.date.value = dt.toISOString().slice(0, 10);

  // the sky
  renderSky();
  const where = (b, n) => b.alt > 0 ? `${n} <strong>${Math.round(b.alt)}° up</strong>, ${compass(b.az)}` : `${n} <strong>${Math.round(-b.alt)}° below the horizon</strong>`;
  const light = K.sun.alt > 0 ? "daytime" : K.sun.alt > -6 ? "twilight" : K.sun.alt > -18 ? "getting dark (or light)" : "full night";
  $("cap3").innerHTML = `${hhmm(S.tod)}, ${light}. ${where(K.sun, "Sun")}. ${where(K.moon, "Moon")}.`;
  const rs = (e, a, b) => e.rise < 0 && e.set < 0 ? (e.up ? `${a} stays up all day` : `${a} never rises today`) : `${b}rise ${e.rise < 0 ? "none today" : hhmm(e.rise)}, ${b.toLowerCase()}set ${e.set < 0 ? "none today" : hhmm(e.set)}`;
  $("fine3").textContent = TRAIL.length ? `Dots: the ${S.mode === "month" ? "Moon and Sun" : "Sun and Moon"} at ${hhmm(S.tod)} on each day played (${TRAIL.length} day${TRAIL.length > 1 ? "s" : ""}).` : `${rs(T.sun, "The Sun", "Sun")}. ${rs(T.moon, "The Moon", "Moon")}.`;

  // Earth's orbit
  drawMonths(y);
  const L = A.sunLon + 180, [ex, ey] = P1(L, 130);
  $("earth1").setAttribute("transform", `translate(${ex} ${ey})`);
  $("night1").setAttribute("transform", `rotate(${-L})`);
  $("sunline").setAttribute("x2", ex); $("sunline").setAttribute("y2", ey);
  $("moon1").setAttribute("cx", ex + 19 * cos(A.mLon)); $("moon1").setAttribute("cy", ey - 19 * sin(A.mLon));
  const L0 = X.earth_lon(j1 * DAY - S.tz * 36e5), [sx, sy] = P1(L0, 130), sweep = norm(L - L0);
  $("travel").setAttribute("d", sweep < 0.3 ? "" : `M${sx} ${sy}A130 130 0 ${sweep > 180 ? 1 : 0} 0 ${ex} ${ey}`);
  const dec = A.sun.dec, q = Math.floor(A.sunLon / 90) % 4, season = (south ? ["autumn", "winter", "spring", "summer"] : ["spring", "summer", "autumn", "winter"])[q];
  const lean = Math.abs(dec) < 1 ? "Neither pole leans toward the Sun" : `North Pole leans <strong>${Math.abs(dec).toFixed(1)}° ${dec > 0 ? "toward" : "away from"}</strong> the Sun`;
  $("cap1").innerHTML = `<strong>${Math.round(sweep / 3.6)}%</strong> around the Sun. ${lean}: <strong>${season}</strong> in ${placeName()}.`;

  // the Moon's orbit
  const p = A.phase, mx = 172 + 110 * cos(p), my = 188 - 110 * sin(p);
  $("moon2").setAttribute("transform", `translate(${mx} ${my})`);
  $("moonline").setAttribute("x2", mx); $("moonline").setAttribute("y2", my);
  const h = K.sun.ha;
  $("you2").setAttribute("transform", `translate(172 188) rotate(${-h})`);
  $("you2lbl").setAttribute("x", 172 + 44 * cos(h)); $("you2lbl").setAttribute("y", 188 - 44 * sin(h) + 3.5);
  const big = litPath(22, p, south); $("phaseBig").setAttribute("d", big.d); $("phaseBig").setAttribute("transform", big.flip ? "scale(-1 1)" : "");
  $("cap2").innerHTML = `Day <strong>${(p / 360 * 29.53).toFixed(1)}</strong> of 29.5: <strong>${phaseName(p)}</strong>, ${Math.round(A.illum * 100)}% lit.`;
}

/* ---------- controls ---------- */
PLACES.forEach((p, i) => el.place.add(new Option(p[0], i))); el.place.add(new Option("Custom coordinates", -1));
function syncPlaceInputs() { el.place.value = S.place; el.lat.value = S.lat; el.lon.value = S.lon; el.tz.value = S.tz; }
el.place.onchange = () => { clearTrail(); const i = +el.place.value; S.place = i; if (i >= 0) { [, S.lat, S.lon, S.tz] = PLACES[i]; } syncPlaceInputs(); render(); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function coordInput() {
  const la = parseFloat(el.lat.value), lo = parseFloat(el.lon.value); if (isNaN(la) || isNaN(lo)) return;
  clearTrail(); const moved = lo !== S.lon; S.lat = clamp(la, -90, 90); S.lon = clamp(lo, -180, 180); S.place = -1; el.place.value = -1;
  if (moved) { S.tz = Math.round(S.lon / 15); el.tz.value = S.tz; } render();
}
el.lat.oninput = el.lon.oninput = coordInput;
el.tz.oninput = () => { const v = parseFloat(el.tz.value); if (!isNaN(v)) { clearTrail(); S.tz = clamp(v, -12, 14); render(); } };
el.doy.oninput = () => { S.D = jan1(yearOf(S.D)) + +el.doy.value; S.frac = 0; render(); };
el.date.oninput = () => { const t = Date.parse(el.date.value + "T00:00:00Z"); if (!isNaN(t)) { S.D = Math.round(t / DAY); S.frac = 0; render(); } };
el.tod.oninput = () => { clearTrail(); S.tod = +el.tod.value; render(); };
$("now").onclick = () => { setNow(); render(); };
function setMode(m) { S.mode = m; document.querySelectorAll(".seg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === m)); clearTrail(); }
document.querySelectorAll(".seg button").forEach(b => b.onclick = () => setMode(b.dataset.mode));
let last = 0;
function tick(ts) {
  if (!S.playing) return; const dt = Math.min(.1, (ts - last) / 1000); last = ts;
  if (S.mode === "day") { S.tod += dt * 120; if (S.tod >= 1440) { S.tod -= 1440; S.D++; } }
  else { S.frac += dt * (S.mode === "month" ? 2 : 12); while (S.frac >= 1) { S.frac--; S.D++; addTrail(S.D); } }
  render(); requestAnimationFrame(tick);
}
$("play").onclick = () => {
  S.playing = !S.playing; $("play").textContent = S.playing ? "Pause" : "Play";
  if (S.playing) {
    if (S.mode !== "day") { if (!TRAIL.length) { if (S.mode === "year") faceYearTrace(); addTrail(S.D); } }
    last = performance.now(); requestAnimationFrame(tick);
  } else { S.frac = 0; S.tod = Math.round(S.tod); render(); }
};

/* ---------- start: load the C module ---------- */
(function () { const g = $("phaseTicks"); for (let a = 45; a < 360; a += 90) g.append(svgEl("circle", { cx: 172 + 110 * cos(a), cy: 188 - 110 * sin(a), r: 1.8, fill: "#8690bb" })); })();
syncPlaceInputs(); setMode("day");
try {
  const bin = atob(ORBIT_WASM_B64), bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  WebAssembly.instantiate(bytes, {}).then(r => {
    X = r.instance.exports; X.init();
    OUT = new Float64Array(X.memory.buffer, X.out_ptr(), 64);
    window.orbit = { S, CAM, render, exports: X };       // handy in the console
    setNow(); render();
  }).catch(() => { $("fatal").hidden = false; });
} catch (e) { $("fatal").hidden = false; }
})();
