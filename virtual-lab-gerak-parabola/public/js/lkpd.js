document.addEventListener("DOMContentLoaded", () => {
    const OBS = "virtualLabParabolaData", ANS = "virtualLabParabolaLKPDAnswers";
    const NAMES = { earth: "Bumi", moon: "Bulan", mars: "Mars", jupiter: "Jupiter" };
    const fields = document.querySelectorAll("[data-save]");
    const saveStatus = document.getElementById("saveStatus");
    const obsStatus = document.getElementById("observationStatus");

    const read = (k, f) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? f; } catch (e) { return f; } };
    const nf = v => Number.isFinite(+v) ? new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 }).format(v) : "–";
    const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#003399;" }[c]));
    const data = () => { const d = read(OBS, []); return Array.isArray(d) ? d : []; };

    function saveAnswers() {
        const s = read(ANS, {}), a = s && typeof s === "object" && !Array.isArray(s) ? { ...s } : {};
        fields.forEach(f => { if (f.id) a[f.id] = f.value; });
        try { localStorage.setItem(ANS, JSON.stringify(a)); if (saveStatus) saveStatus.textContent = "Identitas dan jawaban tersimpan otomatis pada perangkat ini."; }
        catch (e) { if (saveStatus) saveStatus.textContent = "Penyimpanan gagal. Periksa ruang penyimpanan browser."; }
    }

    function loadAnswers() {
        const a = read(ANS, {});
        fields.forEach(f => { if (f.id && typeof a[f.id] === "string") f.value = a[f.id]; });
        try {
            const u = window.VLAuth && VLAuth.getUser();
            const n = document.getElementById("studentName"), k = document.getElementById("studentClass");
            if (u && n && !n.value.trim()) n.value = u.name;
            if (u && k && !k.value.trim() && u.kelas) k.value = u.kelas;
        } catch (e) {}
    }

    function renderObservations() {
        const d = data(), body = document.getElementById("lkpdObservationBody"), sum = document.getElementById("materialSummaryBody");
        if (!d.length) {
            body.innerHTML = '<tr><td colspan="8">Data pengamatan belum tersedia. Lakukan simulasi terlebih dahulu.</td></tr>';
            sum.innerHTML = '<tr><td colspan="4">Ringkasan akan muncul setelah data tersedia.</td></tr>';
            if (obsStatus) obsStatus.textContent = "Data hasil simulasi akan ditampilkan secara otomatis.";
            return;
        }
        body.innerHTML = d.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(NAMES[r.planet] || r.planet)}</td><td>${nf(r.v0)}</td><td>${nf(r.angle)}</td><td>${nf(r.h0)}</td><td>${nf(r.time)}</td><td>${nf(r.hmax)}</td><td>${nf(r.range)}</td></tr>`).join("");
        const groups = {};
        d.forEach(r => (groups[r.planet] = groups[r.planet] || []).push(r));
        sum.innerHTML = Object.keys(groups).map(k => {
            const g = groups[k], avg = f => g.reduce((a, r) => a + (+r[f] || 0), 0) / g.length;
            return `<tr><td>${esc(NAMES[k] || k)}</td><td>${g.length}</td><td>${nf(avg("hmax"))}</td><td>${nf(avg("range"))}</td></tr>`;
        }).join("");
        if (obsStatus) obsStatus.textContent = `${d.length} data pengujian berhasil ditampilkan.`;
    }

    fields.forEach(f => f.addEventListener("input", saveAnswers));
    document.getElementById("printLKPD")?.addEventListener("click", () => window.print());
    document.getElementById("refreshLKPD")?.addEventListener("click", renderObservations);
    document.getElementById("clearAnswers")?.addEventListener("click", () => {
        if (!confirm("Hapus semua jawaban LKPD di perangkat ini?")) return;
        try { localStorage.removeItem(ANS); } catch (e) {}
        fields.forEach(f => { f.value = ""; });
        if (saveStatus) saveStatus.textContent = "Jawaban LKPD telah dihapus.";
    });
    window.addEventListener("storage", renderObservations);
    loadAnswers(); renderObservations();
});
