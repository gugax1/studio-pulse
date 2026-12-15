const config = window.STUDIO_PULSE_CONFIG || {};
const PLACE_ID = "ChIJz9bmOAMHmQARskjOzg4UmCc";

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.getElementById("primary-nav");
function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Abrir menu");
  nav.classList.remove("open");
}
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  nav.classList.toggle("open", open);
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });

const map = document.createElement("iframe");
map.title = "Mapa interativo da localização do Studio Pulse em Petrópolis";
map.loading = "lazy";
map.referrerPolicy = "strict-origin-when-cross-origin";
map.allowFullscreen = true;
map.src = config.mapsEmbedApiKey
  ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(config.mapsEmbedApiKey)}&q=place_id%3A${encodeURIComponent(PLACE_ID)}&zoom=16&language=pt-BR`
  : `https://www.google.com/maps?q=${encodeURIComponent("Studio Pulse, Av. Barão do Rio Branco, 1602, Petrópolis, RJ")}&z=16&output=embed`;
map.addEventListener("load", () => document.getElementById("map-fallback").hidden = true);
document.getElementById("map-box").append(map);

const progress = document.querySelector(".scroll-progress");
let scrollQueued = false;
function updateProgress() {
  const distance = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = distance > 0 ? `${Math.min(100, window.scrollY / distance * 100)}%` : "0%";
  scrollQueued = false;
}
window.addEventListener("scroll", () => {
  if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(updateProgress); }
}, { passive: true });
updateProgress();

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion && "IntersectionObserver" in window) {
  const revealItems = document.querySelectorAll(".section-head, .modality-card, .court-copy, .space-item, .real-gallery-card, .location-info, .map-box, .final-inner");
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: .06, rootMargin: "0px 0px 40px 0px" });
  revealItems.forEach(item => { item.classList.add("reveal-ready"); observer.observe(item); });
}
if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
  const visual = document.querySelector(".hero-visual");
  visual.addEventListener("pointermove", event => {
    const box = visual.getBoundingClientRect();
    visual.style.setProperty("--pointer-x", `${(event.clientX - box.left) / box.width * 100}%`);
    visual.style.setProperty("--pointer-y", `${(event.clientY - box.top) / box.height * 100}%`);
  }, { passive: true });
}

