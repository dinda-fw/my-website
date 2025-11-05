// === DEFINISI TAB ===
let sections = document.querySelectorAll(".tab");
let aHref = document.querySelectorAll("a[data-tab]");
let active = "intro";
let zIndex = 0; // PERBAIKAN: Deklarasi zIndex yang sebelumnya hilang

// === NAVBAR ACTIVE EFFECT ===
const navLinks = document.querySelectorAll("nav a");
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
  });
});

// === GANTI TAB TANPA FLICKER ===
aHref.forEach(a => {
  a.addEventListener('click', function(event) {
    let tab = a.dataset.tab;
    if (tab && tab !== active) { // jangan animasi ulang kalau tab sama
      let activeOld = document.querySelector('.tab.active');
      if (activeOld) activeOld.classList.remove('active');
      active = tab;

      let tabActive = document.getElementById(active);
      if (tabActive) {
        zIndex++;
        tabActive.style.zIndex = zIndex;

        // animasi hanya untuk tab selain contact
        if (tab !== "contact") {
          tabActive.style.setProperty('--x', event.clientX + 'px');
          tabActive.style.setProperty('--y', event.clientY + 'px');
        }

        tabActive.classList.add('active');
      }
    }
  });
});


// === TAB AKTIF PERTAMA KALI (VERSI PERBAIKAN) ===
window.addEventListener("load", () => {
  const firstTab = document.getElementById(active);
  if (firstTab) {
    // Langsung tambahkan kelas .active (tidak perlu style.display)
    firstTab.classList.add("active");
  }
});

// === FIX: TIDAK RESET KE INTRO (VERSI PERBAIKAN) ===
window.addEventListener("pageshow", () => {
  const activeTab = document.getElementById(active);
  if (activeTab) {
    // Langsung tambahkan kelas .active (tidak perlu style.display)
    activeTab.classList.add("active");
  }
});

// === NAVBAR SCROLL EFFECT ===
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  if (window.scrollY > 50) nav.classList.add("scrolled");
  else nav.classList.remove("scrolled");
});