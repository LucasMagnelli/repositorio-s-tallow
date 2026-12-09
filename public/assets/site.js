"use strict";

const header = document.querySelector(".header");
const menu = document.querySelector(".main-nav");
const menuToggle = document.querySelector(".menu-toggle");
const smallScreen = matchMedia("(max-width: 820px)");

function setMenu(open) {
  menu.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  menuToggle.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
}

function syncMenu() {
  menuToggle.hidden = !smallScreen.matches;
  setMenu(false);
}

header.classList.add("js-nav");
syncMenu();
smallScreen.addEventListener("change", syncMenu);
menuToggle.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("click", (event) => {
  if (menu.classList.contains("is-open") && !header.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("is-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

let progressFrame = 0;
function updateProgress() {
  const scrollableHeight = document.documentElement.scrollHeight - innerHeight;
  const progress = scrollableHeight > 0 ? Math.min(1, Math.max(0, scrollY / scrollableHeight)) : 0;
  header.style.setProperty("--progress", progress);
  progressFrame = 0;
}
function scheduleProgress() {
  if (!progressFrame) progressFrame = requestAnimationFrame(updateProgress);
}
addEventListener("scroll", scheduleProgress, { passive: true });
addEventListener("resize", scheduleProgress);
addEventListener("load", scheduleProgress);
updateProgress();

const compareControls = document.querySelector(".compare-controls");
const compareGrid = document.querySelector(".profile-grid");
const profileOptions = compareControls.querySelectorAll("button");
compareControls.hidden = false;
for (const button of profileOptions) {
  button.addEventListener("click", () => {
    compareGrid.dataset.active = button.dataset.profile;
    for (const option of profileOptions) option.setAttribute("aria-pressed", String(option === button));
  });
}

const sources = document.querySelector("#fontes");
function expandLinkedSource() {
  if (location.hash.startsWith("#ref-")) {
    sources.open = true;
    const target = document.getElementById(location.hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView({ block: "nearest" }));
  }
}
for (const citation of document.querySelectorAll('a[href^="#ref-"]')) {
  citation.addEventListener("click", () => { sources.open = true; });
}
addEventListener("hashchange", expandLinkedSource);
expandLinkedSource();

const checkout = document.querySelector(".buy-link");
const purchaseFallback = document.querySelector(".purchase-fallback");
const purchaseDialog = document.querySelector(".purchase-dialog");
const config = window.SO_TALLOW || {};
let checkoutUrl = null;
try {
  const parsed = new URL(config.checkoutUrl || "");
  if (parsed.protocol === "https:" && !parsed.username && !parsed.password) checkoutUrl = parsed;
} catch {
  // A página funciona com a mensagem de disponibilidade até a marca configurar o checkout.
}
if (checkoutUrl) {
  checkout.href = checkoutUrl.href;
  checkout.querySelector("span").textContent = "Comprar Só Tallow";
  purchaseFallback.hidden = true;
  if (Number.isFinite(config.priceBrl) && config.priceBrl > 0) {
    const price = document.querySelector(".site-price");
    price.textContent = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(config.priceBrl);
    price.hidden = false;
  }
} else if (typeof purchaseDialog.showModal === "function") {
  purchaseFallback.hidden = true;
  checkout.addEventListener("click", (event) => {
    event.preventDefault();
    purchaseDialog.showModal();
  });
  purchaseDialog.addEventListener("click", (event) => {
    if (event.target === purchaseDialog) purchaseDialog.close();
  });
}
