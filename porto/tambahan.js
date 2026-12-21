// Proyek dari CV + section Sertifikat. Pasang tepat sebelum </body>.
(() => {
  const TAMPILKAN_CONTOH = false; // true = 6 proyek lama ikut tampil

  // [nama, jenis, kategori, warna, ikon, deskripsi, teknologi, fitur, tahun]
  const P = [
    ["IT Service Desk", "Tiket IT dan manajemen aset", "Web", "#5b2ee0", "🛠️",
      "Sistem web terpusat untuk mengelola tiket dukungan IT, aset perangkat keras, dan catatan pemeliharaan.",
      "NestJS,PostgreSQL,React,Docker,REST API",
      ["Kelola tiket dukungan IT", "Inventaris aset perangkat keras", "Catatan pemeliharaan", "Hak akses berbasis peran (RBAC)", "Dashboard permintaan dukungan", "Pantau kondisi aset dan pemeliharaan"], 2026],
    ["SPI Pengawasan", "Sistem pengawasan internal", "Mobile", "#b8252d", "🛡️",
      "Aplikasi web untuk data dokumen, kecelakaan kerja, dan survei, dilengkapi aplikasi mobile untuk pengaduan.",
      "Laravel,MySQL,Flutter,REST API",
      ["Data dokumen", "Data kecelakaan kerja", "Survei pengguna", "RBAC dan ekspor data", "Pengaduan publik dan tindak lanjut", "Notifikasi real-time"], 2025],
    ["Inventori Distribusi", "Gudang dan distribusi produk", "Web", "#c94f16", "📦",
      "Backend untuk inventori, operasional gudang, dan distribusi produk.",
      "Golang,PostgreSQL,Redis,Docker,Apache Kafka",
      ["Pelacakan stok", "Operasional gudang", "Distribusi produk", "Update stok real-time via Kafka", "RBAC", "Akses data cepat dengan Redis"], 2024],
    ["Transaksi Keuangan", "Transaksi dan rekonsiliasi", "Web", "#0f766e", "💳",
      "Sistem untuk mengelola akun, transaksi, dan catatan keuangan.",
      "Java,Spring Boot,PostgreSQL,Redis",
      ["Manajemen akun", "Autentikasi yang aman", "Transfer dana", "Riwayat transaksi", "Database transaction", "Rekonsiliasi otomatis"], 2024],
    ["Dokumen AI", "Manajemen dokumen dengan RAG", "Web", "#1d4ed8", "🤖",
      "Sistem dokumen untuk mempermudah pencarian dan pengambilan informasi.",
      "Python,FastAPI,PostgreSQL,RAG",
      ["Manajemen dokumen", "Pemrosesan dokumen", "Pencarian semantik", "Tanya jawab berbantuan AI", "RESTful API yang aman"], 2024],
    ["Monitoring Real-Time", "Pemantauan operasional", "Web", "#8a6200", "📡",
      "Platform untuk memantau aktivitas operasional dan kejadian sistem secara real-time.",
      "Golang,Redis,PostgreSQL,Apache Kafka,WebSocket",
      ["Pemrosesan event-driven", "Dashboard real-time", "Notifikasi otomatis", "Pelacakan data historis", "Komunikasi WebSocket"], 2023],
    ["E-commerce SVR", "Toko online dengan prediksi stok", "Web", "#9d2a7a", "📈",
      "Aplikasi e-commerce dengan peramalan stok menggunakan Support Vector Regression.",
      "Laravel,SVR",
      ["Toko online", "Peramalan stok", "Model Support Vector Regression"], 2025],
    ["Gudang CI/CD", "Backend gudang dan distribusi", "Web", "#3f6212", "🚚",
      "Backend manajemen gudang dan distribusi dengan pipeline CI/CD otomatis.",
      "NestJS,PostgreSQL,Redis,Docker,CI/CD",
      ["Manajemen gudang", "Manajemen distribusi", "Pipeline CI/CD otomatis", "Layanan dalam Docker"], 2023],
    ["Monitoring Koi", "Kualitas air kolam koi", "Mobile", "#0369a1", "🐟",
      "Sistem web dan mobile yang memantau kualitas air kolam koi dengan sensor IoT dan AI.",
      "IoT,AI,Web,Mobile",
      ["Sensor IoT", "Pantau kualitas air", "Analisis AI", "Akses lewat web dan mobile"], 2023],
  ];

  const lama = [...semua];
  if (!TAMPILKAN_CONTOH) lama.forEach((c) => c.remove());

  const kotak = (x, y, w, h, f, r = 10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
  const teks = (x, y, t, u = 11, f = "#1b1838", b = 600) => `<text x="${x}" y="${y}" font-size="${u}" font-weight="${b}" fill="${f}">${t}</text>`;
  function mockup(nama, warna, fitur, hp) {
    if (hp) return `<svg class="shot" viewBox="0 0 240 480" role="img" aria-label="Ilustrasi ${nama}" font-family="Instrument Sans,sans-serif">
      ${kotak(0, 0, 240, 480, "#05040d", 36)}${kotak(8, 8, 224, 464, "#f6f5fb", 30)}${kotak(8, 8, 224, 92, warna, 30)}${kotak(85, 16, 70, 18, "#05040d", 9)}
      ${teks(24, 78, nama, 16, "#fff", 700)}${fitur.slice(0, 5).map((f, i) => {
        const y = 116 + i * 68;
        return kotak(20, y, 200, 56, "#fff", 14) + kotak(30, y + 12, 32, 32, warna, 10) + teks(70, y + 25, f.slice(0, 24), 10) + kotak(70, y + 35, 100 - i * 10, 6, "#dedbea", 3);
      }).join("")}</svg>`;
    return `<svg class="shot" viewBox="0 0 600 380" role="img" aria-label="Ilustrasi ${nama}" font-family="Instrument Sans,sans-serif">
      ${kotak(0, 0, 600, 380, "#f6f5fb", 16)}${kotak(0, 0, 150, 380, "#1b1838", 16)}${teks(16, 34, nama, 13, "#fff", 700)}${kotak(10, 56, 130, 28, warna, 8)}
      ${fitur.slice(0, 5).map((f, i) => teks(18, 74 + i * 36, f.slice(0, 20), 10, "#fff", 500)).join("")}
      ${[0, 1, 2].map((i) => {
        const x = 166 + i * 142;
        return kotak(x, 18, 130, 76, "#fff") + kotak(x + 12, 30, 22, 22, warna, 7) + kotak(x + 12, 64, 80, 8, "#1b1838", 4) + kotak(x + 12, 78, 50, 6, "#dedbea", 3);
      }).join("")}
      ${kotak(166, 108, 414, 140, "#fff")}${[40, 62, 52, 78, 66, 90, 74, 104, 92, 112].map((h, i) => kotak(184 + i * 39, 232 - h, 22, h, warna, 5)).join("")}
      ${kotak(166, 262, 414, 102, "#fff")}${fitur.slice(0, 3).map((f, i) => {
        const y = 280 + i * 29;
        return kotak(180, y, 16, 16, warna, 8) + teks(206, y + 12, f) + kotak(500, y + 3, 64, 11, "#dcf5ea", 5);
      }).join("")}</svg>`;
  }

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
      ${mockup(nama, warna, fitur, kat === "Mobile")}<img class="cover" src="../images/${file}-1.png" alt="" onerror="this.remove()">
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

  // ===== Petunjuk ukuran gambar (hilang otomatis kalau gambar sudah ada) =====
  document.head.insertAdjacentHTML("beforeend", `<style>
    .uk{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.3rem;padding:1rem;text-align:center;
      border:2px dashed #ffd34e;border-radius:16px;background:#201a4a;color:#fff;font-size:.85rem;overflow-wrap:anywhere}
    .uk b{font:800 clamp(1.4rem,4vw,2.2rem) "Bricolage Grotesque",sans-serif;color:#ffd34e}
    .slide .uk{position:absolute;inset:0}
    .slide > .shot,.slide > em,.slide:has(img) > .uk{display:none}
    .sr > .uk{display:none}
    #zoom .sr > .uk{display:flex;grid-column:1/-1;width:100%;aspect-ratio:1754/1240}
    #zoom .sr:has(img) > .uk{display:none}
  </style>`);
  const petunjuk = (ukuran, file) =>
    `<div class="uk"><b>${ukuran} px</b><span>Taruh gambar di:</span><span>../images/${file}</span></div>`;
  const galeriLama = buildGallery;
  buildGallery = (nama, gbr) => {
    galeriLama(nama, gbr);
    const file = nama.toLowerCase().replace(/\s+/g, "-");
    slides.forEach((s, i) => s.insertAdjacentHTML("afterbegin", petunjuk("1600 × 1000", `${file}-${i + 1}.png`)));
  };
  sec.querySelectorAll(".sr").forEach((b, i) =>
    b.insertAdjacentHTML("beforeend", petunjuk("1754 × 1240", `sertifikat-${i + 1}.png`)),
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
    .blk{background:linear-gradient(135deg,#ffd34e,#ff9f6b 45%,#c7a8ff);color:#18123d;transform:rotateY(180deg)}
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
        <span class="sisi dpn"><span class="foto"></span><strong>Muhammad Guntur Wijaya</strong><span>D4 Teknik Informatika</span></span>
        <span class="sisi blk"><span>Politeknik Negeri Jember</span><strong>3,81</strong><span>2022 – 2026</span></span>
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
    #skills .st article{color:#18123d;background:#fff;border:0;border-top:8px solid var(--c)}
    #skills .st .chips span{background:color-mix(in srgb,var(--c) 14%,#fff)}
    #experience .xp li>div{background:#fff;box-shadow:0 14px 34px rgba(74,34,201,.14)}
    #experience .at{color:#5d5784}
    #experience .xp li::before{background:rgba(74,34,201,.25)}
    #experience .xp li::after{box-shadow:0 0 0 6px #f4f1ff}
    #certificates .sr{color:#18123d;background:#fff;border:3px solid var(--m)}
    #certificates .sr strong{color:#4a22c9}
    #certificates .sr small{color:#5d5784}
    #certificates .md b{border-color:#fff}
  </style>`);
})();