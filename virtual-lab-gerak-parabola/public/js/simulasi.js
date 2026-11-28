// =====================================================
// VIRTUAL LAB: GERAK PARABOLA - mesin simulasi
// Model ideal: tanpa hambatan udara. x = vx*t ; y = h0 + v0y*t - 1/2 g t^2
// =====================================================
(function () {
"use strict";

const $ = id => document.getElementById(id);
const KEY = "virtualLabParabolaData";
const ANS = "virtualLabParabolaLKPDAnswers";
const PLANETS = {
    earth:   { n: "Bumi",    g: 10,   sky: ["#a9d6ff", "#eef7ff"], ground: "#7a6a4a", ink: "#12305a" },
    moon:    { n: "Bulan",   g: 1.6,  sky: ["#10172b", "#2a3350"], ground: "#8b8f9c", ink: "#dfe7ff" },
    mars:    { n: "Mars",    g: 3.7,  sky: ["#f7c9a6", "#fbe6d3"], ground: "#a8573a", ink: "#4a2a1a" },
    jupiter: { n: "Jupiter", g: 24.8, sky: ["#e9d3a8", "#f6ead2"], ground: "#a8804c", ink: "#4a3a1a" }
};
const COLORS = ["#2f80d1", "#f2761f", "#7b5cd6", "#e0a82e", "#0e9fbc", "#8a5a44", "#c24fa0", "#3a4a5a"];

const nf = (v, d = 2) => Number.isFinite(v) ? new Intl.NumberFormat("id-ID", { maximumFractionDigits: d }).format(v) : "-";
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#003399;" }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const frac = (n, d) => `<span class="frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;

function calc(v0, deg, h0, g) {
    const th = deg * Math.PI / 180, vx = v0 * Math.cos(th), vy0 = v0 * Math.sin(th);
    const T = (vy0 + Math.sqrt(vy0 * vy0 + 2 * g * h0)) / g;
    return { v0, deg, h0, g, vx, vy0, tp: Math.max(vy0 / g, 0), hmax: h0 + vy0 * vy0 / (2 * g), T, R: vx * T };
}
const posAt = (p, t) => ({ x: p.vx * t, y: Math.max(0, p.h0 + p.vy0 * t - 0.5 * p.g * t * t) });

// ---------- penyimpanan ----------
function load() { try { const d = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(d) ? d : []; } catch (e) { return []; } }
function store(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { console.error(e); } }

// ---------- elemen ----------
const canvas = $("experimentCanvas"), ctx = canvas.getContext("2d");
const planetSelect = $("planetSelect"), speedSelect = $("speedSelect");
const fireButton = $("fireButton"), resetButton = $("resetButton"), saveButton = $("saveButton");
const statusText = $("simulationStatus");
const inputs = [["v", 5, 50], ["a", 0, 90], ["h", 0, 50]].map(([k, mn, mx]) => ({
    k, mn, mx, s: $(k + "Slider"), i: $(k + "Input"), d: $(k + "Display")
}));
const unit = { v: " m/s", a: "°", h: " m" };

let cur, phase = "idle", t = 0, last = 0, raf = 0, timeScale = 1, maxY = 0, saved = false, dpr = 1;

function readParams() {
    const [v, a, h] = inputs.map(o => clamp(parseFloat(o.i.value) || o.mn, o.mn, o.mx));
    return calc(v, a, h, PLANETS[planetSelect.value].g);
}

function setStatus(msg) { statusText.textContent = "Status: " + msg; }

// ---------- gambar ----------
function resize() {
    dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
}

function niceStep(r) {
    const e = Math.pow(10, Math.floor(Math.log10(r))), f = r / e;
    return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e;
}

function layout() {
    const W = canvas.clientWidth, H = canvas.clientHeight, m = { l: 58, r: 24, t: 28, b: 46 };
    const X = Math.max(cur.R, cur.hmax * 1.5, 10) * 1.1, Y = Math.max(cur.hmax, 5) * 1.2;
    const s = Math.min((W - m.l - m.r - 28) / X, (H - m.t - m.b) / Y);
    return { W, H, s, ox: m.l + 28, oy: H - m.b, X, Y, m };
}

function arrow(x1, y1, x2, y2, color, label) {
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    if (len < 4) return;
    const a = Math.atan2(dy, dx);
    ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 9 * Math.cos(a - 0.4), y2 - 9 * Math.sin(a - 0.4));
    ctx.lineTo(x2 - 9 * Math.cos(a + 0.4), y2 - 9 * Math.sin(a + 0.4));
    ctx.closePath(); ctx.fill();
    ctx.font = "bold 12px Arial"; ctx.fillText(label, x2 + 5, y2 - 5);
}

function path(p, L, upto, color, width, dash) {
    const n = 90, T = Math.min(upto, p.T);
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
        const q = posAt(p, T * i / n), X = L.ox + q.x * L.s, Y = L.oy - q.y * L.s;
        i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
    }
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]);
}

