const cantidad = { piel: 8, floral: 8, eros: 7 };
const fotos = Object.entries(cantidad).flatMap(([serie, total]) =>
  Array.from({ length: total }, (_, i) => ({ src: `img/${serie}-${i + 1}.jpg`, serie }))
);

const textos = {
  es: {
    titulo: "Yaritza Manosalva | Fotografía",
    "aviso.titulo": "Aviso de contenido",
    "aviso.texto": "Este sitio contiene fotografía artística con desnudos. Solo para mayores de 18 años.",
    "aviso.entrar": "Soy mayor de edad, entrar",
    "aviso.salir": "Salir",
    "nav.galeria": "Galería",
    "nav.sobre": "Sobre mí",
    "nav.etica": "Ética",
    "nav.contacto": "Contacto",
    "hero.sub": "Piel · Floral · Eros",
    "hero.boton": "Ver galería",
    "galeria.titulo": "Galería",
    "serie.piel": "Piel",
    "serie.floral": "Floral",
    "serie.eros": "Eros",
    "frase.piel": "El cuerpo sin más abrigo que la luz.",
    "frase.floral": "Lo que se abre en silencio.",
    "frase.eros": "Fruta, tela y piel.",
    "sobre.titulo": "Sobre mí",
    "sobre.alt": "Retrato de la fotógrafa",
    "sobre.texto": "Historia y trayectoria.",
    "etica.titulo": "Ética y consentimiento",
    "etica.texto": "Todas las personas retratadas son mayores de edad y autorizaron por escrito la publicación de sus fotografías. Prohibida su reproducción sin permiso.",
    "contacto.titulo": "Contacto",
    "contacto.texto": "Sesiones, copias y colaboraciones.",
    "contacto.correo": "Correo",
    pie: "Todos los derechos reservados.",
    menu: "Abrir menú",
    cerrar: "Cerrar",
    anterior: "Anterior",
    siguiente: "Siguiente",
  },
  en: {
    titulo: "Yaritza Manosalva | Photography",
    "aviso.titulo": "Content notice",
    "aviso.texto": "This site contains artistic photography with nudity. For adults 18 and over only.",
    "aviso.entrar": "I'm over 18, enter",
    "aviso.salir": "Leave",
    "nav.galeria": "Gallery",
    "nav.sobre": "About",
    "nav.etica": "Ethics",
    "nav.contacto": "Contact",
    "hero.sub": "Skin · Floral · Eros",
    "hero.boton": "View gallery",
    "galeria.titulo": "Gallery",
    "serie.piel": "Skin",
    "serie.floral": "Floral",
    "serie.eros": "Eros",
    "frase.piel": "The body, clothed only in light.",
    "frase.floral": "What opens in silence.",
    "frase.eros": "Fruit, fabric and skin.",
    "sobre.titulo": "About me",
    "sobre.alt": "Portrait of the photographer",
    "sobre.texto": "Story and background.",
    "etica.titulo": "Ethics and consent",
    "etica.texto": "All people photographed are adults and gave written consent for their photographs to be published. Reproduction without permission is prohibited.",
    "contacto.titulo": "Contact",
    "contacto.texto": "Sessions, prints and collaborations.",
    "contacto.correo": "Email",
    pie: "All rights reserved.",
    menu: "Open menu",
    cerrar: "Close",
    anterior: "Previous",
    siguiente: "Next",
  },
};

const $ = (s) => document.querySelector(s);
const galeria = $("#fotos");
const visor = $("#visor");
let idioma = "es";
let serieActual = "piel";
let visibles = [];
let actual = 0;

function pintar(serie) {
  serieActual = serie;
  const t = textos[idioma];
  visibles = fotos.filter((f) => f.serie === serie);
  $("#frase").textContent = t["frase." + serie];
  galeria.replaceChildren(...visibles.map((foto, i) => {
    foto.titulo = `${t["serie." + serie]} ${i + 1}`;
    const boton = document.createElement("button");
    const img = document.createElement("img");
    img.src = foto.src;
    img.alt = foto.titulo;
    img.loading = "lazy";
    img.onerror = () => {
      foto.falta = true;
      boton.disabled = true;
      boton.className = "hueco";
      boton.textContent = i + 1;
    };
    boton.append(img);
    boton.onclick = () => { mostrar(i); visor.showModal(); };
    return boton;
  }));
}

function mostrar(i, paso = 1) {
  const n = visibles.length;
  actual = (i + n) % n;
  for (let k = 0; k < n && visibles[actual].falta; k++) actual = (actual + paso + n) % n;
  const img = visor.querySelector("img");
  img.src = visibles[actual].src;
  img.alt = visibles[actual].titulo;
}

function cambiarIdioma(l) {
  idioma = l;
  const t = textos[l];
  document.documentElement.lang = l;
  document.title = t.titulo;
  document.querySelectorAll("[data-i18n]").forEach((e) => { e.textContent = t[e.dataset.i18n]; });
  document.querySelectorAll("[data-i18n-aria]").forEach((e) => e.setAttribute("aria-label", t[e.dataset.i18nAria]));
  document.querySelectorAll("[data-i18n-alt]").forEach((e) => e.setAttribute("alt", t[e.dataset.i18nAlt]));
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === l));
  try { localStorage.setItem("idioma", l); } catch (e) {}
  pintar(serieActual);
}

document.querySelectorAll("[data-lang]").forEach((b) => { b.onclick = () => cambiarIdioma(b.dataset.lang); });

document.querySelectorAll(".filtros button").forEach((b) => {
  b.onclick = () => {
    $(".filtros .activo").classList.remove("activo");
    b.classList.add("activo");
    pintar(b.dataset.serie);
  };
});

$("#cerrar").onclick = () => visor.close();
$("#anterior").onclick = () => mostrar(actual - 1, -1);
$("#siguiente").onclick = () => mostrar(actual + 1);
visor.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") mostrar(actual - 1, -1);
  if (e.key === "ArrowRight") mostrar(actual + 1);
});

$("#menu").onclick = () => {
  const abierto = $("nav").classList.toggle("abierto");
  $("#menu").setAttribute("aria-expanded", abierto);
};
$("nav").onclick = () => $("nav").classList.remove("abierto");

const aviso = $("#aviso");
aviso.addEventListener("cancel", (e) => e.preventDefault());
$("#entrar").onclick = () => aviso.close();
aviso.showModal();

$("#anio").textContent = new Date().getFullYear();
let guardado = null;
try { guardado = localStorage.getItem("idioma"); } catch (e) {}
cambiarIdioma(guardado in textos ? guardado : "es");
