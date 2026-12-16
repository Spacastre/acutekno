/* =========================================================
   MEMORY.exe — CONTENT SETTINGS
   Nama file foto kegiatan: 4 karakter pertama kode + nomor foto 2 digit.
   Contoh: TPB001.webp, TPB002.webp, RAD101.webp.
   Simpan foto kegiatan di assets/images/events/
   ========================================================= */

// 1. DATA ANGGOTA / TIM — ubah sesuai nama dan foto tim kamu.
const PEOPLE = [
  { name: "Hanis Firgiansyah", role: "HEAD OF DIVISION", note: "The one who keeps the pieces together.", image: "assets/images/team/ITCcard_divtekno_kadiv.webp" },
  { name: "Yudhistira Dwiki S", role: "STAFF / WEB PROJECT", note: "Always showing up, always getting things done.", image: "assets/images/team/ITCcard_divtekno_staff5.webp" },
  { name: "Zidane Alam Fadillah", role: "STAFF / PPA", note: "Keeping the records neat, and the questions sharp.", image: "assets/images/team/ITCcard_divtekno_staff1.webp" },
  { name: "Reva Hashifah K H", role: "STAFF / PPA", note: "Forever curious, never done learning.", image: "assets/images/team/ITCcard_divtekno_staff4.webp" },
  { name: "Naufal Luqyana Athollah", role: "STAFF / ITC CLASS", note: "The reason there's never a dull moment.", image: "assets/images/team/ITCcard_divtekno_staff7.webp" },
  { name: "Athaya Naurah Safa Dini", role: "STAFF / ITC CLASS", note: "Bringing warmth and bright energy to every room.", image: "assets/images/team/ITCcard_divtekno_staff6.webp" },
  { name: "Anisa Rahmayani A", role: "STAFF / TTL", note: "Sharp mind, clean code, pure tech brilliance.", image: "assets/images/team/ITCcard_divtekno_staff3.webp" },
  { name: "Alika Zahra Atalya", role: "STAFF / TTL", note: "Capturing every moment, one step ahead of the trends.", image: "assets/images/team/ITCcard_divtekno_staff2.webp" }
];

// 2. DATA KEGIATAN / TIMELINE
// Ubah photoCount sesuai jumlah foto yang tersedia untuk tiap kegiatan.
// code "RAD100" + photoCount 3 => RAD101.webp, RAD102.webp, RAD103.webp.
const ACTIVITIES = [
  { name: "Temu Perdana & Bukber", month: "Feb", code: "TPB000", photoCount: 10 },
  { name: "Radiv Pertama", month: "Feb", code: "RAD100", photoCount: 3 },
  { name: "Musker", month: "Mar", code: "MKR000", photoCount: 3 },
  { name: "Upgrading 1", month: "Apr", code: "UPG100", photoCount: 5 },
  { name: "Studi Banding 1", month: "Mei", code: "STB100", photoCount: 5 },
  { name: "PPA", month: "Mei", code: "PPA000", photoCount: 4 },
  { name: "Sambang Pengurus 1", month: "Mei", code: "SMP100", photoCount: 4 },
  { name: "Raplen 1", month: "Jun", code: "RAP100", photoCount: 6 },
  { name: "Diesnatalis ITC", month: "Jun", code: "DNT000", photoCount: 5 },
  { name: "VidPro", month: "Jun", code: "VID000", photoCount: 4 },
  { name: "Foto Pengurus", month: "Jun", code: "FOP000", photoCount: 4 },
  { name: "Monev", month: "Agu", code: "MON000", photoCount: 6 },
  { name: "MEGO", month: "Sep", code: "MEG000", photoCount: 4 },
  { name: "Sambang Pengurus 2", month: "Sep", code: "SMP200", photoCount: 6 },
  { name: "Tetra", month: "Okt", code: "TET000", photoCount: 3 },
  { name: "Raplen 2", month: "Okt", code: "RAP200", photoCount: 5 },
  { name: "Upgrading 2", month: "Nov", code: "UPG200", photoCount: 10 },
  { name: "Sambang Pengurus 3", month: "Nov", code: "SMP300", photoCount: 4 },
  { name: "Studi Banding 2", month: "Nov", code: "STB200", photoCount: 3 },
  { name: "TTL", month: "Nov", code: "TTL000", photoCount: 3 },
  { name: "Radiv Terakhir", month: "Des", code: "RAD200", photoCount: 4 },
  { name: "Foto Studio", month: "Des", code: "FOS000", photoCount: 10 },
  { name: "Farewell", month: "Des", code: "FAR000", photoCount: 10 }
];

const EVENT_IMAGE_FOLDER = "assets/images/events/";

