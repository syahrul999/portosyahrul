const CONTACT = {
  whatsappNumber: "6283142079515",
  whatsappDisplay: "+62 831-4207-9515",
  email: "syahrulbmaulidi@gmail.com",
  tiktokUrl: "https://www.tiktok.com/@syahrul_maulidi",
  tiktokDisplay: "TikTok: @syahrul_maulidi"
};

const VIDEO = {
  // Masukkan URL VIDEO TIKTOK SPESIFIK di sini jika ingin menampilkan video.
  // Contoh format: https://www.tiktok.com/@username/video/1234567890
  videoUrl: "https://vt.tiktok.com/ZS4Gq7SYy/",
  videoTitle: "Video praktik mekanik akan ditambahkan",
  videoDescription: "Link video TikTok spesifik belum ditambahkan. Untuk saat ini, kunjungi profil TikTok untuk melihat dokumentasi video yang tersedia."
};

const projects = [
  {
    title: "Bongkar Mesin & Pemeriksaan Komponen",
    type: "Mesin",
    category: "mesin",
    image: "assets/images/bongkar-mesin-k15.jpg",
    status: "DOKUMENTASI PRIBADI",
    documentation: "Dokumentasi pribadi — dikonfirmasi pengguna",
    work: "Dokumentasi proses bongkar mesin dan pemeriksaan komponen. Detail hasil pemeriksaan atau penggantian komponen tidak dicantumkan tanpa informasi tambahan.",
    note: "Dokumentasi pribadi telah dikonfirmasi."
  },
  {
    title: "Suzuki Skydrive 125 / UK125SC",
    type: "Motor",
    category: "motor",
    image: "assets/images/suzuki-skydrive-125-uk125sc.jpg",
    status: "DOKUMENTASI PRIBADI",
    documentation: "Dokumentasi pribadi — dikonfirmasi pengguna",
    work: "Dokumentasi motor Suzuki Skydrive 125 / UK125SC dalam kondisi dibongkar. Detail pekerjaan spesifik tetap dibatasi pada informasi yang tersedia.",
    note: "Dokumentasi pribadi telah dikonfirmasi."
  },
  {
    title: "Head Block UK125SC",
    type: "Head",
    category: "head",
    image: "assets/images/head-block-uk125sc.jpg",
    status: "DOKUMENTASI PRIBADI",
    documentation: "Dokumentasi pribadi — dikonfirmasi pengguna",
    work: "Dokumentasi head block Suzuki UK125SC sebagai bagian dari praktik pemeriksaan dan pembongkaran komponen mesin.",
    note: "Dokumentasi pribadi telah dikonfirmasi; hasil pengukuran atau diagnosis tidak diklaim."
  },
  {
    title: "Crankshaft UK125SC",
    type: "Mesin",
    category: "mesin",
    image: "assets/images/crankshaft-uk125sc.jpg",
    status: "DOKUMENTASI PRIBADI",
    documentation: "Dokumentasi pribadi — dikonfirmasi pengguna",
    work: "Dokumentasi bagian crankshaft dan casing Suzuki UK125SC sebagai bagian dari praktik memahami komponen internal mesin.",
    note: "Dokumentasi pribadi telah dikonfirmasi; tidak ada klaim hasil pengujian spesifik."
  },
  {
    title: "Honda CBR 150R K45A",
    type: "Motor",
    category: "motor",
    image: "assets/images/honda-cbr150r-k45a.jpg",
    status: "DOKUMENTASI PRIBADI",
    documentation: "Dokumentasi pribadi — dikonfirmasi pengguna",
    work: "Dokumentasi Honda CBR 150R K45A yang dikonfirmasi sebagai dokumentasi pribadi. Detail pekerjaan spesifik belum dicantumkan.",
    note: "Dokumentasi pribadi telah dikonfirmasi."
  },
  {
    title: "Kampas Kopling Yamaha Jupiter MX 135",
    type: "Kopling",
    category: "kopling",
    image: "assets/images/kampas-kopling-jupiter-mx135.jpg",
    status: "ILUSTRASI / REFERENSI",
    documentation: "Bukan dokumentasi pekerjaan pribadi",
    work: "Visual referensi mengenai komponen kopling. Tidak digunakan sebagai bukti pengalaman kerja.",
    note: "Label ilustrasi dipertahankan agar tidak menyesatkan."
  },
  {
    title: "Penggantian Piston Yamaha 2PH",
    type: "Mesin",
    category: "mesin",
    image: "assets/images/piston-yamaha-2ph.jpg",
    status: "ILUSTRASI / REFERENSI",
    documentation: "Bukan dokumentasi pekerjaan pribadi",
    work: "Visual referensi proses penggantian piston Yamaha.",
    note: "Tidak digunakan sebagai bukti pengalaman pribadi."
  },
  {
    title: "Belah Mesin KFM",
    type: "Proses",
    category: "proses",
    image: "assets/images/belah-mesin-kfm.jpg",
    status: "ILUSTRASI / REFERENSI",
    documentation: "Bukan dokumentasi pekerjaan pribadi",
    work: "Visual referensi proses pembongkaran/belah mesin.",
    note: "Tidak digunakan sebagai bukti pengalaman pribadi."
  },
  {
    title: "Piston & Rantai Kamprat Honda",
    type: "Mesin",
    category: "mesin",
    image: "assets/images/piston-rantai-kamprat-honda.jpg",
    status: "ILUSTRASI / REFERENSI",
    documentation: "Bukan dokumentasi pekerjaan pribadi",
    work: "Visual referensi pekerjaan pada piston dan rantai kamprat.",
    note: "Tidak digunakan sebagai bukti pengalaman pribadi."
  },
  {
    title: "Tune-up Mesin Honda K56",
    type: "Proses",
    category: "proses",
    image: "assets/images/tune-up-honda-k56.jpg",
    status: "ILUSTRASI / REFERENSI",
    documentation: "Bukan dokumentasi pekerjaan pribadi",
    work: "Visual referensi proses tune-up/bongkar komponen mesin.",
    note: "Tidak digunakan sebagai bukti pengalaman pribadi."
  },
  {
    title: "Visual Cover Mekanik",
    type: "Motor",
    category: "motor",
    image: "assets/images/cover.webp",
    status: "VISUAL COVER",
    documentation: "Bukan dokumentasi pekerjaan pribadi",
    work: "Digunakan hanya sebagai elemen visual website.",
    note: "Jangan dipresentasikan sebagai hasil pekerjaan."
  }
];

