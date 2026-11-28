// =====================================================
// BANK SOAL EVALUASI GERAK PARABOLA (80 soal)
// Setiap sesi menampilkan 10 soal acak dari bank, tidak diulang sampai
// seluruh soal pada topiknya pernah muncul (riwayat disimpan per siswa).
// Format: id, t (topik), q (pertanyaan), o (4 pilihan), a (indeks benar), e (pembahasan)
// Komposisi bank: komponen 12, posisi-waktu 12, tinggi-maks 18, jangkauan 16, horizontal 12, konsep 10
// =====================================================
const EV_BANK = [
    {"id": 1, "t": "komponen", "q": "Sebuah proyektil ditembakkan dengan kecepatan awal \\(v_0=50\\,\\text{m/s}\\) dan sudut elevasi \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)). Komponen kecepatan awal pada arah horizontal adalah ...", "o": ["\\(40\\,\\text{m/s}\\)", "\\(30\\,\\text{m/s}\\)", "\\(50\\,\\text{m/s}\\)", "\\(70\\,\\text{m/s}\\)"], "a": 0, "e": "Komponen horizontal:\\[v_{0x}=v_0\\cos\\theta=50\\times0{,}8=40\\,\\text{m/s}\\]"},
    {"id": 2, "t": "komponen", "q": "Sebuah proyektil ditembakkan dengan kecepatan awal \\(v_0=25\\,\\text{m/s}\\) dan sudut elevasi \\(53^\\circ\\) (\\(\\sin 53^\\circ=0{,}8\\); \\(\\cos 53^\\circ=0{,}6\\)). Komponen kecepatan awal pada arah vertikal adalah ...", "o": ["\\(15\\,\\text{m/s}\\)", "\\(20\\,\\text{m/s}\\)", "\\(25\\,\\text{m/s}\\)", "\\(35\\,\\text{m/s}\\)"], "a": 1, "e": "Komponen vertikal:\\[v_{0y}=v_0\\sin\\theta=25\\times0{,}8=20\\,\\text{m/s}\\]"},
    {"id": 3, "t": "komponen", "q": "Sebuah proyektil ditembakkan dengan kecepatan awal \\(v_0=100\\,\\text{m/s}\\) dan sudut elevasi \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)). Kecepatan proyektil di titik tertinggi lintasan adalah ...", "o": ["\\(0\\,\\text{m/s}\\)", "\\(60\\,\\text{m/s}\\)", "\\(80\\,\\text{m/s}\\)", "\\(100\\,\\text{m/s}\\)"], "a": 2, "e": "Di titik tertinggi \\(v_y=0\\), tetapi komponen horizontal tidak berubah (GLB). Jadi kecepatannya \\(v=v_{0x}=v_0\\cos\\theta=80\\,\\text{m/s}\\)."},
    {"id": 4, "t": "komponen", "q": "Sebuah proyektil ditembakkan dengan kecepatan awal \\(v_0=40\\,\\text{m/s}\\) dan sudut elevasi \\(53^\\circ\\) (\\(\\sin 53^\\circ=0{,}8\\); \\(\\cos 53^\\circ=0{,}6\\)). Dengan \\(g=10\\,\\text{m/s}^2\\), komponen kecepatan vertikal pada \\(t=1\\,\\text{s}\\) adalah ... (tanda + berarti ke atas)", "o": ["\\(42\\,\\text{m/s}\\)", "\\(32\\,\\text{m/s}\\)", "\\(-22\\,\\text{m/s}\\)", "\\(22\\,\\text{m/s}\\)"], "a": 3, "e": "\\[v_y=v_0\\sin\\theta-gt=32-10\\times1=22\\,\\text{m/s}\\]"},
    {"id": 5, "t": "komponen", "q": "Sebuah proyektil ditembakkan dengan kecepatan awal \\(v_0=20\\,\\text{m/s}\\) dan sudut elevasi \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)). Komponen kecepatan awal pada arah horizontal adalah ...", "o": ["\\(16\\,\\text{m/s}\\)", "\\(12\\,\\text{m/s}\\)", "\\(20\\,\\text{m/s}\\)", "\\(28\\,\\text{m/s}\\)"], "a": 0, "e": "Komponen horizontal:\\[v_{0x}=v_0\\cos\\theta=20\\times0{,}8=16\\,\\text{m/s}\\]"},
    {"id": 6, "t": "komponen", "q": "Sebuah proyektil ditembakkan dengan kecepatan awal \\(v_0=60\\,\\text{m/s}\\) dan sudut elevasi \\(53^\\circ\\) (\\(\\sin 53^\\circ=0{,}8\\); \\(\\cos 53^\\circ=0{,}6\\)). Komponen kecepatan awal pada arah vertikal adalah ...", "o": ["\\(36\\,\\text{m/s}\\)", "\\(48\\,\\text{m/s}\\)", "\\(60\\,\\text{m/s}\\)", "\\(84\\,\\text{m/s}\\)"], "a": 1, "e": "Komponen vertikal:\\[v_{0y}=v_0\\sin\\theta=60\\times0{,}8=48\\,\\text{m/s}\\]"},
    {"id": 7, "t": "komponen", "q": "Sebuah proyektil ditembakkan dengan kecepatan awal \\(v_0=10\\,\\text{m/s}\\) dan sudut elevasi \\(53^\\circ\\) (\\(\\sin 53^\\circ=0{,}8\\); \\(\\cos 53^\\circ=0{,}6\\)). Kecepatan proyektil di titik tertinggi lintasan adalah ...", "o": ["\\(0\\,\\text{m/s}\\)", "\\(8\\,\\text{m/s}\\)", "\\(6\\,\\text{m/s}\\)", "\\(10\\,\\text{m/s}\\)"], "a": 2, "e": "Di titik tertinggi \\(v_y=0\\), tetapi komponen horizontal tidak berubah (GLB). Jadi kecepatannya \\(v=v_{0x}=v_0\\cos\\theta=6\\,\\text{m/s}\\)."},
    {"id": 8, "t": "komponen", "q": "Sebuah proyektil ditembakkan dengan kecepatan awal \\(v_0=30\\,\\text{m/s}\\) dan sudut elevasi \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)). Dengan \\(g=10\\,\\text{m/s}^2\\), komponen kecepatan vertikal pada \\(t=2\\,\\text{s}\\) adalah ... (tanda + berarti ke atas)", "o": ["\\(38\\,\\text{m/s}\\)", "\\(18\\,\\text{m/s}\\)", "\\(2\\,\\text{m/s}\\)", "\\(-2\\,\\text{m/s}\\)"], "a": 3, "e": "\\[v_y=v_0\\sin\\theta-gt=18-10\\times2=-2\\,\\text{m/s}\\]"},
    {"id": 9, "t": "komponen", "q": "Sebuah proyektil ditembakkan dengan kecepatan awal \\(v_0=80\\,\\text{m/s}\\) dan sudut elevasi \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)). Komponen kecepatan awal pada arah horizontal adalah ...", "o": ["\\(64\\,\\text{m/s}\\)", "\\(48\\,\\text{m/s}\\)", "\\(80\\,\\text{m/s}\\)", "\\(112\\,\\text{m/s}\\)"], "a": 0, "e": "Komponen horizontal:\\[v_{0x}=v_0\\cos\\theta=80\\times0{,}8=64\\,\\text{m/s}\\]"},
    {"id": 10, "t": "komponen", "q": "Sebuah proyektil ditembakkan dengan kecepatan awal \\(v_0=45\\,\\text{m/s}\\) dan sudut elevasi \\(53^\\circ\\) (\\(\\sin 53^\\circ=0{,}8\\); \\(\\cos 53^\\circ=0{,}6\\)). Komponen kecepatan awal pada arah vertikal adalah ...", "o": ["\\(27\\,\\text{m/s}\\)", "\\(36\\,\\text{m/s}\\)", "\\(45\\,\\text{m/s}\\)", "\\(63\\,\\text{m/s}\\)"], "a": 1, "e": "Komponen vertikal:\\[v_{0y}=v_0\\sin\\theta=45\\times0{,}8=36\\,\\text{m/s}\\]"},
    {"id": 11, "t": "komponen", "q": "Sebuah proyektil ditembakkan dengan kecepatan awal \\(v_0=70\\,\\text{m/s}\\) dan sudut elevasi \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)). Kecepatan proyektil di titik tertinggi lintasan adalah ...", "o": ["\\(0\\,\\text{m/s}\\)", "\\(42\\,\\text{m/s}\\)", "\\(56\\,\\text{m/s}\\)", "\\(70\\,\\text{m/s}\\)"], "a": 2, "e": "Di titik tertinggi \\(v_y=0\\), tetapi komponen horizontal tidak berubah (GLB). Jadi kecepatannya \\(v=v_{0x}=v_0\\cos\\theta=56\\,\\text{m/s}\\)."},
    {"id": 12, "t": "komponen", "q": "Sebuah proyektil ditembakkan dengan kecepatan awal \\(v_0=35\\,\\text{m/s}\\) dan sudut elevasi \\(53^\\circ\\) (\\(\\sin 53^\\circ=0{,}8\\); \\(\\cos 53^\\circ=0{,}6\\)). Dengan \\(g=10\\,\\text{m/s}^2\\), komponen kecepatan vertikal pada \\(t=3\\,\\text{s}\\) adalah ... (tanda + berarti ke atas)", "o": ["\\(58\\,\\text{m/s}\\)", "\\(28\\,\\text{m/s}\\)", "\\(2\\,\\text{m/s}\\)", "\\(-2\\,\\text{m/s}\\)"], "a": 3, "e": "\\[v_y=v_0\\sin\\theta-gt=28-10\\times3=-2\\,\\text{m/s}\\]"},
    {"id": 13, "t": "posisi-waktu", "q": "Proyektil ditembakkan dengan \\(v_0=50\\,\\text{m/s}\\) dan sudut \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)), \\(g=10\\,\\text{m/s}^2\\). Posisi horizontal proyektil saat \\(t=2\\,\\text{s}\\) adalah ...", "o": ["\\(80\\,\\text{m}\\)", "\\(60\\,\\text{m}\\)", "\\(100\\,\\text{m}\\)", "\\(40\\,\\text{m}\\)"], "a": 0, "e": "Arah horizontal GLB:\\[x=v_0\\cos\\theta\\,t=40\\times2=80\\,\\text{m}\\]"},
    {"id": 14, "t": "posisi-waktu", "q": "Proyektil ditembakkan dengan \\(v_0=25\\,\\text{m/s}\\) dan sudut \\(53^\\circ\\) (\\(\\sin 53^\\circ=0{,}8\\); \\(\\cos 53^\\circ=0{,}6\\)), \\(g=10\\,\\text{m/s}^2\\). Ketinggian proyektil (dari tanah, ditembakkan dari tanah) saat \\(t=1\\,\\text{s}\\) adalah ...", "o": ["\\(20\\,\\text{m}\\)", "\\(15\\,\\text{m}\\)", "\\(25\\,\\text{m}\\)", "\\(10\\,\\text{m}\\)"], "a": 1, "e": "Arah vertikal GLBB:\\[y=v_0\\sin\\theta\\,t-\\tfrac12gt^2=20\\times1-5\\times1^2=15\\,\\text{m}\\]"},
    {"id": 15, "t": "posisi-waktu", "q": "Proyektil ditembakkan dengan \\(v_0=100\\,\\text{m/s}\\) dan sudut \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)), \\(g=10\\,\\text{m/s}^2\\). Proyektil ditembakkan dari ketinggian \\(20\\,\\text{m}\\) di atas tanah. Ketinggiannya saat \\(t=3\\,\\text{s}\\) adalah ...", "o": ["\\(135\\,\\text{m}\\)", "\\(200\\,\\text{m}\\)", "\\(155\\,\\text{m}\\)", "\\(245\\,\\text{m}\\)"], "a": 2, "e": "\\[y=h_0+v_0\\sin\\theta\\,t-\\tfrac12gt^2=20+60\\times3-5\\times3^2=155\\,\\text{m}\\]"},
    {"id": 16, "t": "posisi-waktu", "q": "Pada suatu saat, komponen kecepatan proyektil adalah \\(v_x=9\\,\\text{m/s}\\) dan \\(v_y=12\\,\\text{m/s}\\). Laju proyektil saat itu adalah ...", "o": ["\\(21\\,\\text{m/s}\\)", "\\(3\\,\\text{m/s}\\)", "\\(10{,}8\\,\\text{m/s}\\)", "\\(15\\,\\text{m/s}\\)"], "a": 3, "e": "\\[v=\\sqrt{v_x^2+v_y^2}=\\sqrt{9^2+12^2}=15\\,\\text{m/s}\\]"},
    {"id": 17, "t": "posisi-waktu", "q": "Proyektil ditembakkan dengan \\(v_0=20\\,\\text{m/s}\\) dan sudut \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)), \\(g=10\\,\\text{m/s}^2\\). Posisi horizontal proyektil saat \\(t=1\\,\\text{s}\\) adalah ...", "o": ["\\(16\\,\\text{m}\\)", "\\(12\\,\\text{m}\\)", "\\(20\\,\\text{m}\\)", "\\(8\\,\\text{m}\\)"], "a": 0, "e": "Arah horizontal GLB:\\[x=v_0\\cos\\theta\\,t=16\\times1=16\\,\\text{m}\\]"},
    {"id": 18, "t": "posisi-waktu", "q": "Proyektil ditembakkan dengan \\(v_0=60\\,\\text{m/s}\\) dan sudut \\(53^\\circ\\) (\\(\\sin 53^\\circ=0{,}8\\); \\(\\cos 53^\\circ=0{,}6\\)), \\(g=10\\,\\text{m/s}^2\\). Ketinggian proyektil (dari tanah, ditembakkan dari tanah) saat \\(t=4\\,\\text{s}\\) adalah ...", "o": ["\\(192\\,\\text{m}\\)", "\\(112\\,\\text{m}\\)", "\\(272\\,\\text{m}\\)", "\\(32\\,\\text{m}\\)"], "a": 1, "e": "Arah vertikal GLBB:\\[y=v_0\\sin\\theta\\,t-\\tfrac12gt^2=48\\times4-5\\times4^2=112\\,\\text{m}\\]"},
    {"id": 19, "t": "posisi-waktu", "q": "Proyektil ditembakkan dengan \\(v_0=50\\,\\text{m/s}\\) dan sudut \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)), \\(g=10\\,\\text{m/s}^2\\). Proyektil ditembakkan dari ketinggian \\(20\\,\\text{m}\\) di atas tanah. Ketinggiannya saat \\(t=1\\,\\text{s}\\) adalah ...", "o": ["\\(25\\,\\text{m}\\)", "\\(50\\,\\text{m}\\)", "\\(45\\,\\text{m}\\)", "\\(55\\,\\text{m}\\)"], "a": 2, "e": "\\[y=h_0+v_0\\sin\\theta\\,t-\\tfrac12gt^2=20+30\\times1-5\\times1^2=45\\,\\text{m}\\]"},
    {"id": 20, "t": "posisi-waktu", "q": "Pada suatu saat, komponen kecepatan proyektil adalah \\(v_x=60\\,\\text{m/s}\\) dan \\(v_y=80\\,\\text{m/s}\\). Laju proyektil saat itu adalah ...", "o": ["\\(140\\,\\text{m/s}\\)", "\\(20\\,\\text{m/s}\\)", "\\(480\\,\\text{m/s}\\)", "\\(100\\,\\text{m/s}\\)"], "a": 3, "e": "\\[v=\\sqrt{v_x^2+v_y^2}=\\sqrt{60^2+80^2}=100\\,\\text{m/s}\\]"},
    {"id": 21, "t": "posisi-waktu", "q": "Proyektil ditembakkan dengan \\(v_0=30\\,\\text{m/s}\\) dan sudut \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)), \\(g=10\\,\\text{m/s}^2\\). Posisi horizontal proyektil saat \\(t=2\\,\\text{s}\\) adalah ...", "o": ["\\(48\\,\\text{m}\\)", "\\(36\\,\\text{m}\\)", "\\(60\\,\\text{m}\\)", "\\(24\\,\\text{m}\\)"], "a": 0, "e": "Arah horizontal GLB:\\[x=v_0\\cos\\theta\\,t=24\\times2=48\\,\\text{m}\\]"},
    {"id": 22, "t": "posisi-waktu", "q": "Proyektil ditembakkan dengan \\(v_0=20\\,\\text{m/s}\\) dan sudut \\(53^\\circ\\) (\\(\\sin 53^\\circ=0{,}8\\); \\(\\cos 53^\\circ=0{,}6\\)), \\(g=10\\,\\text{m/s}^2\\). Ketinggian proyektil (dari tanah, ditembakkan dari tanah) saat \\(t=1\\,\\text{s}\\) adalah ...", "o": ["\\(16\\,\\text{m}\\)", "\\(11\\,\\text{m}\\)", "\\(21\\,\\text{m}\\)", "\\(6\\,\\text{m}\\)"], "a": 1, "e": "Arah vertikal GLBB:\\[y=v_0\\sin\\theta\\,t-\\tfrac12gt^2=16\\times1-5\\times1^2=11\\,\\text{m}\\]"},
    {"id": 23, "t": "posisi-waktu", "q": "Proyektil ditembakkan dengan \\(v_0=10\\,\\text{m/s}\\) dan sudut \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)), \\(g=10\\,\\text{m/s}^2\\). Proyektil ditembakkan dari ketinggian \\(20\\,\\text{m}\\) di atas tanah. Ketinggiannya saat \\(t=1\\,\\text{s}\\) adalah ...", "o": ["\\(1\\,\\text{m}\\)", "\\(26\\,\\text{m}\\)", "\\(21\\,\\text{m}\\)", "\\(31\\,\\text{m}\\)"], "a": 2, "e": "\\[y=h_0+v_0\\sin\\theta\\,t-\\tfrac12gt^2=20+6\\times1-5\\times1^2=21\\,\\text{m}\\]"},
    {"id": 24, "t": "posisi-waktu", "q": "Pada suatu saat, komponen kecepatan proyektil adalah \\(v_x=12\\,\\text{m/s}\\) dan \\(v_y=16\\,\\text{m/s}\\). Laju proyektil saat itu adalah ...", "o": ["\\(28\\,\\text{m/s}\\)", "\\(4\\,\\text{m/s}\\)", "\\(19{,}2\\,\\text{m/s}\\)", "\\(20\\,\\text{m/s}\\)"], "a": 3, "e": "\\[v=\\sqrt{v_x^2+v_y^2}=\\sqrt{12^2+16^2}=20\\,\\text{m/s}\\]"},
    {"id": 25, "t": "tinggi-maks", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=50\\,\\text{m/s}\\) dan sudut \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)), \\(g=10\\,\\text{m/s}^2\\). Tinggi maksimum yang dicapai adalah ...", "o": ["\\(45\\,\\text{m}\\)", "\\(90\\,\\text{m}\\)", "\\(22{,}5\\,\\text{m}\\)", "\\(125\\,\\text{m}\\)"], "a": 0, "e": "\\[h_{maks}=\\frac{(v_0\\sin\\theta)^2}{2g}=\\frac{30^2}{20}=45\\,\\text{m}\\]"},
    {"id": 26, "t": "tinggi-maks", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=25\\,\\text{m/s}\\) dan sudut \\(53^\\circ\\) (\\(\\sin 53^\\circ=0{,}8\\); \\(\\cos 53^\\circ=0{,}6\\)), \\(g=10\\,\\text{m/s}^2\\). Waktu untuk mencapai titik tertinggi adalah ...", "o": ["\\(4\\,\\text{s}\\)", "\\(2\\,\\text{s}\\)", "\\(200\\,\\text{s}\\)", "\\(2{,}5\\,\\text{s}\\)"], "a": 1, "e": "Di titik tertinggi \\(v_y=0\\):\\[t_p=\\frac{v_0\\sin\\theta}{g}=\\frac{20}{10}=2\\,\\text{s}\\]"},
    {"id": 27, "t": "tinggi-maks", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=100\\,\\text{m/s}\\) dan sudut \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)), \\(g=10\\,\\text{m/s}^2\\). Jika ditembakkan dari tebing setinggi \\(5\\,\\text{m}\\), tinggi maksimum dari tanah adalah ...", "o": ["\\(180\\,\\text{m}\\)", "\\(365\\,\\text{m}\\)", "\\(185\\,\\text{m}\\)", "\\(11\\,\\text{m}\\)"], "a": 2, "e": "\\[h_{maks}=h_0+\\frac{(v_0\\sin\\theta)^2}{2g}=5+\\frac{60^2}{20}=185\\,\\text{m}\\]"},
    {"id": 28, "t": "tinggi-maks", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=40\\,\\text{m/s}\\) dan sudut \\(53^\\circ\\) (\\(\\sin 53^\\circ=0{,}8\\); \\(\\cos 53^\\circ=0{,}6\\)), \\(g=10\\,\\text{m/s}^2\\). Tinggi maksimum yang dicapai adalah ...", "o": ["\\(102{,}4\\,\\text{m}\\)", "\\(25{,}6\\,\\text{m}\\)", "\\(80\\,\\text{m}\\)", "\\(51{,}2\\,\\text{m}\\)"], "a": 3, "e": "\\[h_{maks}=\\frac{(v_0\\sin\\theta)^2}{2g}=\\frac{32^2}{20}=51{,}2\\,\\text{m}\\]"},
    {"id": 29, "t": "tinggi-maks", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=20\\,\\text{m/s}\\) dan sudut \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)), \\(g=10\\,\\text{m/s}^2\\). Waktu untuk mencapai titik tertinggi adalah ...", "o": ["\\(1{,}2\\,\\text{s}\\)", "\\(2{,}4\\,\\text{s}\\)", "\\(120\\,\\text{s}\\)", "\\(2\\,\\text{s}\\)"], "a": 0, "e": "Di titik tertinggi \\(v_y=0\\):\\[t_p=\\frac{v_0\\sin\\theta}{g}=\\frac{12}{10}=1{,}2\\,\\text{s}\\]"},
    {"id": 30, "t": "tinggi-maks", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=60\\,\\text{m/s}\\) dan sudut \\(53^\\circ\\) (\\(\\sin 53^\\circ=0{,}8\\); \\(\\cos 53^\\circ=0{,}6\\)), \\(g=10\\,\\text{m/s}^2\\). Jika ditembakkan dari tebing setinggi \\(20\\,\\text{m}\\), tinggi maksimum dari tanah adalah ...", "o": ["\\(115{,}2\\,\\text{m}\\)", "\\(135{,}2\\,\\text{m}\\)", "\\(250{,}4\\,\\text{m}\\)", "\\(24{,}8\\,\\text{m}\\)"], "a": 1, "e": "\\[h_{maks}=h_0+\\frac{(v_0\\sin\\theta)^2}{2g}=20+\\frac{48^2}{20}=135{,}2\\,\\text{m}\\]"},
    {"id": 31, "t": "tinggi-maks", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=10\\,\\text{m/s}\\) dan sudut \\(53^\\circ\\) (\\(\\sin 53^\\circ=0{,}8\\); \\(\\cos 53^\\circ=0{,}6\\)), \\(g=10\\,\\text{m/s}^2\\). Tinggi maksimum yang dicapai adalah ...", "o": ["\\(6{,}4\\,\\text{m}\\)", "\\(1{,}6\\,\\text{m}\\)", "\\(3{,}2\\,\\text{m}\\)", "\\(5\\,\\text{m}\\)"], "a": 2, "e": "\\[h_{maks}=\\frac{(v_0\\sin\\theta)^2}{2g}=\\frac{8^2}{20}=3{,}2\\,\\text{m}\\]"},
    {"id": 32, "t": "tinggi-maks", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=30\\,\\text{m/s}\\) dan sudut \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)), \\(g=10\\,\\text{m/s}^2\\). Waktu untuk mencapai titik tertinggi adalah ...", "o": ["\\(3{,}6\\,\\text{s}\\)", "\\(180\\,\\text{s}\\)", "\\(3\\,\\text{s}\\)", "\\(1{,}8\\,\\text{s}\\)"], "a": 3, "e": "Di titik tertinggi \\(v_y=0\\):\\[t_p=\\frac{v_0\\sin\\theta}{g}=\\frac{18}{10}=1{,}8\\,\\text{s}\\]"},
    {"id": 33, "t": "tinggi-maks", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=80\\,\\text{m/s}\\) dan sudut \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)), \\(g=10\\,\\text{m/s}^2\\). Jika ditembakkan dari tebing setinggi \\(10\\,\\text{m}\\), tinggi maksimum dari tanah adalah ...", "o": ["\\(125{,}2\\,\\text{m}\\)", "\\(115{,}2\\,\\text{m}\\)", "\\(240{,}4\\,\\text{m}\\)", "\\(14{,}8\\,\\text{m}\\)"], "a": 0, "e": "\\[h_{maks}=h_0+\\frac{(v_0\\sin\\theta)^2}{2g}=10+\\frac{48^2}{20}=125{,}2\\,\\text{m}\\]"},
    {"id": 34, "t": "tinggi-maks", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=45\\,\\text{m/s}\\) dan sudut \\(53^\\circ\\) (\\(\\sin 53^\\circ=0{,}8\\); \\(\\cos 53^\\circ=0{,}6\\)), \\(g=10\\,\\text{m/s}^2\\). Tinggi maksimum yang dicapai adalah ...", "o": ["\\(129{,}6\\,\\text{m}\\)", "\\(64{,}8\\,\\text{m}\\)", "\\(32{,}4\\,\\text{m}\\)", "\\(101{,}25\\,\\text{m}\\)"], "a": 1, "e": "\\[h_{maks}=\\frac{(v_0\\sin\\theta)^2}{2g}=\\frac{36^2}{20}=64{,}8\\,\\text{m}\\]"},
    {"id": 35, "t": "tinggi-maks", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=70\\,\\text{m/s}\\) dan sudut \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)), \\(g=10\\,\\text{m/s}^2\\). Waktu untuk mencapai titik tertinggi adalah ...", "o": ["\\(8{,}4\\,\\text{s}\\)", "\\(420\\,\\text{s}\\)", "\\(4{,}2\\,\\text{s}\\)", "\\(7\\,\\text{s}\\)"], "a": 2, "e": "Di titik tertinggi \\(v_y=0\\):\\[t_p=\\frac{v_0\\sin\\theta}{g}=\\frac{42}{10}=4{,}2\\,\\text{s}\\]"},
    {"id": 36, "t": "tinggi-maks", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=35\\,\\text{m/s}\\) dan sudut \\(53^\\circ\\) (\\(\\sin 53^\\circ=0{,}8\\); \\(\\cos 53^\\circ=0{,}6\\)), \\(g=10\\,\\text{m/s}^2\\). Jika ditembakkan dari tebing setinggi \\(15\\,\\text{m}\\), tinggi maksimum dari tanah adalah ...", "o": ["\\(39{,}2\\,\\text{m}\\)", "\\(93{,}4\\,\\text{m}\\)", "\\(17{,}8\\,\\text{m}\\)", "\\(54{,}2\\,\\text{m}\\)"], "a": 3, "e": "\\[h_{maks}=h_0+\\frac{(v_0\\sin\\theta)^2}{2g}=15+\\frac{28^2}{20}=54{,}2\\,\\text{m}\\]"},
    {"id": 37, "t": "tinggi-maks", "q": "Jika kecepatan awal dijadikan 2 kali semula (sudut dan \\(g\\) tetap), tinggi maksimum menjadi ...", "o": ["4 kali semula", "2 kali semula", "8 kali semula", "tetap"], "a": 0, "e": "\\(h_{maks}\\propto v_0^2\\), sehingga \\(h'_{maks}=2^2\\,h_{maks}=4\\,h_{maks}\\)."},
    {"id": 38, "t": "tinggi-maks", "q": "Jika kecepatan awal dijadikan 3 kali semula (sudut dan \\(g\\) tetap), tinggi maksimum menjadi ...", "o": ["3 kali semula", "9 kali semula", "6 kali semula", "27 kali semula"], "a": 1, "e": "\\(h_{maks}\\propto v_0^2\\), maka \\(3^2=9\\) kali."},
    {"id": 39, "t": "tinggi-maks", "q": "Pada \\(v_0\\) yang sama dan ditembakkan dari tanah, sudut elevasi yang menghasilkan tinggi maksimum paling besar adalah ...", "o": ["\\(45^\\circ\\)", "\\(30^\\circ\\)", "\\(90^\\circ\\)", "\\(0^\\circ\\)"], "a": 2, "e": "\\(h_{maks}=\\frac{v_0^2\\sin^2\\theta}{2g}\\) terbesar ketika \\(\\sin\\theta=1\\), yaitu \\(\\theta=90^\\circ\\)."},
    {"id": 40, "t": "tinggi-maks", "q": "Pada \\(v_0\\) dan sudut yang sama, tinggi maksimum proyektil di Bulan (\\(g\\) lebih kecil dari Bumi) dibandingkan di Bumi adalah ...", "o": ["lebih kecil", "sama", "nol", "lebih besar"], "a": 3, "e": "\\(h_{maks}=\\frac{v_0^2\\sin^2\\theta}{2g}\\) berbanding terbalik dengan \\(g\\). \\(g\\) Bulan lebih kecil, jadi \\(h_{maks}\\) lebih besar."},
    {"id": 41, "t": "tinggi-maks", "q": "Jika \\(\\sin\\theta\\) dijadikan 2 kali semula (\\(v_0\\) dan \\(g\\) tetap), tinggi maksimum menjadi ...", "o": ["4 kali semula", "2 kali semula", "tetap", "8 kali semula"], "a": 0, "e": "\\(h_{maks}\\propto\\sin^2\\theta\\), sehingga menjadi \\(2^2=4\\) kali."},
    {"id": 42, "t": "tinggi-maks", "q": "Sebuah bola dilempar vertikal ke atas dengan \\(v_0=20\\,\\text{m/s}\\) (\\(g=10\\,\\text{m/s}^2\\)). Tinggi maksimumnya adalah ...", "o": ["\\(40\\,\\text{m}\\)", "\\(20\\,\\text{m}\\)", "\\(10\\,\\text{m}\\)", "\\(200\\,\\text{m}\\)"], "a": 1, "e": "\\[h_{maks}=\\frac{v_0^2}{2g}=\\frac{400}{20}=20\\,\\text{m}\\]"},
    {"id": 43, "t": "jangkauan", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=50\\,\\text{m/s}\\) dan sudut \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)), \\(g=10\\,\\text{m/s}^2\\). Jangkauan terjauh (jarak mendatar) proyektil adalah ...", "o": ["\\(250\\,\\text{m}\\)", "\\(120\\,\\text{m}\\)", "\\(240\\,\\text{m}\\)", "\\(150\\,\\text{m}\\)"], "a": 2, "e": "\\[R=\\frac{v_0^2\\sin2\\theta}{g}=\\frac{v_0^2(2\\sin\\theta\\cos\\theta)}{g}=\\frac{50^2\\times2\\times0{,}6\\times0{,}8}{10}=240\\,\\text{m}\\]"},
    {"id": 44, "t": "jangkauan", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=20\\,\\text{m/s}\\) dan sudut \\(53^\\circ\\) (\\(\\sin 53^\\circ=0{,}8\\); \\(\\cos 53^\\circ=0{,}6\\)), \\(g=10\\,\\text{m/s}^2\\). Waktu tempuh total proyektil hingga kembali ke tanah adalah ...", "o": ["\\(1{,}6\\,\\text{s}\\)", "\\(6{,}4\\,\\text{s}\\)", "\\(2\\,\\text{s}\\)", "\\(3{,}2\\,\\text{s}\\)"], "a": 3, "e": "\\[T=\\frac{2v_0\\sin\\theta}{g}=\\frac{2\\times20\\times0{,}8}{10}=3{,}2\\,\\text{s}\\]"},
    {"id": 45, "t": "jangkauan", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=100\\,\\text{m/s}\\) dan sudut \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)), \\(g=10\\,\\text{m/s}^2\\). Jika sudut diganti menjadi \\(53^\\circ\\) (sudut komplemen) dengan \\(v_0\\) tetap, jangkauannya adalah ...", "o": ["\\(960\\,\\text{m}\\)", "\\(480\\,\\text{m}\\)", "\\(1920\\,\\text{m}\\)", "\\(0\\,\\text{m}\\)"], "a": 0, "e": "Sudut komplemen memberi jangkauan sama karena \\(\\sin2\\theta=\\sin2(90^\\circ-\\theta)\\). Jadi \\(R=960\\,\\text{m}\\)."},
    {"id": 46, "t": "jangkauan", "q": "Sebuah proyektil memiliki \\(v_x=24\\,\\text{m/s}\\) dan waktu tempuh total \\(T=6{,}4\\,\\text{s}\\). Jangkauannya adalah ...", "o": ["\\(30{,}4\\,\\text{m}\\)", "\\(153{,}6\\,\\text{m}\\)", "\\(76{,}8\\,\\text{m}\\)", "\\(3{,}75\\,\\text{m}\\)"], "a": 1, "e": "\\[R=v_x\\,T=24\\times6{,}4=153{,}6\\,\\text{m}\\]"},
    {"id": 47, "t": "jangkauan", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=30\\,\\text{m/s}\\) dan sudut \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)), \\(g=10\\,\\text{m/s}^2\\). Jangkauan terjauh (jarak mendatar) proyektil adalah ...", "o": ["\\(90\\,\\text{m}\\)", "\\(43{,}2\\,\\text{m}\\)", "\\(86{,}4\\,\\text{m}\\)", "\\(54\\,\\text{m}\\)"], "a": 2, "e": "\\[R=\\frac{v_0^2\\sin2\\theta}{g}=\\frac{v_0^2(2\\sin\\theta\\cos\\theta)}{g}=\\frac{30^2\\times2\\times0{,}6\\times0{,}8}{10}=86{,}4\\,\\text{m}\\]"},
    {"id": 48, "t": "jangkauan", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=60\\,\\text{m/s}\\) dan sudut \\(53^\\circ\\) (\\(\\sin 53^\\circ=0{,}8\\); \\(\\cos 53^\\circ=0{,}6\\)), \\(g=10\\,\\text{m/s}^2\\). Waktu tempuh total proyektil hingga kembali ke tanah adalah ...", "o": ["\\(4{,}8\\,\\text{s}\\)", "\\(19{,}2\\,\\text{s}\\)", "\\(6\\,\\text{s}\\)", "\\(9{,}6\\,\\text{s}\\)"], "a": 3, "e": "\\[T=\\frac{2v_0\\sin\\theta}{g}=\\frac{2\\times60\\times0{,}8}{10}=9{,}6\\,\\text{s}\\]"},
    {"id": 49, "t": "jangkauan", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=10\\,\\text{m/s}\\) dan sudut \\(53^\\circ\\) (\\(\\sin 53^\\circ=0{,}8\\); \\(\\cos 53^\\circ=0{,}6\\)), \\(g=10\\,\\text{m/s}^2\\). Jika sudut diganti menjadi \\(37^\\circ\\) (sudut komplemen) dengan \\(v_0\\) tetap, jangkauannya adalah ...", "o": ["\\(9{,}6\\,\\text{m}\\)", "\\(4{,}8\\,\\text{m}\\)", "\\(19{,}2\\,\\text{m}\\)", "\\(0\\,\\text{m}\\)"], "a": 0, "e": "Sudut komplemen memberi jangkauan sama karena \\(\\sin2\\theta=\\sin2(90^\\circ-\\theta)\\). Jadi \\(R=9{,}6\\,\\text{m}\\)."},
    {"id": 50, "t": "jangkauan", "q": "Sebuah proyektil memiliki \\(v_x=20\\,\\text{m/s}\\) dan waktu tempuh total \\(T=3\\,\\text{s}\\). Jangkauannya adalah ...", "o": ["\\(23\\,\\text{m}\\)", "\\(60\\,\\text{m}\\)", "\\(30\\,\\text{m}\\)", "\\(6{,}67\\,\\text{m}\\)"], "a": 1, "e": "\\[R=v_x\\,T=20\\times3=60\\,\\text{m}\\]"},
    {"id": 51, "t": "jangkauan", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=80\\,\\text{m/s}\\) dan sudut \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)), \\(g=10\\,\\text{m/s}^2\\). Jangkauan terjauh (jarak mendatar) proyektil adalah ...", "o": ["\\(640\\,\\text{m}\\)", "\\(307{,}2\\,\\text{m}\\)", "\\(614{,}4\\,\\text{m}\\)", "\\(384\\,\\text{m}\\)"], "a": 2, "e": "\\[R=\\frac{v_0^2\\sin2\\theta}{g}=\\frac{v_0^2(2\\sin\\theta\\cos\\theta)}{g}=\\frac{80^2\\times2\\times0{,}6\\times0{,}8}{10}=614{,}4\\,\\text{m}\\]"},
    {"id": 52, "t": "jangkauan", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=70\\,\\text{m/s}\\) dan sudut \\(53^\\circ\\) (\\(\\sin 53^\\circ=0{,}8\\); \\(\\cos 53^\\circ=0{,}6\\)), \\(g=10\\,\\text{m/s}^2\\). Waktu tempuh total proyektil hingga kembali ke tanah adalah ...", "o": ["\\(5{,}6\\,\\text{s}\\)", "\\(22{,}4\\,\\text{s}\\)", "\\(7\\,\\text{s}\\)", "\\(11{,}2\\,\\text{s}\\)"], "a": 3, "e": "\\[T=\\frac{2v_0\\sin\\theta}{g}=\\frac{2\\times70\\times0{,}8}{10}=11{,}2\\,\\text{s}\\]"},
    {"id": 53, "t": "jangkauan", "q": "Proyektil ditembakkan dari tanah dengan \\(v_0=20\\,\\text{m/s}\\) dan sudut \\(37^\\circ\\) (\\(\\sin 37^\\circ=0{,}6\\); \\(\\cos 37^\\circ=0{,}8\\)), \\(g=10\\,\\text{m/s}^2\\). Jika sudut diganti menjadi \\(53^\\circ\\) (sudut komplemen) dengan \\(v_0\\) tetap, jangkauannya adalah ...", "o": ["\\(38{,}4\\,\\text{m}\\)", "\\(19{,}2\\,\\text{m}\\)", "\\(76{,}8\\,\\text{m}\\)", "\\(0\\,\\text{m}\\)"], "a": 0, "e": "Sudut komplemen memberi jangkauan sama karena \\(\\sin2\\theta=\\sin2(90^\\circ-\\theta)\\). Jadi \\(R=38{,}4\\,\\text{m}\\)."},
    {"id": 54, "t": "jangkauan", "q": "Sebuah proyektil memiliki \\(v_x=54\\,\\text{m/s}\\) dan waktu tempuh total \\(T=14{,}4\\,\\text{s}\\). Jangkauannya adalah ...", "o": ["\\(68{,}4\\,\\text{m}\\)", "\\(777{,}6\\,\\text{m}\\)", "\\(388{,}8\\,\\text{m}\\)", "\\(3{,}75\\,\\text{m}\\)"], "a": 1, "e": "\\[R=v_x\\,T=54\\times14{,}4=777{,}6\\,\\text{m}\\]"},
    {"id": 55, "t": "jangkauan", "q": "Dari tanah dan tanpa hambatan udara, sudut elevasi yang menghasilkan jangkauan terjauh untuk \\(v_0\\) tertentu adalah ...", "o": ["\\(30^\\circ\\)", "\\(60^\\circ\\)", "\\(45^\\circ\\)", "\\(90^\\circ\\)"], "a": 2, "e": "\\(R=\\frac{v_0^2\\sin2\\theta}{g}\\) maksimum jika \\(\\sin2\\theta=1\\), yaitu \\(\\theta=45^\\circ\\)."},
    {"id": 56, "t": "jangkauan", "q": "Jika kecepatan awal dijadikan 2 kali semula (sudut dan \\(g\\) tetap), jangkauan menjadi ...", "o": ["2 kali semula", "8 kali semula", "tetap", "4 kali semula"], "a": 3, "e": "\\(R\\propto v_0^2\\), maka \\(R'=4R\\)."},
    {"id": 57, "t": "jangkauan", "q": "Sudut elevasi \\(30^\\circ\\) dan \\(60^\\circ\\) dengan \\(v_0\\) sama menghasilkan jangkauan yang ...", "o": ["sama besar", "lebih jauh di \\(30^\\circ\\)", "lebih jauh di \\(60^\\circ\\)", "nol"], "a": 0, "e": "\\(\\sin60^\\circ=\\sin120^\\circ\\), sehingga \\(R\\) sama untuk sudut yang saling berkomplemen."},
    {"id": 58, "t": "jangkauan", "q": "Pada percobaan virtual \\(v_0\\) dan sudut tetap, jangkauan proyektil di Bulan dibandingkan Bumi adalah ...", "o": ["lebih dekat", "lebih jauh", "sama", "nol"], "a": 1, "e": "\\(R\\propto\\frac1g\\). \\(g\\) Bulan lebih kecil sehingga proyektil melayang lebih lama dan lebih jauh."},
    {"id": 59, "t": "horizontal", "q": "Sebuah benda ditembakkan mendatar dengan \\(v_0=20\\,\\text{m/s}\\) dari ketinggian \\(5\\,\\text{m}\\), \\(g=10\\,\\text{m/s}^2\\). Waktu benda sampai di tanah adalah ...", "o": ["\\(2\\,\\text{s}\\)", "\\(0{,}5\\,\\text{s}\\)", "\\(1\\,\\text{s}\\)"], "a": 2, "e": "Arah vertikal (jatuh bebas):\\[h=\\tfrac12gt^2\\Rightarrow t=\\sqrt{\\frac{2h}{g}}=\\sqrt{\\frac{2\\times5}{10}}=1\\,\\text{s}\\]"},
    {"id": 60, "t": "horizontal", "q": "Sebuah benda ditembakkan mendatar dengan \\(v_0=15\\,\\text{m/s}\\) dari ketinggian \\(20\\,\\text{m}\\), \\(g=10\\,\\text{m/s}^2\\). Jarak mendatar yang ditempuh sampai menyentuh tanah adalah ...", "o": ["\\(15\\,\\text{m}\\)", "\\(17\\,\\text{m}\\)", "\\(20\\,\\text{m}\\)", "\\(30\\,\\text{m}\\)"], "a": 3, "e": "\\(t=\\sqrt{2h/g}=2\\,\\text{s}\\), lalu\\[x=v_0t=15\\times2=30\\,\\text{m}\\]"},
    {"id": 61, "t": "horizontal", "q": "Sebuah benda ditembakkan mendatar dengan \\(v_0=10\\,\\text{m/s}\\) dari ketinggian \\(45\\,\\text{m}\\), \\(g=10\\,\\text{m/s}^2\\). Komponen kecepatan vertikal saat menyentuh tanah adalah ...", "o": ["\\(30\\,\\text{m/s}\\)", "\\(10\\,\\text{m/s}\\)", "\\(15\\,\\text{m/s}\\)", "\\(45\\,\\text{m/s}\\)"], "a": 0, "e": "\\(t=3\\,\\text{s}\\), sehingga\\[v_y=gt=10\\times3=30\\,\\text{m/s}\\]"},
    {"id": 62, "t": "horizontal", "q": "Sebuah benda ditembakkan mendatar dengan \\(v_0=30\\,\\text{m/s}\\) dari ketinggian \\(80\\,\\text{m}\\), \\(g=10\\,\\text{m/s}^2\\). Laju benda saat menyentuh tanah adalah ...", "o": ["\\(70\\,\\text{m/s}\\)", "\\(50\\,\\text{m/s}\\)", "\\(10\\,\\text{m/s}\\)", "\\(40\\,\\text{m/s}\\)"], "a": 1, "e": "\\(v_x=30\\,\\text{m/s}\\) dan \\(v_y=gt=40\\,\\text{m/s}\\).\\[v=\\sqrt{v_x^2+v_y^2}=50\\,\\text{m/s}\\]"},
    {"id": 63, "t": "horizontal", "q": "Sebuah benda ditembakkan mendatar dengan \\(v_0=12\\,\\text{m/s}\\) dari ketinggian \\(125\\,\\text{m}\\), \\(g=10\\,\\text{m/s}^2\\). Waktu benda sampai di tanah adalah ...", "o": ["\\(10\\,\\text{s}\\)", "\\(2{,}5\\,\\text{s}\\)", "\\(5\\,\\text{s}\\)", "\\(12{,}5\\,\\text{s}\\)"], "a": 2, "e": "Arah vertikal (jatuh bebas):\\[h=\\tfrac12gt^2\\Rightarrow t=\\sqrt{\\frac{2h}{g}}=\\sqrt{\\frac{2\\times125}{10}}=5\\,\\text{s}\\]"},
    {"id": 64, "t": "horizontal", "q": "Sebuah benda ditembakkan mendatar dengan \\(v_0=8\\,\\text{m/s}\\) dari ketinggian \\(180\\,\\text{m}\\), \\(g=10\\,\\text{m/s}^2\\). Jarak mendatar yang ditempuh sampai menyentuh tanah adalah ...", "o": ["\\(24\\,\\text{m}\\)", "\\(14\\,\\text{m}\\)", "\\(180\\,\\text{m}\\)", "\\(48\\,\\text{m}\\)"], "a": 3, "e": "\\(t=\\sqrt{2h/g}=6\\,\\text{s}\\), lalu\\[x=v_0t=8\\times6=48\\,\\text{m}\\]"},
    {"id": 65, "t": "horizontal", "q": "Sebuah benda ditembakkan mendatar dengan \\(v_0=40\\,\\text{m/s}\\) dari ketinggian \\(45\\,\\text{m}\\), \\(g=10\\,\\text{m/s}^2\\). Komponen kecepatan vertikal saat menyentuh tanah adalah ...", "o": ["\\(30\\,\\text{m/s}\\)", "\\(40\\,\\text{m/s}\\)", "\\(15\\,\\text{m/s}\\)", "\\(45\\,\\text{m/s}\\)"], "a": 0, "e": "\\(t=3\\,\\text{s}\\), sehingga\\[v_y=gt=10\\times3=30\\,\\text{m/s}\\]"},
    {"id": 66, "t": "horizontal", "q": "Sebuah benda ditembakkan mendatar dengan \\(v_0=25\\,\\text{m/s}\\) dari ketinggian \\(80\\,\\text{m}\\), \\(g=10\\,\\text{m/s}^2\\). Laju benda saat menyentuh tanah adalah ...", "o": ["\\(65\\,\\text{m/s}\\)", "\\(47{,}17\\,\\text{m/s}\\)", "\\(15\\,\\text{m/s}\\)", "\\(40\\,\\text{m/s}\\)"], "a": 1, "e": "\\(v_x=25\\,\\text{m/s}\\) dan \\(v_y=gt=40\\,\\text{m/s}\\).\\[v=\\sqrt{v_x^2+v_y^2}=47{,}17\\,\\text{m/s}\\]"},
    {"id": 67, "t": "horizontal", "q": "Sebuah benda ditembakkan mendatar dengan \\(v_0=40\\,\\text{m/s}\\) dari ketinggian \\(20\\,\\text{m}\\), \\(g=10\\,\\text{m/s}^2\\). Waktu benda sampai di tanah adalah ...", "o": ["\\(4\\,\\text{s}\\)", "\\(1\\,\\text{s}\\)", "\\(2\\,\\text{s}\\)"], "a": 2, "e": "Arah vertikal (jatuh bebas):\\[h=\\tfrac12gt^2\\Rightarrow t=\\sqrt{\\frac{2h}{g}}=\\sqrt{\\frac{2\\times20}{10}}=2\\,\\text{s}\\]"},
    {"id": 68, "t": "horizontal", "q": "Sebuah benda ditembakkan mendatar dengan \\(v_0=120\\,\\text{m/s}\\) dari ketinggian \\(125\\,\\text{m}\\), \\(g=10\\,\\text{m/s}^2\\). Jarak mendatar yang ditempuh sampai menyentuh tanah adalah ...", "o": ["\\(300\\,\\text{m}\\)", "\\(125\\,\\text{m}\\)", "\\(600\\,\\text{m}\\)"], "a": 3, "e": "\\(t=\\sqrt{2h/g}=5\\,\\text{s}\\), lalu\\[x=v_0t=120\\times5=600\\,\\text{m}\\]"},
    {"id": 69, "t": "horizontal", "q": "Sebuah benda ditembakkan mendatar dengan \\(v_0=24\\,\\text{m/s}\\) dari ketinggian \\(5\\,\\text{m}\\), \\(g=10\\,\\text{m/s}^2\\). Komponen kecepatan vertikal saat menyentuh tanah adalah ...", "o": ["\\(10\\,\\text{m/s}\\)", "\\(24\\,\\text{m/s}\\)", "\\(5\\,\\text{m/s}\\)"], "a": 0, "e": "\\(t=1\\,\\text{s}\\), sehingga\\[v_y=gt=10\\times1=10\\,\\text{m/s}\\]"},
    {"id": 70, "t": "horizontal", "q": "Sebuah benda ditembakkan mendatar dengan \\(v_0=80\\,\\text{m/s}\\) dari ketinggian \\(180\\,\\text{m}\\), \\(g=10\\,\\text{m/s}^2\\). Laju benda saat menyentuh tanah adalah ...", "o": ["\\(140\\,\\text{m/s}\\)", "\\(100\\,\\text{m/s}\\)", "\\(20\\,\\text{m/s}\\)", "\\(60\\,\\text{m/s}\\)"], "a": 1, "e": "\\(v_x=80\\,\\text{m/s}\\) dan \\(v_y=gt=60\\,\\text{m/s}\\).\\[v=\\sqrt{v_x^2+v_y^2}=100\\,\\text{m/s}\\]"},
    {"id": 71, "t": "konsep", "q": "Gerak parabola merupakan perpaduan antara ...", "o": ["GLBB pada arah horizontal dan GLB pada arah vertikal", "GLB pada kedua arah", "GLB pada arah horizontal dan GLBB pada arah vertikal", "GLBB pada kedua arah"], "a": 2, "e": "Tanpa hambatan udara, tidak ada percepatan horizontal (GLB), sedangkan arah vertikal dipengaruhi gravitasi (GLBB)."},
    {"id": 72, "t": "konsep", "q": "Pada titik tertinggi lintasan parabola, ...", "o": ["kecepatan total nol", "percepatan nol", "kecepatan horizontal nol", "kecepatan vertikal nol dan percepatannya sama dengan \\(g\\) ke bawah"], "a": 3, "e": "Di puncak \\(v_y=0\\), tetapi \\(v_x\\) tetap dan percepatan gravitasi tetap bekerja."},
    {"id": 73, "t": "konsep", "q": "Selama proyektil bergerak (hambatan udara diabaikan), komponen kecepatan horizontalnya ...", "o": ["tetap", "bertambah", "berkurang", "berubah-ubah"], "a": 0, "e": "Tidak ada gaya horizontal, jadi \\(v_x\\) konstan."},
    {"id": 74, "t": "konsep", "q": "Dua benda ditembakkan mendatar dari ketinggian sama dengan kecepatan awal berbeda. Waktu sampai di tanah kedua benda ...", "o": ["lebih lama untuk yang lebih cepat", "sama", "lebih singkat untuk yang lebih cepat", "tidak dapat ditentukan"], "a": 1, "e": "Waktu jatuh hanya bergantung pada \\(h\\) dan \\(g\\): \\(t=\\sqrt{2h/g}\\)."},
    {"id": 75, "t": "konsep", "q": "Lintasan proyektil berbentuk parabola karena ketinggian \\(y\\) merupakan ... terhadap jarak \\(x\\).", "o": ["fungsi linear", "fungsi eksponen", "fungsi kuadrat", "konstanta"], "a": 2, "e": "Dengan \\(t=x/v_x\\) disubstitusi ke \\(y\\), diperoleh \\(y\\) berbentuk persamaan kuadrat dalam \\(x\\)."},
    {"id": 76, "t": "konsep", "q": "Pada percobaan virtual, jika yang diubah hanya sudut elevasi, variabel kontrolnya adalah ...", "o": ["jangkauan dan tinggi maksimum", "sudut elevasi", "waktu tempuh", "kecepatan awal, ketinggian awal, dan gravitasi"], "a": 3, "e": "Variabel kontrol dijaga tetap; jangkauan, tinggi maksimum, dan waktu adalah variabel terikat."},
    {"id": 77, "t": "konsep", "q": "Di titik mana kecepatan proyektil paling kecil?", "o": ["titik tertinggi", "saat ditembakkan", "saat mendarat", "sama di semua titik"], "a": 0, "e": "Di puncak \\(v_y=0\\) sehingga \\(v=v_x\\), nilai terkecil (untuk sudut \\(\\neq90^\\circ\\))."},
    {"id": 78, "t": "konsep", "q": "Pengaruh hambatan udara pada gerak parabola nyata adalah ...", "o": ["jangkauan menjadi lebih jauh", "jangkauan menjadi lebih pendek", "tidak ada pengaruh", "lintasan menjadi lurus"], "a": 1, "e": "Hambatan udara memperlambat proyektil sehingga jangkauan dan tinggi maksimum berkurang."},
    {"id": 79, "t": "konsep", "q": "Pada \\(v_0\\) dan sudut yang sama, waktu tempuh proyektil di Mars (\\(g\\) lebih kecil dari Bumi) dibandingkan di Bumi adalah ...", "o": ["lebih singkat", "sama", "lebih lama", "nol"], "a": 2, "e": "\\(T=\\frac{2v_0\\sin\\theta}{g}\\) berbanding terbalik dengan \\(g\\)."},
    {"id": 80, "t": "konsep", "q": "Pada gerak parabola, besar kecepatan sesaat dihitung dengan ...", "o": ["\\(v=v_x+v_y\\)", "\\(v=v_x-v_y\\)", "\\(v=v_xv_y\\)", "\\(v=\\sqrt{v_x^2+v_y^2}\\)"], "a": 3, "e": "Kecepatan adalah resultan vektor komponen horizontal dan vertikal yang saling tegak lurus."}
];

