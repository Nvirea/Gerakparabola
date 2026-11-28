/* =================================================
   SIDEBAR BERSAMA
   Satu sumber menu untuk semua halaman, sehingga
   tampilannya selalu sama dan tetap di tempatnya.
   (Script ini dimuat tepat setelah <aside id="sidebar">.)
================================================= */
(function () {

    const sidebar = document.getElementById("sidebar");

    if (!sidebar) {
        return;
    }

    const items = [
        ["index.html", "▦", "Dashboard"],
        ["petunjuk.html", "ℹ️", "Petunjuk Penggunaan"],
        ["materi.html", "📚", "Materi Pembelajaran"],
        ["simulasi.html", "🔬", "Virtual Laboratory"],
        ["lkpd.html", "📝", "LKPD Digital"],
        ["evaluasi.html", "✏️", "Evaluasi"]
    ];

    let current = window.location.pathname.split("/").pop();

    if (current === "") {
        current = "index.html";
    } else if (!current.includes(".")) {
        current += ".html";
    }

    sidebar.classList.add("sidebar");

    sidebar.innerHTML = `
        <div class="brand">
            <div class="brand-icon">🚀</div>
            <div>
                <h2>VIRTUAL LAB</h2>
                <small>GERAK PARABOLA</small>
            </div>
        </div>

        <p class="menu-heading">MENU UTAMA</p>

        <nav class="sidebar-menu">
            ${items.map(([href, icon, label]) => `
            <a href="${href}" class="menu-item${href === current ? " active" : ""}">
                <span>${icon}</span> ${label}
            </a>`).join("")}
        </nav>

        <div class="sidebar-footer">
            <strong>VIRTUAL LAB</strong>
            <p>Media Pembelajaran Fisika SMA</p>
            <small>Versi 1.0</small>
        </div>
    `;

})();
