/* ==========================================================
   Hidratec — scripts
   ========================================================== */

/* >>> EDITE AQUI <<<
   Número do WhatsApp com código do país e DDD, só dígitos.
   Exemplo: 55 (Brasil) + 54 (DDD) + 999999999 */
const CONFIG = {
  whatsappNumber: "5500000000000",
  phoneLabel: "(00) 00000-0000",
  defaultMessage: "Olá! Vim pelo site da Hidratec e gostaria de um orçamento."
};

/* ---------- Links do WhatsApp ---------- */

function waLink(text) {
  return "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(text);
}

document.querySelectorAll(".js-wa").forEach(function (el) {
  el.href = waLink(CONFIG.defaultMessage);
  el.target = "_blank";
  el.rel = "noopener";
});

var phoneLabel = document.getElementById("phoneLabel");
if (phoneLabel) phoneLabel.textContent = CONFIG.phoneLabel;

/* ---------- Cano de progresso e sombra do header ---------- */

var root = document.documentElement;
var header = document.querySelector(".header");
var ticking = false;

function onScroll() {
  var max = root.scrollHeight - window.innerHeight;
  var progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
  root.style.setProperty("--p", progress.toFixed(4));
  header.classList.toggle("is-scrolled", window.scrollY > 8);
  ticking = false;
}

window.addEventListener("scroll", function () {
  if (!ticking) {
    window.requestAnimationFrame(onScroll);
    ticking = true;
  }
}, { passive: true });
window.addEventListener("resize", onScroll);
onScroll();

/* ---------- Menu mobile ---------- */

var burger = document.getElementById("burger");
var menu = document.getElementById("menu");

function setMenu(open) {
  menu.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

burger.addEventListener("click", function () {
  setMenu(burger.getAttribute("aria-expanded") !== "true");
});

menu.querySelectorAll("a").forEach(function (a) {
  a.addEventListener("click", function () { setMenu(false); });
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") setMenu(false);
});

/* ---------- Formulário: monta a mensagem e abre o WhatsApp ---------- */

var form = document.getElementById("form");
var errorBox = document.getElementById("formError");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  var nome = document.getElementById("nome").value.trim();
  var servico = document.getElementById("servico").value;
  var msg = document.getElementById("msg").value.trim();

  if (!nome) {
    errorBox.hidden = false;
    document.getElementById("nome").focus();
    return;
  }
  errorBox.hidden = true;

  var texto = "Olá! Meu nome é " + nome + ".\n" +
              "Serviço: " + servico + ".\n" +
              (msg ? "Detalhes: " + msg + "\n" : "") +
              "Vim pelo site da Hidratec.";

  window.open(waLink(texto), "_blank", "noopener");
});

/* ---------- Ano no rodapé ---------- */

var year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