const EV_PLAN = {
    "komponen": 2,
    "posisi-waktu": 2,
    "tinggi-maks": 2,
    "jangkauan": 2,
    "horizontal": 1,
    "konsep": 1
};

const EV_USED_PREFIX = "virtualLabParabolaSoalTerpakai:";

function evUserKey() {
    let name = "";

    try {
        const u = window.VLAuth && window.VLAuth.getUser();
        name = u && u.name ? String(u.name).trim().toLowerCase() : "";
    } catch (e) {
        name = "";
    }

    return EV_USED_PREFIX + (name || "tamu");
}

function evShuffle(arr) {
    const a = arr.slice();

    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }

    return a;
}

function evReadUsed(key) {
    try {
        const raw = JSON.parse(localStorage.getItem(key) || "[]");
        const valid = new Set(EV_BANK.map(q => q.id));

        return new Set(
            (Array.isArray(raw) ? raw : []).filter(id => valid.has(id))
        );
    } catch (e) {
        return new Set();
    }
}

function evSaveUsed(key, used) {
    try {
        localStorage.setItem(key, JSON.stringify([...used]));
    } catch (e) {
        console.error("Gagal menyimpan riwayat soal:", e);
    }
}

// Memilih 10 soal untuk satu sesi.
// - Soal yang belum pernah muncul untuk siswa tersebut didahulukan.
// - Jika soal baru pada suatu topik tidak cukup, sisa soal baru dipakai,
//   dilengkapi soal lama, lalu siklus topik itu dimulai dari awal.
function evPickQuestions(key) {
    const used = evReadUsed(key);
    const picked = [];

    Object.keys(EV_PLAN).forEach(topic => {
        const need = EV_PLAN[topic];
        const pool = EV_BANK.filter(q => q.t === topic);
        const fresh = pool.filter(q => !used.has(q.id));

        let chosen;

        if (fresh.length >= need) {
            chosen = evShuffle(fresh).slice(0, need);
        } else {
            const old = evShuffle(pool.filter(q => used.has(q.id)));
            chosen = fresh.concat(old.slice(0, need - fresh.length));
            pool.forEach(q => used.delete(q.id));
        }

        chosen.forEach(q => used.add(q.id));
        picked.push(...chosen);
    });

    evSaveUsed(key, used);

    // Salin objek agar data bank tidak ikut berubah saat kuis berjalan.
    return evShuffle(picked).map(q => Object.assign({}, q));
}

