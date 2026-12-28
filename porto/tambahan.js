// Proyek dari CV + section Sertifikat. Pasang tepat sebelum </body>.
(() => {
  const TAMPILKAN_CONTOH = false; // true = 6 proyek lama ikut tampil

  // Gambar khusus per proyek. Proyek lain tetap pakai ../images/nama-proyek-1.png dst.
  const GAMBAR = {
    "IT Service Desk & Asset Management": ["", "2", "3", "4"].map((n) =>
      encodeURI(`../images/IT Service Desk & Asset Management/it-service-assets${n}.png`)),
  };

  // [nama, jenis, kategori, warna, ikon, deskripsi, teknologi, fitur, tahun]
  const P = [
    ["IT Service Desk & Asset Management", "IT Service Desk dan Manajemen Aset", "Web", "#5b2ee0", "🛠️",
      "Sistem web terpusat untuk mengelola tiket dukungan IT, inventaris perangkat keras, dan riwayat pemeliharaan aset perusahaan.",
      "NestJS,PostgreSQL,React,Docker,REST API",
      ["Manajemen tiket dukungan IT", "Inventaris aset perangkat keras", "Pencatatan riwayat pemeliharaan", "Hak akses berbasis peran (RBAC)", "Dashboard permintaan dukungan", "Monitoring kondisi aset dan pemeliharaan"], 2026],
    ["SPI Internal Oversight System", "Sistem pengawasan internal", "Web & Mobile", "#b8252d", "🛡️",
    "Aplikasi web dan mobile untuk pengelolaan dokumen pengawasan, pencatatan kecelakaan kerja, survei, serta pengaduan masyarakat dan monitoring tindak lanjut kasus.",
    "Laravel,MySQL,Flutter,REST API",
    [
      "Manajemen dokumen pengawasan",
      "Pencatatan kecelakaan kerja",
      "Pengelolaan data survei",
      "Role-Based Access Control (RBAC)",
      "Ekspor data",
      "Pengaduan masyarakat",
      "Monitoring tindak lanjut kasus",
      "Notifikasi real-time"
    ], 2025],

  ["Inventory & Distribution Management System", "Inventaris dan distribusi produk", "Web Backend", "#c94f16", "📦",
    "Sistem backend untuk mengelola inventaris, operasional gudang, dan distribusi produk dengan dukungan pembaruan stok secara real-time.",
    "Golang,PostgreSQL,Redis,Docker,Apache Kafka",
    [
      "Manajemen inventaris barang",
      "Operasional gudang",
      "Manajemen distribusi produk",
      "RESTful API",
      "Pelacakan stok barang",
      "Role-Based Access Control (RBAC)",
      "Pembaruan stok real-time menggunakan Kafka",
      "Optimasi akses data menggunakan Redis"
    ], 2024],

  ["Financial Transaction & Reconciliation System", "Transaksi keuangan dan rekonsiliasi", "Web Backend", "#0f766e", "💳",
    "Sistem backend untuk mengelola akun, transaksi keuangan, transfer dana, dan pencatatan keuangan dengan proses rekonsiliasi otomatis.",
    "Java,Spring Boot,PostgreSQL,Redis",
    [
      "Manajemen akun",
      "Autentikasi yang aman",
      "Transfer dana",
      "Riwayat transaksi",
      "Database transaction management",
      "Rekonsiliasi transaksi otomatis"
    ], 2024],

  ["AI-Powered Document Management", "Manajemen dokumen berbasis AI", "Web", "#1d4ed8", "🤖",
    "Sistem manajemen dokumen berbasis AI untuk mempermudah pencarian dan pengambilan informasi melalui pemrosesan dokumen, semantic search, dan teknologi RAG.",
    "Python,FastAPI,PostgreSQL,RAG",
    [
      "Manajemen dokumen digital",
      "Pemrosesan dokumen",
      "Semantic search",
      "Pencarian informasi berbasis AI",
      "AI-assisted question answering",
      "RESTful API yang aman"
    ], 2024],

  ["Real-Time Operational Monitoring Platform", "Monitoring aktivitas operasional", "Web", "#8a6200", "📡",
    "Platform monitoring untuk memantau aktivitas operasional dan kejadian sistem secara real-time dengan pemrosesan event dan pelacakan data historis.",
    "Golang,Redis,PostgreSQL,Apache Kafka,WebSocket",
    [
      "Monitoring aktivitas operasional",
      "Pemantauan event sistem",
      "Event-driven processing",
      "Dashboard real-time",
      "Notifikasi otomatis",
      "Pelacakan data historis",
      "Komunikasi real-time menggunakan WebSocket"
    ], 2023],

  ["E-Commerce with SVR Stock Forecasting", "E-commerce dan prediksi persediaan", "Web", "#9d2a7a", "📈",
    "Aplikasi e-commerce yang mengintegrasikan metode Support Vector Regression (SVR) untuk melakukan prediksi persediaan stok barang.",
    "Laravel,Machine Learning,SVR",
    [
      "Aplikasi e-commerce",
      "Pengelolaan produk",
      "Prediksi persediaan stok",
      "Implementasi Support Vector Regression (SVR)"
    ], 2025],

  ["Warehouse & Distribution Management", "Manajemen gudang dan distribusi", "Web Backend", "#3f6212", "🚚",
    "Sistem backend untuk mengelola operasional gudang dan distribusi barang dengan dukungan pipeline Continuous Integration dan Continuous Deployment.",
    "NestJS,PostgreSQL,Redis,Docker,CI/CD",
    [
      "Manajemen operasional gudang",
      "Manajemen distribusi barang",
      "Backend REST API",
      "Database PostgreSQL",
      "Caching menggunakan Redis",
      "Containerization menggunakan Docker",
      "Otomatisasi pipeline CI/CD"
    ], 2023],

  ["Koi Farm Water Quality Monitoring", "Monitoring kualitas air kolam koi", "Web & Mobile", "#0369a1", "🐟",
    "Sistem monitoring kualitas air kolam ikan koi menggunakan sensor IoT dan AI yang dapat diakses melalui aplikasi website dan mobile.",
    "IoT Sensors,AI,Website,Mobile",
    [
      "Integrasi sensor IoT",
      "Monitoring kualitas air kolam",
      "Pemantauan kondisi air",
      "Analisis berbasis AI",
      "Aplikasi monitoring website",
      "Aplikasi monitoring mobile"
    ], 2023]
];
  

  const lama = [...semua];
  if (!TAMPILKAN_CONTOH) lama.forEach((c) => c.remove());

  // Tempat kosong untuk proyek yang belum punya gambar (tanpa tulisan)
  const KOSONG = `<svg class="shot" viewBox="0 0 600 380" aria-hidden="true"></svg>`;

  const chips = (a) => a.map((t) => `<span>${t}</span>`).join("");
  const baru = P.map(([nama, jenis, kat, warna, ikon, desk, tek, fitur, th]) => {
    const file = nama.toLowerCase().replace(/\s+/g, "-");
    const tech = tek.split(",");
    info[nama] = { hl: [[fitur.length, "fitur utama"], [tech.length, "teknologi"], [th, "tahun"]], f: fitur };
    const el = document.createElement("article");
    el.className = "pc";
    el.style.setProperty("--c", warna);
    el.dataset.kat = kat;
    el.innerHTML = `<button class="front" aria-expanded="false"><span class="pic">
      ${KOSONG}<img class="cover" src="${GAMBAR[nama]?.[0] ?? `../images/${file}-1.png`}" alt="" onerror="this.remove()">
      </span><strong>${nama}</strong><small>${jenis}</small></button>
      <div class="detail"><h3>${nama}</h3><p>${desk}</p>
      <div class="chips">${chips(tech)}</div><button class="btn y more">Lihat detail</button></div>`;

    el.querySelector(".more").onclick = () => {
      pop.style.setProperty("--c", warna);
      q("#ptitle").textContent = nama;
      q(".phead p").textContent = jenis;
      q(".pdesc").textContent = desk;
      buildGallery(nama, el.querySelector(".shot"));
      q(".ptech").innerHTML = `<div class="chips">${chips(tech)}</div>`;
      q(".hl").innerHTML = info[nama].hl.map(([a, b]) => `<div><b>${a}</b>${b}</div>`).join("");
      q(".feat").innerHTML = chips(fitur).replaceAll("span>", "li>");
      pop.showModal();
      pop.scrollTop = 0;
    };
    el.addEventListener("click", (e) => {
      if (e.target.closest(".more") || matchMedia("(hover: hover)").matches) return;
      const buka = !el.classList.contains("open");
      works.querySelectorAll(".pc").forEach((c) => c.classList.toggle("open", c === el && buka));
      if (!buka) document.activeElement.blur();
    });
    return el;
  });

  semua.splice(0, semua.length, ...baru, ...(TAMPILKAN_CONTOH ? lama : []));
  works.append(...semua);
  semua.forEach((c, i) => (c.hidden = i >= 6));
  document.querySelector(".lihat b").textContent = semua.length;

  // ===== Sertifikat & penghargaan =====
  // Tambah sertifikat: salin satu baris. Foto: ../images/sertifikat-1.png, -2.png, dst.
  const S = [
    ["Juara 1", "Lomba Poster Website Osku", "2023", "🥇", "#ffd34e"],
    ["Juara 2", "Lomba Aplikasi: sistem pemesanan dan penjualan Mie Ngangeni", "2022", "🥈", "#c7d2fe"],
  ];

  document.head.insertAdjacentHTML("beforeend", `<style>
    .sg{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:1.5rem;max-width:1080px;margin:auto}
    #certificates h2{text-align:center}
    .sr{display:grid;grid-template-columns:110px 1fr;gap:1.8rem;align-items:center;padding:2rem;border-radius:28px;cursor:pointer;
      font:inherit;color:#fff;text-align:left;background:linear-gradient(135deg,color-mix(in srgb,var(--m) 22%,#201a4a),#201a4a 65%);
      border:1px solid color-mix(in srgb,var(--m) 45%,transparent);transition:transform .25s,border-color .25s}
    .sr:hover{transform:translateY(-6px);border-color:var(--m)}
    .md{position:relative;height:150px}
    .md::before,.md::after{content:"";position:absolute;top:70px;left:28px;width:28px;height:80px;background:#7c4dff;
      clip-path:polygon(0 0,100% 0,100% 100%,50% 78%,0 100%);transform:rotate(14deg)}
    .md::after{left:54px;background:#5b2ee0;transform:rotate(-14deg)}
    .md b{position:absolute;z-index:1;top:0;display:grid;place-items:center;width:110px;height:110px;border-radius:50%;
      background:var(--m);color:#18123d;border:6px solid #201a4a;outline:3px solid var(--m);font:800 3.4rem "Bricolage Grotesque",sans-serif}
    .sr strong{display:block;font:800 1.9rem/1.1 "Bricolage Grotesque",sans-serif;color:var(--m)}
    .sr p{margin:.5rem 0 .8rem}
    .sr small{display:block}
    .sr img{grid-column:1/-1;width:100%;max-height:220px;object-fit:contain;border-radius:14px}
    #zoom{margin:auto;padding:0;border:0;background:none;color:#fff;width:min(640px,94vw)}
    #zoom::backdrop{background:rgba(8,5,28,.85);backdrop-filter:blur(8px)}
    #zoom .sr{width:100%;cursor:zoom-out;transform:none}
    #zoom .sr img{max-height:55vh}
    @media (max-width:600px){.sr{grid-template-columns:1fr;justify-items:center;text-align:center}.md{width:110px}}
  </style>`);

  const sec = document.createElement("section");
  sec.id = "certificates";
  sec.innerHTML = `<h2>Sertifikat dan penghargaan</h2><div class="sg">${S.map(
    ([juara, judul, th, , m], i) => `<button class="sr" style="--m:${m}">
      <span class="md"><b>${juara.replace("Juara ", "")}</b></span>
      <span><strong>${juara}</strong><p>${judul}</p><small>${th}</small></span>
      <img src="../images/sertifikat-${i + 1}.png" alt="Sertifikat ${judul}" onerror="this.remove()"></button>`,
  ).join("")}</div>`;
  document.getElementById("contact").before(sec);

  document.body.insertAdjacentHTML("beforeend", `<dialog id="zoom" aria-label="Sertifikat"></dialog>`);
  const zoom = document.getElementById("zoom");
  zoom.onclick = () => zoom.close();
  sec.querySelectorAll(".sr").forEach((b) => {
    b.onclick = () => {
      zoom.replaceChildren(b.cloneNode(true));
      zoom.showModal();
    };
  });

  const a = document.createElement("a");
  a.href = "#certificates";
  a.textContent = "Sertifikat";
  a.onclick = () => toggle(false);
  document.querySelector(".menu .cta").before(a);
  spy.observe(sec);
  new IntersectionObserver(([s]) => a.classList.toggle("active", s.isIntersecting), {
    rootMargin: "-45% 0px -50% 0px",
  }).observe(sec);

  // ===== Gambar proyek tanpa garis tepi dan tanpa keterangan =====
  document.head.insertAdjacentHTML("beforeend", `<style>
    .pic, .pic *{border:0 !important;outline:0 !important;box-shadow:none !important}
    .slide > .shot,.slide > em{display:none !important}
  </style>`);

  const galeriLama = buildGallery;
  buildGallery = (nama, gbr) => {
    galeriLama(nama, gbr);
    const khusus = GAMBAR[nama];
    if (!khusus) return;
    const kecil = pop.querySelectorAll(".thumbs img");
    slides.forEach((s, i) => {
      s.querySelector("img").src = khusus[i];
      kecil[i].src = khusus[i];
    });
  };

  // ===== Petunjuk ukuran sertifikat (hanya saat diperbesar dan gambar belum ada) =====
  document.head.insertAdjacentHTML("beforeend", `<style>
    .uk{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.3rem;padding:1rem;text-align:center;
      border:2px dashed #ffd34e;border-radius:16px;background:#201a4a;color:#fff;font-size:.85rem;overflow-wrap:anywhere}
    .uk b{font:800 clamp(1.4rem,4vw,2.2rem) "Bricolage Grotesque",sans-serif;color:#ffd34e}
    .sr > .uk{display:none}
    #zoom .sr > .uk{display:flex;grid-column:1/-1;width:100%;aspect-ratio:1754/1240}
    #zoom .sr:has(img) > .uk{display:none}
  </style>`);
  sec.querySelectorAll(".sr").forEach((b, i) =>
    b.insertAdjacentHTML("beforeend",
      `<div class="uk"><b>1754 × 1240 px</b><span>Taruh gambar di:</span><span>../images/sertifikat-${i + 1}.png</span></div>`),
  );

  // ===== IPK (tepat setelah tampilan awal) =====
  document.head.insertAdjacentHTML("beforeend", `<style>
    #ipk{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:3rem 8vw;padding:0 5vw 5rem;overflow:hidden;
      scroll-margin-top:60px;color:#18123d;background:radial-gradient(rgba(74,34,201,.16) 1.5px,transparent 2px) 0 0/22px 22px,#f4f1ff}
    .nilai{padding-top:4rem;max-width:520px}
    #ipk h2{margin:0;font-size:clamp(1.8rem,3.5vw,2.8rem)}
    .nilai b{display:block;margin:1rem 0;font:800 clamp(7rem,18vw,13rem)/.9 "Bricolage Grotesque",sans-serif;letter-spacing:-.06em;
      font-variant-numeric:tabular-nums;color:#4a22c9;text-shadow:5px 5px 0 #ffd34e,10px 10px 0 #ff9f6b}
    .gantung{display:flex;flex-direction:column;align-items:center;transform-origin:50% 0;animation:ayun 3.5s ease-in-out infinite alternate}
    .gantung:hover,.gantung:focus-within{animation-play-state:paused}
    @keyframes ayun{from{rotate:-4deg}to{rotate:4deg}}
    .tali{width:28px;height:110px;background:repeating-linear-gradient(45deg,#4a22c9 0 8px,#6a42e8 8px 16px)}
    .jepit{width:54px;height:24px;border-radius:6px;background:#18123d;margin-bottom:-10px;position:relative;z-index:1}
    .ktm{width:290px;height:400px;padding:0;border:0;background:none;cursor:pointer;font:inherit;perspective:1200px}
    .ktm>span{display:block;position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .7s}
    .ktm[aria-pressed=true]>span{transform:rotateY(180deg)}
    .sisi{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.6rem;padding:1.5rem;
      border-radius:26px;backface-visibility:hidden;box-shadow:0 24px 50px rgba(74,34,201,.28)}
    .dpn{background:#fff;color:#18123d}
    .blk{background:#ffd34e url(../images/fotoku.jpg) center/cover no-repeat;transform:rotateY(180deg)}
    .foto{width:150px;height:180px;border-radius:999px 999px 18px 18px;background:#4a22c9 url(../images/fotojas.png) top/cover;border:6px solid #ffd34e}
    .sisi strong{font:800 1.4rem/1.2 "Bricolage Grotesque",sans-serif}
    .blk strong{font-size:4rem}
    @media (prefers-reduced-motion:reduce){.gantung{animation:none}.ktm>span{transition:none}}
  </style>`);
  const ipk = document.createElement("section");
  ipk.id = "ipk";
  ipk.innerHTML = `<div class="nilai"><h2>Indeks Prestasi Kumulatif</h2><b>3,81</b>
      <p>Dari skala 4,00. D4 Teknik Informatika, Politeknik Negeri Jember, September 2022 sampai Juli 2026.</p>
      <p>Ketuk kartunya untuk membalik.</p></div>
    <div class="gantung"><div class="tali"></div><div class="jepit"></div>
      <button class="ktm" aria-pressed="false" aria-label="Balik kartu"><span>
        <span class="sisi dpn"><span class="foto"></span><strong>Muhammad Guntur Wijaya</strong><span>D4 Teknik Informatika <br> Politeknik Negeri Jember</span></span>
        <span class="sisi blk" role="img" aria-label="Foto Muhammad Guntur Wijaya"></span>
      </span></button></div>`;
  const ktm = ipk.querySelector(".ktm");
  ktm.onclick = () => ktm.setAttribute("aria-pressed", ktm.getAttribute("aria-pressed") !== "true");
  document.getElementById("projects").before(ipk);
  const diam = matchMedia("(prefers-reduced-motion: reduce)").matches;
  new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return;
    o.disconnect();
    if (diam) return;
    const angka = ipk.querySelector(".nilai b");
    let mulai;
    requestAnimationFrame(function naik(t) {
      mulai ??= t;
      const p = Math.min((t - mulai) / 1400, 1);
      angka.textContent = (3.81 * (1 - (1 - p) ** 3)).toFixed(2).replace(".", ",");
      if (p < 1) requestAnimationFrame(naik);
    });
  }, { threshold: 0.4 }).observe(ipk);

  // ===== Warna selang-seling: ungu dan terang, seperti dua section teratas =====
  document.head.insertAdjacentHTML("beforeend", `<style>
    #projects,#skills,#certificates,footer{background:#4a22c9}
    #about,#experience,#contact{color:#18123d;background:radial-gradient(rgba(74,34,201,.16) 1.5px,transparent 2px) 0 0/22px 22px,#f4f1ff}
    footer{color:#fff}
    #projects .pc{border:1px solid rgba(255,255,255,.3)}
    #about .lead,#experience time{color:#4a22c9}
    #about .chips span,#experience .chips span{border-color:rgba(74,34,201,.35)}
    #about .tiles div{color:#fff}
    #experience .xp li>div{background:#fff;box-shadow:0 14px 34px rgba(74,34,201,.14)}
    #experience .at{color:#5d5784}
    #experience .xp li::before{background:rgba(74,34,201,.25)}
    #experience .xp li::after{box-shadow:0 0 0 6px #f4f1ff}
    #certificates .sr{color:#18123d;background:#fff;border:3px solid var(--m)}
    #certificates .sr strong{color:#4a22c9}
    #certificates .sr small{color:#5d5784}
    #certificates .md b{border-color:#fff}
  </style>`);

  // ===== Stack Teknologi: baris kategori + ikon =====
  document.head.insertAdjacentHTML("beforeend", `<style>
    #skills .st{display:none}
    .tk{max-width:1180px;margin:2rem auto 0;display:grid;gap:1rem}
    .br{display:grid;grid-template-columns:220px minmax(0,1fr);gap:1.4rem;align-items:center;padding:.6rem;border-radius:24px;
      background:color-mix(in srgb,var(--c) 10%,#fff)}
    .kt{align-self:stretch;display:flex;align-items:center;gap:.7rem;padding:1rem 1.4rem 1rem 1rem;color:#fff;border-radius:18px;
      background:linear-gradient(135deg,var(--c),var(--c2));clip-path:polygon(0 0,calc(100% - 18px) 0,100% 50%,calc(100% - 18px) 100%,0 100%)}
    .kt i{font-style:normal;font-size:2rem}
    .kt h3{margin:0;font-size:1.05rem;line-height:1.2;color:#fff}
    .kt small{display:block;margin-top:.3rem;font-size:.75rem}
    .br ul{display:flex;margin:0;padding:0;list-style:none}
    .br li{position:relative;flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:.5rem;transition:translate .2s}
    .br li:hover{translate:0 -5px}
    .br li:not(:last-child)::after{content:"";position:absolute;top:27px;left:50%;width:100%;height:2px;background:var(--c)}
    .ik{position:relative;z-index:1;display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:#fff;
      border:2px solid color-mix(in srgb,var(--c) 35%,#fff);box-shadow:0 6px 14px rgba(24,18,61,.12);font-size:1.5rem;color:#18123d}
    .ik img{width:32px;height:32px;object-fit:contain}
    .nm{padding:.3rem .45rem;border-radius:8px;background:color-mix(in srgb,var(--c) 16%,#fff);color:#18123d;
      font-size:.72rem;font-weight:700;line-height:1.2;text-align:center;max-width:95%}
    @media (max-width:1000px){
      .br{grid-template-columns:1fr;gap:1rem}
      .kt{clip-path:none}
      .br ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(82px,1fr));gap:1rem .3rem;padding-bottom:.5rem}
      .br li::after{display:none}
    }
  </style>`);

  // [judul, subjudul, ikon, warna1, warna2, daftar "Nama:kode-devicon atau emoji"]
  const TK = [
    ["Backend Development", "Logic & Workflow", "⚙️", "#5b2ee0", "#7c4dff",
      "Node.js:nodejs,NestJS:nestjs,Express.js:express,Laravel:laravel,PHP:php,Golang:go,REST API:🔗,Firebase:firebase"],
    ["Frontend & Mobile", "User Experience", "💻", "#1d4ed8", "#0ea5e9",
      "HTML5:html5,CSS3:css3,JavaScript:javascript,React.js:react,Flutter:flutter,Dart:dart,Responsive Design:📱,UI/UX Design:🎨,Figma:figma"],
    ["Database & Infrastructure", "Data & Hosting", "🗄️", "#0f766e", "#14b8a6",
      "PostgreSQL:postgresql,MySQL:mysql,MongoDB:mongodb,SQLite:sqlite,Git:git,GitHub:github,GitLab:gitlab,Postman:postman,VPS:☁️,Shared Hosting:🌐"],
    ["AI & Machine Learning", "Intelligent Solution", "🧠", "#db2777", "#f97316",
      "Python:python,Machine Learning:🤖,Regression:📈,Support Vector Regression:📊,Basic NLP:💬,LLM:✨,RAG:🔍"],
  ];

  const ikonTek = (kode) =>
    /^[a-z0-9]+$/.test(kode)
      ? `<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${kode}/${kode}-original.svg" alt="">`
      : kode;
  const tk = document.createElement("div");
  tk.className = "tk";
  tk.innerHTML = TK.map(([judul, sub, ikon, c, c2, daftar]) =>
    `<div class="br" style="--c:${c};--c2:${c2}">
      <div class="kt"><i aria-hidden="true">${ikon}</i><div><h3>${judul}</h3><small>${sub}</small></div></div>
      <ul>${daftar.split(",").map((d) => {
        const [nama, kode] = d.split(":");
        return `<li><span class="ik" aria-hidden="true">${ikonTek(kode)}</span><span class="nm">${nama}</span></li>`;
      }).join("")}</ul></div>`,
  ).join("");
  document.querySelector("#skills .st").after(tk);
})();