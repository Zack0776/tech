"use strict";

/* ===== CONFIGURAÇÃO ===== */
// Cole aqui o link de checkout (Hotmart, Kiwify, Stripe, etc.).
const CHECKOUT_URL = "https://pay.kiwify.com.br/XUzuC1P";
const PRECO_ATUAL = "R$ 600,00";
// Use "R$ 2.997,00" SOMENTE se esse valor for realmente praticado. Com null, o preço de referência não aparece.
const PRECO_REFERENCIA = null;

/* ===== INÍCIO ===== */
document.documentElement.classList.add("js");
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

// Preços
$$("[data-preco]").forEach(el => (el.textContent = PRECO_ATUAL));
if (PRECO_REFERENCIA) {
  $$("[data-ref]").forEach(el => (el.hidden = false));
  $$("[data-ref-valor]").forEach(el => (el.textContent = PRECO_REFERENCIA));
}
$("#ano").textContent = new Date().getFullYear();

// Toast
const toast = $(".toast");
let toastTimer;
function aviso(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3800);
}

// Botões de compra
$$("[data-checkout]").forEach(btn => {
  if (CHECKOUT_URL) {
    btn.href = CHECKOUT_URL;
    btn.rel = "noopener";
  } else {
    btn.addEventListener("click", e => {
      const naOferta = btn.closest("#oferta");
      if (!naOferta) return; // fora da oferta, rola até ela
      e.preventDefault();
      aviso("Defina a variável CHECKOUT_URL no arquivo script.js.");
    });
  }
});

// Menu mobile
const burger = $(".burger");
const menu = $("#menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", e => e.target.closest("a") && setMenu(false));
document.addEventListener("keydown", e => e.key === "Escape" && setMenu(false));

// Animações de entrada
const rv = $$(".rv");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(items => {
    items.forEach(i => {
      if (i.isIntersecting) {
        i.target.style.transitionDelay = (i.target.dataset.d || 0) + "ms";
        i.target.classList.add("in");
        io.unobserve(i.target);
      }
    });
  }, { threshold: 0.12 });
  rv.forEach(el => {
    const irmaos = [...el.parentElement.children].filter(c => c.classList.contains("rv"));
    el.dataset.d = (irmaos.indexOf(el) % 5) * 70;
    io.observe(el);
  });
} else rv.forEach(el => el.classList.add("in"));

// Botão flutuante: aparece após a primeira dobra e some na oferta
const flutuante = $(".float-buy");
const hero = $("#inicio");
const oferta = $("#oferta");
let passouHero = false, naOferta = false;
const atualiza = () => flutuante.classList.toggle("show", passouHero && !naOferta);
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => { passouHero = !e.isIntersecting; atualiza(); }).observe(hero);
  new IntersectionObserver(([e]) => { naOferta = e.isIntersecting; atualiza(); }).observe(oferta);
}

// FAQ: mantém uma pergunta aberta por vez
const faq = $$(".faq details");
faq.forEach(d => d.addEventListener("toggle", () => {
  if (d.open) faq.forEach(o => o !== d && (o.open = false));
}));
