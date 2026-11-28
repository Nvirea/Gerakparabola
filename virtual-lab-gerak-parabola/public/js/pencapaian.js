/* =================================================
   PENCAPAIAN BELAJAR
   Menghitung kemajuan siswa pada empat bagian
   (materi, virtual lab, LKPD, evaluasi) dari data
   yang tersimpan di perangkat, lalu menampilkannya
   pada elemen [data-ach] di setiap halaman.
================================================= */
(function () {

    const PROGRESS_PREFIX = "virtualLabParabolaProgress:";
    const OBSERVATION_KEY = "virtualLabParabolaData";
    const ANSWER_KEY = "virtualLabParabolaLKPDAnswers";
    const EVALUATION_KEY = "virtualLabParabolaEvaluasi";

    const TOPIC_TOTAL = 4;       // topik pada halaman materi
    const OBSERVATION_TARGET = 6; // data pengamatan yang dianggap cukup

    // Isian LKPD yang dihitung (tanpa identitas). Empat isian terakhir
    // berada di halaman Virtual Laboratory dan disimpan di tempat yang sama.
    const ANSWER_IDS = [
        "orientationAnswer", "problemStatement", "hypothesis",
        "analysis1", "analysis2", "analysis3", "analysis4",
        "analysis5", "analysis6", "analysis7", "analysis8",
        "conclusion1", "conclusion2", "conclusion3", "conclusion4", "conclusion5",
        "reflection1", "reflection2", "reflection3", "reflection4",
        "investigation1", "investigation2", "investigation3", "investigation4"
    ];

    // ---------- penyimpanan ----------

    function readJSON(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw === null ? fallback : (JSON.parse(raw) ?? fallback);
        } catch (e) {
            return fallback;
        }
    }

    function userName() {
        try {
            const u = window.VLAuth && window.VLAuth.getUser();
            return u && u.name ? String(u.name).trim().toLowerCase() : "";
        } catch (e) {
            return "";
        }
    }

    function progressKey() {
        return PROGRESS_PREFIX + (userName() || "tamu");
    }

    function readProgress() {
        const p = readJSON(progressKey(), {});
        return { topics: Array.isArray(p.topics) ? p.topics : [] };
    }

    function markTopic(index) {
        const p = readProgress();

        if (!Number.isInteger(index) || index < 0 || index >= TOPIC_TOTAL) {
            return;
        }

        if (!p.topics.includes(index)) {
            p.topics.push(index);

            try {
                localStorage.setItem(progressKey(), JSON.stringify(p));
            } catch (e) {
                console.error("Gagal menyimpan progres materi:", e);
            }
        }

        render();
    }

    // ---------- perhitungan ----------

    function stages() {
        const topics = readProgress().topics.length;

        const observations = readJSON(OBSERVATION_KEY, []);
        const obsCount = Array.isArray(observations) ? observations.length : 0;

        const answers = readJSON(ANSWER_KEY, {});
        const filled = ANSWER_IDS.filter(id =>
            answers && typeof answers[id] === "string" && answers[id].trim() !== ""
        ).length;

        const history = readJSON(EVALUATION_KEY, []);
        const user = userName();
        const mine = (Array.isArray(history) ? history : []).filter(h =>
            !user || !h.name || String(h.name).trim().toLowerCase() === user
        );
        const best = mine.reduce((m, h) => Math.max(m, Number(h.score) || 0), 0);

        return [
            {
                id: "materi", icon: "📚", title: "Materi Pembelajaran", href: "materi.html",
                value: topics, max: TOPIC_TOTAL,
                text: `${topics} dari ${TOPIC_TOTAL} topik sudah dipelajari`
            },
            {
                id: "lab", icon: "🔬", title: "Virtual Laboratory", href: "simulasi.html",
                value: Math.min(obsCount, OBSERVATION_TARGET), max: OBSERVATION_TARGET,
                text: `${obsCount} data pengamatan tercatat (target ${OBSERVATION_TARGET})`
            },
            {
                id: "lkpd", icon: "📝", title: "LKPD Digital", href: "lkpd.html",
                value: filled, max: ANSWER_IDS.length,
                text: `${filled} dari ${ANSWER_IDS.length} isian sudah terisi`
            },
            {
                id: "evaluasi", icon: "✏️", title: "Evaluasi", href: "evaluasi.html",
                value: Math.min(100, best), max: 100,
                text: mine.length
                    ? `Skor terbaik ${best} dari 100 · ${mine.length} sesi selesai`
                    : "Belum mengerjakan evaluasi"
            }
        ];
    }

    const percent = s => Math.round(Math.min(1, s.value / s.max) * 100);

    function status(p) {
        if (p === 0) return "Belum mulai";
        if (p < 40) return "Baru memulai";
        if (p < 70) return "Sedang berjalan";
        if (p < 100) return "Hampir tuntas";
        return "Tuntas";
    }

    // ---------- tampilan ----------

    function render() {
        const list = stages();
        const total = Math.round(list.reduce((a, s) => a + percent(s), 0) / list.length);
        const done = list.filter(s => percent(s) === 100).length;

        document.querySelectorAll("[data-ach]").forEach(el => {
            const id = el.dataset.ach;

            if (id === "ring") {
                el.innerHTML = `
                    <a class="hero-ring-card" href="#pencapaian">
                        <div class="ach-ring" style="--p:${total}"><i>${total}%</i></div>
                        <div>
                            <b>Pencapaian belajarmu</b>
                            <small>${status(total)} · ${done} dari ${list.length} bagian tuntas</small>
                        </div>
                    </a>`;
                return;
            }

            if (id === "all") {
                el.innerHTML = `
                    <div class="ach-top">
                        <div class="ach-ring" style="--p:${total}"><i>${total}%</i></div>
                        <div>
                            <div class="ach-title">Pencapaian belajarmu</div>
                            <div class="ach-text">${status(total)} · ${done} dari ${list.length} bagian tuntas</div>
                        </div>
                    </div>
                    <div class="ach-grid">
                        ${list.map(s => `
                        <a class="ach-row" href="${s.href}">
                            <div class="ach-row-top">
                                <span>${s.icon} ${s.title}</span>
                                <b>${percent(s)}%</b>
                            </div>
                            <div class="ach-bar"><i style="width:${percent(s)}%"></i></div>
                            <small>${s.text}</small>
                        </a>`).join("")}
                    </div>`;
                return;
            }

            const s = list.find(x => x.id === id);

            if (!s) {
                return;
            }

            el.innerHTML = `
                <div class="ach-top ach-top-compact">
                    <span class="ach-icon">${s.icon}</span>
                    <div>
                        <div class="ach-title">Pencapaianmu di ${s.title}</div>
                        <div class="ach-text">${s.text}</div>
                    </div>
                    <span class="ach-pill">${percent(s)}%</span>
                </div>
                <div class="ach-bar"><i style="width:${percent(s)}%"></i></div>`;
        });
    }

    // ---------- pelacakan materi ----------

    function trackMaterials() {
        if (!document.getElementById("topicTabs")) {
            return;
        }

        const syncActive = () => {
            const panel = document.querySelector(".topic-section.page-panel.active");
            const match = panel && /^topic(\d+)$/.exec(panel.id);

            if (match) {
                markTopic(Number(match[1]));
            }
        };

        document.addEventListener("click", event => {
            if (event.target.closest(".topic-tab, #prevTopic, #nextTopic")) {
                setTimeout(syncActive, 0);
            }
        });

        syncActive();
    }

    window.Pencapaian = { render, markTopic };

    document.addEventListener("DOMContentLoaded", () => {
        render();
        trackMaterials();

        // Perbarui saat data berubah di tab lain atau saat halaman kembali aktif.
        window.addEventListener("storage", render);
        document.addEventListener("visibilitychange", () => {
            if (!document.hidden) {
                render();
            }
        });

        // Data pada halaman yang sama (mis. mencatat pengamatan) tidak memicu
        // event storage, jadi segarkan berkala.
        setInterval(render, 2000);
    });

})();
