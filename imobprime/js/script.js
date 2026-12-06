// ImobPrime — interações do projeto demonstrativo
const WHATSAPP_NUMBER = "5541999999999"; // Substitua pelo número real da imobiliária, com DDI e DDD.

const propertyCards = [...document.querySelectorAll(".property-card")];
const typeFilter = document.getElementById("typeFilter");
const locationFilter = document.getElementById("locationFilter");
const purposeFilter = document.getElementById("purposeFilter");
const quickFilters = [...document.querySelectorAll(".filter-pill")];
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const propertyGrid = document.getElementById("propertyGrid");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

let quickPurpose = "todos";

function filterProperties() {
  let visible = 0;
  propertyCards.forEach(card => {
    const matchesType = typeFilter.value === "todos" || card.dataset.type === typeFilter.value;
    const matchesLocation = locationFilter.value === "todos" || card.dataset.location === locationFilter.value;
    const matchesPurpose = (purposeFilter.value === "todos" || card.dataset.purpose === purposeFilter.value)
      && (quickPurpose === "todos" || card.dataset.purpose === quickPurpose);
    const show = matchesType && matchesLocation && matchesPurpose;
    card.hidden = !show;
    if (show) visible++;
  });
  resultCount.textContent = `${String(visible).padStart(2, "0")} ${visible === 1 ? "imóvel encontrado" : "imóveis encontrados"}`;
  emptyState.hidden = visible !== 0;
  propertyGrid.hidden = visible === 0;
}

document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  quickPurpose = "todos";
  quickFilters.forEach(button => button.classList.toggle("active", button.dataset.filter === "todos"));
  filterProperties();
  document.getElementById("imoveis").scrollIntoView({ behavior: "smooth" });
});

quickFilters.forEach(button => {
  button.addEventListener("click", () => {
    quickPurpose = button.dataset.filter;
    purposeFilter.value = "todos";
    quickFilters.forEach(item => item.classList.toggle("active", item === button));
    filterProperties();
  });
});

document.querySelectorAll(".favorite").forEach(button => {
  button.addEventListener("click", () => {
    button.classList.toggle("is-favorite");
    button.textContent = button.classList.contains("is-favorite") ? "♥" : "♡";
    showToast(button.classList.contains("is-favorite") ? "Imóvel adicionado aos favoritos." : "Imóvel removido dos favoritos.");
  });
});

function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

document.querySelectorAll(".details-btn").forEach(button => {
  button.addEventListener("click", () => {
    openWhatsApp(`Olá! Gostaria de receber mais informações sobre o imóvel ${button.dataset.property}.`);
  });
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("clientName").value.trim();
  const phone = document.getElementById("clientPhone").value.trim();
  const interest = document.getElementById("clientInterest").value;
  openWhatsApp(`Olá! Meu nome é ${name}. Meu WhatsApp é ${phone}. ${interest}. Gostaria de conversar com um corretor da ImobPrime.`);
});

document.getElementById("whatsappFloat").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Gostaria de conversar com a ImobPrime.")}`;

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

filterProperties();