document.addEventListener("DOMContentLoaded", () => {

    const RESULT_KEY = "virtualLabParabolaEvaluasi";

    const $ = id => document.getElementById(id);

    const startPanel = $("startPanel");
    const quizPanel = $("quizPanel");
    const resultPanel = $("resultPanel");

    let QUESTIONS = [];
    let order = [];
    let idx = 0;
    let score = 0;
    let answers = [];
    let locked = false;

    // Render ulang persamaan MathJax pada elemen yang baru diperbarui.
    function renderMath(elements) {
        if (!window.MathJax) return;

        const targets = elements.filter(Boolean);

        const typeset = () => {
            if (window.MathJax.typesetClear) {
                window.MathJax.typesetClear(targets);
            }

            return window.MathJax.typesetPromise
                ? window.MathJax.typesetPromise(targets)
                : Promise.resolve();
        };

        if (window.MathJax.startup && window.MathJax.startup.promise) {
            window.MathJax.startup.promise
                .then(typeset)
                .catch(error => console.error("MathJax error:", error));
        } else {
            typeset().catch(error => console.error("MathJax error:", error));
        }
    }

    function shuffle(arr) {
        const a = arr.slice();

        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }

        return a;
    }

    function readHistory() {
        try {
            const h = JSON.parse(localStorage.getItem(RESULT_KEY) || "[]");
            return Array.isArray(h) ? h : [];
        } catch (e) {
            return [];
        }
    }

    function saveResult(value) {
        const h = readHistory();
        const user = window.VLAuth && VLAuth.getUser();

        h.push({
            score: value,
            date: new Date().toISOString(),
            name: user ? user.name : ""
        });

        try {
            localStorage.setItem(RESULT_KEY, JSON.stringify(h.slice(-20)));
        } catch (e) {
            console.error("Gagal menyimpan riwayat evaluasi:", e);
        }
    }

    function renderHistory() {
        const box = $("history");
        const h = readHistory().slice().reverse().slice(0, 5);

        if (!h.length) {
            box.innerHTML = "";
            return;
        }

        const rows = h.map(r => {
            const d = new Date(r.date).toLocaleString("id-ID", {
                dateStyle: "medium",
                timeStyle: "short"
            });

            return `<tr><td>${d}</td><td><strong>${r.score}</strong></td></tr>`;
        }).join("");

        box.innerHTML = `
            <h3 style="font-size:14px;margin-bottom:8px">Riwayat Nilai Terakhir</h3>
            <div class="table-wrapper">
                <table class="mat-table">
                    <tr><th>Waktu</th><th>Nilai</th></tr>
                    ${rows}
                </table>
            </div>
        `;
    }

    // Info kemajuan bank soal pada halaman awal.
    function renderBankInfo() {
        const box = $("bankInfo");
        if (!box) return;

        const total = EV_BANK.length;
        const seen = evReadUsed(evUserKey()).size;

        box.textContent = seen
            ? `Soal yang sudah pernah muncul untukmu: ${seen} dari ${total}.`
            : "";
    }

    function start() {
        // Ambil 10 soal baru dari bank soal.
        QUESTIONS = evPickQuestions(evUserKey());
        order = QUESTIONS.map((_, i) => i);

        renderBankInfo();

        idx = 0;
        score = 0;
        answers = [];

        startPanel.hidden = true;
        resultPanel.hidden = true;
        quizPanel.hidden = false;

        showQuestion();
    }

    function showQuestion() {
        locked = false;

        const item = QUESTIONS[order[idx]];

        // Acak pilihan jawaban tanpa mengubah kunci jawaban.
        const opts = shuffle(
            item.o.map((text, i) => ({
                text,
                correct: i === item.a
            }))
        );

        item._shown = opts;

        $("qCount").textContent = `Soal ${idx + 1} dari ${QUESTIONS.length}`;
        $("qScore").textContent = `Benar: ${score}`;
        $("qBar").style.width = (idx / QUESTIONS.length * 100) + "%";

        $("qText").textContent = item.q;

        const feedback = $("qFeedback");
        feedback.hidden = true;
        feedback.innerHTML = "";

        $("nextBtn").hidden = true;

        const box = $("qOptions");
        box.innerHTML = "";

        opts.forEach((opt, i) => {
            const b = document.createElement("button");

            b.type = "button";
            b.className = "quiz-option";
            b.textContent = String.fromCharCode(65 + i) + ". " + opt.text;

            b.addEventListener("click", () => choose(i, b));

            box.appendChild(b);
        });

        renderMath([
            $("qText"),
            $("qOptions")
        ]);
    }

    function choose(i, btn) {
        if (locked) return;

        locked = true;

        const item = QUESTIONS[order[idx]];
        const opts = item._shown;
        const ok = opts[i].correct;

        if (ok) score++;

        answers.push({
            q: item.q,
            chosen: opts[i].text,
            correct: opts.find(o => o.correct).text,
            ok,
            e: item.e
        });

        [...$("qOptions").children].forEach((b, k) => {
            b.disabled = true;

            if (opts[k].correct) {
                b.classList.add("correct");
            }
        });

        if (!ok) {
            btn.classList.add("wrong");
        }

        const fb = $("qFeedback");

        fb.innerHTML =
            (ok
                ? "<strong style='color:#558137'>Benar!</strong> "
                : "<strong style='color:#c4304f'>Belum tepat.</strong> "
            ) + item.e;

        fb.hidden = false;

        $("qScore").textContent = `Benar: ${score}`;

        const nb = $("nextBtn");

        nb.textContent = idx === QUESTIONS.length - 1
            ? "Lihat Hasil"
            : "Lanjut →";

        nb.hidden = false;

        renderMath([fb]);
    }

    function finish() {
        const value = Math.round(score / QUESTIONS.length * 100);

        saveResult(value);

        quizPanel.hidden = true;
        resultPanel.hidden = false;

        $("rScore").textContent = value;

        let msg;

        if (value >= 80) {
            msg = "Sangat baik! Kamu menguasai konsep gerak parabola dengan baik.";
        } else if (value >= 60) {
            msg = "Cukup baik. Pelajari kembali bagian yang masih keliru lalu coba lagi.";
        } else {
            msg = "Ayo pelajari materi sekali lagi, lalu ulangi evaluasi.";
        }

        $("rText").textContent =
            `Kamu menjawab benar ${score} dari ${QUESTIONS.length} soal. ` + msg;

        const review = $("review");

        review.innerHTML = "<h3 style='font-size:15px;margin-bottom:6px'>Pembahasan</h3>";

        answers.forEach((a, n) => {
            const div = document.createElement("div");
            div.className = "review-item";

            const head = document.createElement("div");

            const mark = document.createElement("span");
            mark.className = a.ok ? "ok" : "no";
            mark.textContent = a.ok ? "✓ " : "✗ ";

            head.appendChild(mark);
            head.appendChild(
                document.createTextNode(`${n + 1}. ${a.q}`)
            );

            const det = document.createElement("div");
            det.style.color = "#63705b";

            // innerHTML digunakan agar persamaan LaTeX dan baris rumus
            // pada pembahasan dapat dirender oleh MathJax.
            det.innerHTML = a.ok
                ? `Jawabanmu: ${a.chosen}.<br>${a.e}`
                : `Jawabanmu: ${a.chosen}<br>Jawaban benar: ${a.correct}<br>${a.e}`;

            div.append(head, det);
            review.appendChild(div);
        });

        renderMath([
            $("rText"),
            review
        ]);
    }

    $("startBtn").addEventListener("click", start);
    $("retryBtn").addEventListener("click", start);

    $("nextBtn").addEventListener("click", () => {
        idx++;

        if (idx >= QUESTIONS.length) {
            finish();
        } else {
            showQuestion();
        }
    });

    renderHistory();
    renderBankInfo();
});