document.addEventListener("DOMContentLoaded", () => {
  const bootScreen = document.getElementById("bootScreen");
  const appShell = document.getElementById("appShell");
  const enterButton = document.getElementById("enterButton");
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  const modal = document.getElementById("mediaModal");
  const modalContent = document.getElementById("modalContent");
  const modalTitle = document.getElementById("modalTitle");
  const modalCaption = document.getElementById("modalCaption");

  document.getElementById("bootCount").textContent = String(PEOPLE.length).padStart(2, "0");
  const peopleFound = document.querySelector(".people-toolbar > span:first-child");
  if (peopleFound) peopleFound.innerHTML = `<span class="status-dot"></span> ${String(PEOPLE.length).padStart(2, "0")} IDENTITIES FOUND`;

  enterButton.addEventListener("click", () => {
    bootScreen.classList.add("is-hidden");
    appShell.classList.add("is-visible");
  });
  menuToggle.addEventListener("click", () => sidebar.classList.toggle("open"));
  sidebar.querySelectorAll("a").forEach(link => link.addEventListener("click", () => sidebar.classList.remove("open")));

  renderPeople();
  renderTimeline();
  renderGallery("all");

  const sections = [...document.querySelectorAll(".page-section")];
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    });
  }, { rootMargin: "-25% 0px -60% 0px" });
  sections.forEach(section => observer.observe(section));

  document.getElementById("filterTabs").addEventListener("click", event => {
    const button = event.target.closest(".filter-tab");
    if (!button) return;
    document.querySelectorAll(".filter-tab").forEach(tab => tab.classList.remove("active"));
    button.classList.add("active");
    renderGallery(button.dataset.filter);
  });

  modal.querySelectorAll("[data-close-modal]").forEach(el => el.addEventListener("click", closeModal));
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

  function getActivityPhotos(activity) {
    const prefix = activity.code.slice(0, 4);
    const count = Math.max(1, Number(activity.photoCount) || 1);
    return Array.from({ length: count }, (_, index) => ({
      src: `${EVENT_IMAGE_FOLDER}${prefix}${String(index + 1).padStart(2, "0")}.webp`,
      title: `${prefix}${String(index + 1).padStart(2, "0")}.webp`,
      month: activity.month, activity: activity.name, code: activity.code
    }));
  }

  function renderPeople() {
    document.getElementById("peopleGrid").innerHTML = PEOPLE.map((person, index) => `
      <article class="person-card"><div class="person-image">
        <img src="${escapeHTML(person.image)}" alt="${escapeHTML(person.name)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='grid';">
        <div class="person-placeholder" style="display:none">${String(index + 1).padStart(2, "0")}</div><span class="person-id">USR_${String(index + 1).padStart(3, "0")}</span>
      </div><div class="person-info"><div class="person-role">${escapeHTML(person.role)}</div><h3 class="person-name">${escapeHTML(person.name)}</h3><p class="person-note">${escapeHTML(person.note)}</p><div class="person-footer"><span>ACCESS: MEMBER</span><span>● ACTIVE</span></div></div></article>
    `).join("");
  }

  function renderTimeline() {
    document.getElementById("timelineList").innerHTML = ACTIVITIES.map((activity, index) => {
      const photos = getActivityPhotos(activity);
      const photoMarkup = photos.map((photo, photoIndex) => `
        <div class="activity-photo">
          <img src="${escapeHTML(photo.src)}" alt="${escapeHTML(activity.name)} — foto ${photoIndex + 1}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='grid';">
          <div class="photo-fallback" style="display:none">PHOTO ${String(photoIndex + 1).padStart(2, "0")}<br>${escapeHTML(photo.title)}</div>
          <span class="activity-photo-index">${String(photoIndex + 1).padStart(2, "0")}</span>
        </div>`).join("");
      return `<article class="activity-card">
        <div class="activity-meta"><span class="activity-month">${escapeHTML(activity.month.toUpperCase())}</span><h3 class="activity-name">${escapeHTML(activity.name)}</h3><span class="activity-code">ID: ${escapeHTML(activity.code)} · ${String(index + 1).padStart(2, "0")}/23</span></div>
        <div class="activity-photo-area"><div class="activity-photo-track"><div class="activity-photo-group">${photoMarkup}</div><div class="activity-photo-group" aria-hidden="true">${photoMarkup}</div></div></div>
      </article>`;
    }).join("");
  }

  function renderGallery(filter) {
    const grid = document.getElementById("galleryGrid");
    const allPhotos = ACTIVITIES.flatMap(getActivityPhotos);
    const photos = filter === "all" ? allPhotos : allPhotos.filter(photo => photo.month === filter);
    document.getElementById("fileCount").textContent = `${String(photos.length).padStart(2, "0")} PHOTOS`;
    grid.innerHTML = photos.map((photo, index) => `
      <article class="gallery-item" data-photo-index="${allPhotos.indexOf(photo)}" tabindex="0" role="button" aria-label="Preview ${escapeHTML(photo.title)}">
        <div class="gallery-thumb"><img src="${escapeHTML(photo.src)}" alt="${escapeHTML(photo.title)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='grid';"><span class="gallery-placeholder" style="display:none">PHOTO ${String(index + 1).padStart(2, "0")}</span><span class="file-type">WEBP</span></div>
        <div class="gallery-file-info"><span class="gallery-file-name">${escapeHTML(photo.title)}</span><span class="gallery-file-size">IMAGE</span></div>
        <div class="gallery-file-date">${escapeHTML(photo.month.toUpperCase())} · ${escapeHTML(photo.activity)}</div>
      </article>`).join("");
    grid.querySelectorAll(".gallery-item").forEach(card => {
      const open = () => openMedia(allPhotos[Number(card.dataset.photoIndex)]);
      card.addEventListener("click", open);
      card.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); } });
    });
  }

  function openMedia(photo) {
    modalTitle.textContent = photo.title;
    modalCaption.textContent = `${photo.activity} · ${photo.month}`;
    modalContent.innerHTML = `<img src="${escapeHTML(photo.src)}" alt="${escapeHTML(photo.title)}">`;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    modalContent.innerHTML = "";
    document.body.style.overflow = "";
  }
  function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" })[char]);
  }
});