const projectGrid = document.getElementById("projectGrid");
const galleryGrid = document.getElementById("galleryGrid");

function renderProjects() {
  projectGrid.innerHTML = projects.slice(0, 6).map(p => `
    <article class="project-card">
      <div class="project-media">
        <img src="${p.image}" alt="${p.title}" loading="lazy">
        <span class="status">${p.status}</span>
      </div>
      <div class="project-body">
        <div class="project-meta">${p.type} · ${p.documentation}</div>
        <h3>${p.title}</h3>
        <p>${p.work}</p>
        <p class="project-note">${p.note}</p>
      </div>
    </article>
  `).join("");
}

function renderGallery(filter = "all") {
  const list = filter === "all" ? projects : projects.filter(p => p.category === filter);
  galleryGrid.innerHTML = list.map((p, i) => `
    <article class="gallery-item" data-index="${projects.indexOf(p)}" tabindex="0" aria-label="Buka ${p.title}">
      <img src="${p.image}" alt="${p.title} — ${p.documentation}" loading="lazy">
      <div class="gallery-caption">
        <strong>${p.title}</strong>
        <span>${p.status}</span>
      </div>
    </article>
  `).join("");
}

renderProjects();
renderGallery();

document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderGallery(btn.dataset.filter);
  });
});

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");

function openLightbox(index) {
  const p = projects[index];
  lightboxImage.src = p.image;
  lightboxImage.alt = p.title;
  lightboxCaption.textContent = `${p.title} — ${p.documentation}`;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}
galleryGrid.addEventListener("click", e => {
  const item = e.target.closest(".gallery-item");
  if (item) openLightbox(Number(item.dataset.index));
});
galleryGrid.addEventListener("keydown", e => {
  if (e.key === "Enter") {
    const item = e.target.closest(".gallery-item");
    if (item) openLightbox(Number(item.dataset.index));
  }
});
document.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});
document.querySelectorAll(".nav-links a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("sm-theme");
if (savedTheme === "light") document.body.classList.add("light");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("sm-theme", document.body.classList.contains("light") ? "light" : "dark");
});


// Video/TikTok
const tiktokProfileButton = document.getElementById("tiktokProfileButton");
const tiktokVideoArea = document.getElementById("tiktokVideoArea");

if (tiktokProfileButton) {
  tiktokProfileButton.href = CONTACT.tiktokUrl;
  tiktokProfileButton.textContent = CONTACT.tiktokDisplay;
}

if (tiktokVideoArea) {
  if (VIDEO.videoUrl && /tiktok\.com\/@[^/]+\/video\/\d+/i.test(VIDEO.videoUrl)) {
    const blockquote = document.createElement("blockquote");
    blockquote.className = "tiktok-embed";
    blockquote.setAttribute("cite", VIDEO.videoUrl);
    blockquote.setAttribute("data-video-id", VIDEO.videoUrl.match(/\/video\/(\d+)/i)[1]);
    blockquote.innerHTML = `<section><a href="${VIDEO.videoUrl}" target="_blank" rel="noopener">Lihat video TikTok</a></section>`;
    tiktokVideoArea.replaceChildren(blockquote);

    const tikTokScript = document.createElement("script");
    tikTokScript.src = "https://www.tiktok.com/embed.js";
    tikTokScript.async = true;
    document.body.appendChild(tikTokScript);
  } else {
    tiktokVideoArea.innerHTML = `
      <div class="video-placeholder">
        <span class="play">▶</span>
        <strong>${VIDEO.videoTitle}</strong>
        <small>${VIDEO.videoDescription}</small>
        <a class="btn btn-primary" href="${CONTACT.tiktokUrl}" target="_blank" rel="noopener">Buka Profil TikTok</a>
      </div>
    `;
  }
}

document.getElementById("waDisplay").textContent = CONTACT.whatsappDisplay;
document.getElementById("emailDisplay").textContent = CONTACT.email;
document.getElementById("tiktokDisplay").textContent = CONTACT.tiktokDisplay;

const waButton = document.getElementById("waButton");
if (CONTACT.whatsappNumber.includes("X")) {
  waButton.href = "#";
  waButton.addEventListener("click", e => {
    e.preventDefault();
    alert("Ganti CONTACT.whatsappNumber di script.js terlebih dahulu.");
  });
} else {
  waButton.href = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent("Halo Syahrul, saya ingin melihat portofolio mekanik Anda.")}`;
}

document.getElementById("year").textContent = new Date().getFullYear();


const emailLink = document.getElementById("emailLink");
if (emailLink) {
  emailLink.href = `mailto:${CONTACT.email}`;
}

const tiktokDisplayLink = document.getElementById("tiktokDisplayLink");
if (tiktokDisplayLink) {
  tiktokDisplayLink.href = CONTACT.tiktokUrl;
}