function draw() {
    const L = layout(), P = PLANETS[planetSelect.value];
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, L.W, L.H);
    const sky = ctx.createLinearGradient(0, 0, 0, L.H);
    sky.addColorStop(0, P.sky[0]); sky.addColorStop(1, P.sky[1]);
    ctx.fillStyle = sky; ctx.fillRect(0, 0, L.W, L.H);
    ctx.fillStyle = P.ground; ctx.fillRect(0, L.oy, L.W, L.H - L.oy);

    // grid & sumbu
    ctx.font = "11px Arial"; ctx.fillStyle = P.ink; ctx.strokeStyle = P.ink + "22"; ctx.lineWidth = 1;
    const sx = niceStep(L.X / 6), sy = niceStep(L.Y / 5);
    ctx.textAlign = "center";
    for (let x = 0; x <= L.X; x += sx) {
        const X = L.ox + x * L.s; ctx.beginPath(); ctx.moveTo(X, L.m.t); ctx.lineTo(X, L.oy); ctx.stroke();
        ctx.fillText(nf(x, 1), X, L.oy + 16);
    }
    ctx.textAlign = "right";
    for (let y = 0; y <= L.Y; y += sy) {
        const Y = L.oy - y * L.s; ctx.beginPath(); ctx.moveTo(L.ox, Y); ctx.lineTo(L.W - L.m.r, Y); ctx.stroke();
        ctx.fillText(nf(y, 1), L.ox - 6, Y + 4);
    }
    ctx.textAlign = "center"; ctx.font = "bold 12px Arial";
    ctx.fillText("x (m)", L.W / 2, L.H - 8);
    ctx.save(); ctx.translate(14, L.oy / 2); ctx.rotate(-Math.PI / 2); ctx.fillText("y (m)", 0, 0); ctx.restore();
    ctx.fillStyle = P.ink; ctx.fillRect(L.ox - 1, L.m.t, 2, L.oy - L.m.t);

    // lintasan tersimpan
    if ($("showGhosts").checked) {
        load().slice(-6).forEach((d, i) => {
            const p = calc(d.v0, d.angle, d.h0, d.g);
            if (p.R <= L.X && p.hmax <= L.Y) path(p, L, p.T, COLORS[i % COLORS.length] + "99", 1.6, [5, 4]);
        });
    }

    // menara & meriam
    const bx = L.ox, by = L.oy - cur.h0 * L.s;
    if (cur.h0 > 0) { ctx.fillStyle = "#6b5d4a"; ctx.fillRect(bx - 12, by, 24, L.oy - by); }
    const th = cur.deg * Math.PI / 180;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(-th);
    ctx.fillStyle = "#33415c"; ctx.fillRect(0, -6, 36, 12); ctx.restore();
    ctx.fillStyle = "#12305a"; ctx.beginPath(); ctx.arc(bx, by, 9, 0, 7); ctx.fill();

    const p = posAt(cur, t), bX = L.ox + p.x * L.s, bY = L.oy - p.y * L.s;
    if (phase !== "idle") {
        path(cur, L, t, "#f2761f", 2.5);
        if (maxY > cur.h0 + 0.01 && t >= cur.tp) {   // penanda puncak
            const Yp = L.oy - maxY * L.s, Xp = L.ox + cur.vx * cur.tp * L.s;
            ctx.strokeStyle = "#7b5cd6"; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(L.ox, Yp); ctx.lineTo(Xp, Yp); ctx.stroke(); ctx.setLineDash([]);
            ctx.fillStyle = "#7b5cd6"; ctx.textAlign = "left"; ctx.font = "bold 12px Arial";
            ctx.fillText("h maks = " + nf(maxY) + " m", L.ox + 8, Yp - 5);
        }
    }
    if (phase === "landed") {
        const Xr = L.ox + cur.R * L.s;
        ctx.strokeStyle = "#d67c40"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(Xr, L.oy - 22); ctx.lineTo(Xr, L.oy + 6); ctx.stroke();
        ctx.fillStyle = "#d67c40"; ctx.textAlign = "center"; ctx.font = "bold 12px Arial";
        ctx.fillText("R = " + nf(cur.R) + " m", Math.min(Xr, L.W - 50), L.oy - 28);
    }

    // proyektil & vektor
    if (phase !== "idle" || true) {
        const vyN = cur.vy0 - cur.g * t, k = 60 / cur.v0;
        if ($("showVectors").checked && phase !== "idle") {
            arrow(bX, bY, bX + cur.vx * k, bY, "#2f80d1", "vx");
            arrow(bX, bY, bX, bY - vyN * k, "#e05a1a", "vy");
            arrow(bX, bY, bX + cur.vx * k, bY - vyN * k, "#12305a", "v");
        }
        ctx.fillStyle = "#f2761f"; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(bX, bY, 8, 0, 7); ctx.fill(); ctx.stroke();
    }
    ctx.textAlign = "left";
}

