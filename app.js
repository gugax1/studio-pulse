const MAPS_URL = "https://www.google.com/maps/place/Studio+pulse/@-22.4908259,-43.1776997,17z/data=!4m5!3m4!1s0x99070338e6d6cf:0x2798140ecece48b2!8m2!3d-22.4908259!4d-43.1776997";
const PLACE_ID = "ChIJz9bmOAMHmQARskjOzg4UmCc";
const config = window.STUDIO_PULSE_CONFIG || {};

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
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});

const map = document.createElement("iframe");
map.title = "Mapa interativo da localização do Studio Pulse em Petrópolis";
map.loading = "lazy";
map.referrerPolicy = "strict-origin-when-cross-origin";
map.allowFullscreen = true;
map.src = config.mapsEmbedApiKey
  ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(config.mapsEmbedApiKey)}&q=place_id%3A${encodeURIComponent(PLACE_ID)}&zoom=16&language=pt-BR`
  : "https://www.google.com/maps?q=-22.4908259,-43.1776997&z=16&output=embed";
map.addEventListener("load", () => document.getElementById("map-fallback").hidden = true);
document.getElementById("map-box").append(map);

function makeLink(text, href, className) {
  const link = document.createElement("a");
  link.textContent = text;
  link.href = href;
  link.className = className;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function createAttribution(photo) {
  const credit = document.createElement("div");
  credit.className = "photo-credit";
  credit.append(makeLink("Ver foto original ↗", photo.googleMapsURI || MAPS_URL, "photo-origin"));
  const authors = photo.authorAttributions || [];
  for (const author of authors) {
    if (author.uri) credit.append(makeLink(`Foto: ${author.displayName || "autor no Google Maps"}`, author.uri, "photo-author"));
    else if (author.displayName) {
      const span = document.createElement("span");
      span.textContent = `Foto: ${author.displayName}`;
      credit.append(span);
    }
  }
  const mapsCredit = document.createElement("span");
  mapsCredit.textContent = "Google Maps";
  mapsCredit.className = "google-maps-credit";
  mapsCredit.setAttribute("translate", "no");
  credit.append(mapsCredit);
  return credit;
}

async function loadPlacePhotos() {
  if (!config.mapsJavaScriptApiKey || !Array.isArray(config.approvedPhotoIndexes) || !config.approvedPhotoIndexes.length) return;
  const script = document.createElement("script");
  script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(config.mapsJavaScriptApiKey)}&v=weekly&loading=async`;
  script.async = true;
  const ready = new Promise((resolve, reject) => {
    script.onload = resolve;
    script.onerror = reject;
  });
  document.head.append(script);
  await ready;
  const { Place } = await google.maps.importLibrary("places");
  const place = new Place({ id: PLACE_ID });
  await place.fetchFields({ fields: ["displayName", "formattedAddress", "photos"] });
  if (!/studio\s*pulse/i.test(place.displayName || "") || !/petropolis|petrópolis/i.test(place.formattedAddress || "")) {
    throw new Error("O perfil retornado não corresponde ao Studio Pulse de Petrópolis.");
  }
  const photos = config.approvedPhotoIndexes.map(index => place.photos?.[index]).filter(Boolean);
  if (!photos.length) return;

  const placeAttributions = document.getElementById("place-attributions");
  for (const attribution of place.attributions || []) {
    const line = document.createElement("p");
    line.textContent = attribution;
    placeAttributions.append(line);
  }

  const heroPhoto = photos[0];
  const hero = document.getElementById("hero-photo");
  const heroImage = document.createElement("img");
  heroImage.src = heroPhoto.getURI({ maxWidth: 1600 });
  heroImage.alt = "Fotografia do Studio Pulse em Petrópolis";
  heroImage.fetchPriority = "high";
  heroImage.addEventListener("load", () => {
    document.getElementById("hero-art").hidden = true;
    hero.hidden = false;
  });
  hero.append(heroImage, createAttribution(heroPhoto));

  const track = document.getElementById("gallery-track");
  photos.forEach((photo, index) => {
    const card = document.createElement("figure");
    card.className = "gallery-card";
    const image = document.createElement("img");
    image.src = photo.getURI({ maxWidth: 1000 });
    image.alt = `Fotografia ${index + 1} do Studio Pulse em Petrópolis`;
    image.loading = "lazy";
    const caption = document.createElement("figcaption");
    caption.append(createAttribution(photo));
    card.append(image, caption);
    track.append(card);
  });
  document.getElementById("gallery-fallback").hidden = true;
  document.getElementById("gallery-shell").hidden = false;
  document.getElementById("gallery-prev").addEventListener("click", () => track.scrollBy({ left: -track.clientWidth * 0.8, behavior: "smooth" }));
  document.getElementById("gallery-next").addEventListener("click", () => track.scrollBy({ left: track.clientWidth * 0.8, behavior: "smooth" }));
}

loadPlacePhotos().catch(error => console.warn("Fotos do Google Maps indisponíveis:", error));