// ---------- tampilan nilai ----------
function updateStatic() {
    $("vxValue").textContent = nf(cur.vx) + " m/s";
    $("vy0Value").textContent = nf(cur.vy0) + " m/s";
    $("vxFormula").innerHTML = `${nf(cur.v0, 1)} × cos ${nf(cur.deg, 1)}°`;
    $("vy0Formula").innerHTML = `${nf(cur.v0, 1)} × sin ${nf(cur.deg, 1)}°`;
    inputs.forEach(o => o.d.textContent = nf(parseFloat(o.i.value), 1) + unit[o.k]);
}

function updateLive() {
    const p = posAt(cur, t), vy = cur.vy0 - cur.g * t, v = Math.hypot(cur.vx, vy);
    $("timeValue").textContent = nf(t) + " s";
    $("heightValue").textContent = nf(maxY) + " m";
    $("rangeValue").textContent = nf(p.x) + " m";
    $("speedValue").textContent = phase === "idle" ? "-" : nf(v) + " m/s";
    const done = phase === "landed";
    $("timeFormula").innerHTML = done ? `T = ${nf(cur.T)} s` : "";
    $("heightFormula").innerHTML = done ? `h₀ + ${frac("v₀y²", "2g")} = ${nf(cur.h0)} + ${frac(nf(cur.vy0) + "²", nf(2 * cur.g))}` : "";
    $("rangeFormula").innerHTML = done ? `vₓ × T = ${nf(cur.vx)} × ${nf(cur.T)}` : "";
    $("speedFormula").innerHTML = phase === "idle" ? "" : `√(${nf(cur.vx)}² + ${nf(vy)}²)`;
}

function steps() {
    const box = $("formulaSteps");
    if (phase !== "landed") { box.innerHTML = '<strong>Langkah Perhitungan</strong><span class="steps-empty">Tembakkan proyektil sampai mendarat untuk melihat langkah perhitungannya.</span>'; return; }
    const c = cur, row = (n, name, eq) => `<div class="step-row"><span class="step-no">${n}</span><div><span class="step-name">${name}</span><span class="eq">${eq}</span></div></div>`;
    box.innerHTML = "<strong>Langkah Perhitungan</strong>" +
        row(1, "Uraikan kecepatan awal", `vₓ = ${nf(c.v0, 1)} cos ${nf(c.deg, 1)}° = ${nf(c.vx)} m/s<br>v₀y = ${nf(c.v0, 1)} sin ${nf(c.deg, 1)}° = ${nf(c.vy0)} m/s`) +
        row(2, "Waktu mencapai titik tertinggi", `t<sub>p</sub> = ${frac("v₀y", "g")} = ${frac(nf(c.vy0), nf(c.g))} = ${nf(c.tp)} s`) +
        row(3, "Tinggi maksimum", `h<sub>maks</sub> = ${nf(c.h0)} + ${frac(nf(c.vy0) + "²", "2 × " + nf(c.g))} = ${nf(c.hmax)} m`) +
        row(4, "Waktu tempuh total", `T = ${frac(nf(c.vy0) + " + √(" + nf(c.vy0) + "² + 2 × " + nf(c.g) + " × " + nf(c.h0) + ")", nf(c.g))} = ${nf(c.T)} s`) +
        row(5, "Jangkauan", `R = vₓ × T = ${nf(c.vx)} × ${nf(c.T)} = ${nf(c.R)} m`);
}

function refreshAll() { updateStatic(); updateLive(); steps(); draw(); }

// ---------- kontrol simulasi ----------
function lock(f) {
    inputs.forEach(o => { o.s.disabled = o.i.disabled = f; });
    planetSelect.disabled = f; fireButton.disabled = f;
}

function reset(msg) {
    cancelAnimationFrame(raf); phase = "idle"; t = 0; maxY = 0; saved = false;
    cur = readParams(); maxY = cur.h0; lock(false);
    saveButton.disabled = true; fireButton.textContent = "🎯 Tembakkan";
    setStatus(msg || "Atur parameter, lalu tekan \"Tembakkan\".");
    refreshAll();
}

function fire() {
    if (phase === "flying") return;
    cur = readParams(); t = 0; maxY = cur.h0; saved = false; phase = "flying";
    const dur = clamp(cur.T, 3, 8) / parseFloat(speedSelect.value);
    timeScale = cur.T / dur; last = performance.now();
    lock(true); saveButton.disabled = true;
    setStatus("Proyektil sedang melayang...");
    raf = requestAnimationFrame(frame);
}

function frame(now) {
    if (phase !== "flying") return;
    t += (now - last) / 1000 * timeScale; last = now;
    if (t >= cur.T) { t = cur.T; phase = "landed"; }
    maxY = Math.max(maxY, posAt(cur, Math.min(t, cur.T)).y);
    if (phase === "landed") {
        maxY = cur.hmax; lock(false); fireButton.textContent = "🎯 Tembakkan Lagi"; saveButton.disabled = false;
        setStatus(`Proyektil mendarat. Waktu ${nf(cur.T)} s, tinggi maksimum ${nf(cur.hmax)} m, jangkauan ${nf(cur.R)} m. Tekan "Simpan Pengamatan".`);
        steps();
    }
    updateLive(); draw();
    if (phase === "flying") raf = requestAnimationFrame(frame);
}

function save() {
    if (phase !== "landed") return;
    if (saved) { setStatus("Pengamatan ini sudah disimpan. Ubah parameter lalu tembakkan lagi."); return; }
    const d = load();
    d.push({ id: Date.now(), planet: planetSelect.value, g: cur.g, v0: cur.v0, angle: cur.deg, h0: cur.h0,
             time: +cur.T.toFixed(3), hmax: +cur.hmax.toFixed(3), range: +cur.R.toFixed(3) });
    store(d); saved = true; saveButton.disabled = true;
    setStatus(`Pengamatan ke-${d.length} tersimpan.`);
    renderData(); draw();
}

// ---------- tabel & ringkasan ----------
function renderData() {
    const d = load(), body = $("observationBody");
    body.innerHTML = d.length ? d.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(PLANETS[r.planet]?.n || r.planet)}</td><td>${nf(r.v0, 1)}</td><td>${nf(r.angle, 1)}</td><td>${nf(r.h0, 1)}</td><td>${nf(r.time)}</td><td>${nf(r.hmax)}</td><td>${nf(r.range)}</td></tr>`).join("")
        : '<tr><td colspan="8">Belum ada data pengamatan.</td></tr>';
    $("totalExperiments").textContent = d.length;
    $("maxRange").textContent = nf(Math.max(0, ...d.map(r => r.range))) + " m";
    $("maxHeight").textContent = nf(Math.max(0, ...d.map(r => r.hmax))) + " m";
    const f = $("gravityFilter"), keep = f.value;
    f.innerHTML = '<option value="all">Semua Lokasi</option>' + [...new Set(d.map(r => r.planet))].map(k => `<option value="${esc(k)}">${esc(PLANETS[k]?.n || k)}</option>`).join("");
    f.value = [...f.options].some(o => o.value === keep) ? keep : "all";
    renderChart();
}

// ---------- grafik ----------
let chart;
function renderChart() {
    const mode = $("chartMode").value, fv = $("gravityFilter").value;
    const d = load().filter(r => fv === "all" || r.planet === fv);
    $("emptyChart").style.display = d.length ? "none" : "block";
    $("analyzedCount").textContent = d.length;
    $("chartDesc").innerHTML = mode === "path" ? "Sumbu X: jarak mendatar x (m)<br>Sumbu Y: ketinggian y (m)"
        : mode === "range" ? "Sumbu X: sudut elevasi (°)<br>Sumbu Y: jangkauan R (m)" : "Sumbu X: sudut elevasi (°)<br>Sumbu Y: tinggi maksimum (m)";
    if (chart) { chart.destroy(); chart = null; }
    const ctxc = $("projectileChart");
    if (typeof Chart === "undefined" || !d.length) { analysis(d); return; }
    let ds;
    if (mode === "path") {
        ds = d.slice(-8).map((r, i) => {
            const p = calc(r.v0, r.angle, r.h0, r.g), pts = [];
            for (let k = 0; k <= 40; k++) { const q = posAt(p, p.T * k / 40); pts.push({ x: +q.x.toFixed(3), y: +q.y.toFixed(3) }); }
            return { label: `v₀=${r.v0}, θ=${r.angle}°, h₀=${r.h0}, ${PLANETS[r.planet]?.n || ""}`, data: pts, showLine: true, pointRadius: 0, borderColor: COLORS[i % 8], borderWidth: 2.5, tension: 0 };
        });
    } else {
        const pts = d.map(r => ({ x: r.angle, y: mode === "range" ? r.range : r.hmax })).sort((a, b) => a.x - b.x);
        ds = [{ label: mode === "range" ? "Jangkauan (m)" : "Tinggi maksimum (m)", data: pts, showLine: true, borderColor: "#2f80d1", backgroundColor: "#f2761f", pointRadius: 5, borderWidth: 2, tension: 0.25 }];
    }
    const lab = { path: ["Jarak x (m)", "Ketinggian y (m)"], range: ["Sudut elevasi (°)", "Jangkauan (m)"], height: ["Sudut elevasi (°)", "Tinggi maksimum (m)"] }[mode];
    chart = new Chart(ctxc, { type: "scatter", data: { datasets: ds }, options: {
        responsive: true, maintainAspectRatio: false, animation: false,
        scales: { x: { type: "linear", title: { display: true, text: lab[0] }, min: 0 }, y: { title: { display: true, text: lab[1] }, min: 0 } },
        plugins: { legend: { display: mode === "path" || false, labels: { boxWidth: 12, font: { size: 11 } } } }
    } });
    analysis(d);
}

function analysis(d) {
    if (!d.length) { $("bestRange").textContent = "Belum tersedia"; $("bestHeight").textContent = "-"; $("analysisNote").textContent = "Analisis akan muncul setelah data pengamatan tersedia."; return; }
    const br = d.reduce((a, b) => b.range > a.range ? b : a), bh = d.reduce((a, b) => b.hmax > a.hmax ? b : a);
    $("bestRange").textContent = `${nf(br.range)} m (θ = ${nf(br.angle, 1)}°)`;
    $("bestHeight").textContent = `${nf(bh.hmax)} m (θ = ${nf(bh.angle, 1)}°)`;
    const same = d.filter(r => r.v0 === br.v0 && r.h0 === br.h0 && r.planet === br.planet);
    let note = `Jangkauan terjauh (${nf(br.range)} m) tercatat pada v₀ = ${nf(br.v0, 1)} m/s dan θ = ${nf(br.angle, 1)}°. `;
    note += same.length >= 3 ? `Dari ${same.length} data dengan v₀, h₀, dan lokasi yang sama, jangkauan terbesar diperoleh pada θ = ${nf(br.angle, 1)}°; untuk h₀ = 0 nilai teoretisnya 45°.` : "Tambahkan data dengan sudut berbeda (v₀, h₀, dan lokasi tetap) untuk melihat sudut optimum.";
    $("analysisNote").textContent = note;
}

// ---------- ekspor ----------
function exportCSV() {
    const d = load(); if (!d.length) { alert("Belum ada data untuk diekspor."); return; }
    const rows = [["No", "Lokasi", "g (m/s2)", "v0 (m/s)", "Sudut (derajat)", "h0 (m)", "Waktu total (s)", "Tinggi maks (m)", "Jangkauan (m)"]]
        .concat(d.map((r, i) => [i + 1, PLANETS[r.planet]?.n || r.planet, r.g, r.v0, r.angle, r.h0, r.time, r.hmax, r.range]));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + rows.map(r => r.join(",")).join("\n")], { type: "text/csv" }));
    a.download = "data-gerak-parabola.csv"; a.click(); URL.revokeObjectURL(a.href);
}

// ---------- jawaban pertanyaan ----------
function answers() { try { const v = JSON.parse(localStorage.getItem(ANS)); return v && typeof v === "object" && !Array.isArray(v) ? v : {}; } catch (e) { return {}; } }
function initAnswers() {
    const fields = document.querySelectorAll("#pertanyaan [data-save]"), st = $("answerSaveStatus"), a = answers();
    fields.forEach(f => {
        if (typeof a[f.id] === "string") f.value = a[f.id];
        f.addEventListener("input", () => {
            const all = answers(); all[f.id] = f.value;
            try { localStorage.setItem(ANS, JSON.stringify(all)); st.textContent = "Jawaban tersimpan otomatis."; } catch (e) { st.textContent = "Penyimpanan gagal."; }
        });
    });
}

// ---------- inisialisasi ----------
function bindInputs() {
    inputs.forEach(o => {
        o.s.addEventListener("input", () => { o.i.value = o.s.value; reset(); });
        o.i.addEventListener("input", () => { if (o.i.value === "") return; o.i.value = clamp(parseFloat(o.i.value) || o.mn, o.mn, o.mx); o.s.value = o.i.value; reset(); });
    });
    planetSelect.addEventListener("change", () => reset());
    ["showVectors", "showGhosts"].forEach(id => $(id).addEventListener("change", draw));
    fireButton.addEventListener("click", fire);
    resetButton.addEventListener("click", () => reset());
    saveButton.addEventListener("click", save);
    $("exportButton").addEventListener("click", exportCSV);
    $("deleteButton").addEventListener("click", () => { if (load().length && confirm("Hapus semua data pengamatan?")) { store([]); renderData(); draw(); } });
    $("chartMode").addEventListener("change", renderChart);
    $("gravityFilter").addEventListener("change", renderChart);
    $("refreshChart").addEventListener("click", renderData);
    $("downloadChart").addEventListener("click", () => {
        if (!chart) { alert("Belum ada grafik untuk diunduh."); return; }
        const a = document.createElement("a"); a.href = chart.toBase64Image(); a.download = "grafik-gerak-parabola.png"; a.click();
    });
    window.addEventListener("resize", () => { resize(); draw(); });
    window.addEventListener("storage", e => { if (e.key === KEY) { renderData(); draw(); } });
}

function start() { bindInputs(); initAnswers(); resize(); renderData(); reset(); }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
