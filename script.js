
/* ============ AQUI CAMBIO CANTIDADES DE FOTOS POR SECCION ============*/ 

const cantidad = { piel: 8, floral: 7, eros: 7 };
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
    "frase.eros": "Encaje, Transparencia y fruta.",
    "sobre.titulo": "Sobre mí",
    "sobre.alt": "Retrato de la fotógrafa",
    "sobre.p1": "Yaritza Manosalva es artista multidisciplinaria originaria de Chile. Fotógrafa autodidacta desde los 13 años.",
    "sobre.p2": "Orquídea Escarlata es un alter ego que nace a sus 16 gracias a bases artísticas sólidas formadas en su primera infancia, como la danza y la pintura, mezcladas con fuertes experiencias personales que la llevaron a descubrir cualidades terapéuticas en la fotografía. A medida que fue creciendo, su sensibilidad, convicciones y lenguaje visual fueron entrelazándose con ideales considerados tabúes para la sociedad de ese entonces.",
    "sobre.p3": "Seducida por lo tabú, ahondó, estudió y desarrolló un discurso sobre cómo el desnudo y el erotismo podían tener tintes sanadores con la autoimagen.",
    "sobre.p4": "El día de hoy Yaritza (Orquídea Escarlata) comparte este discurso con el mundo a través del lenguaje fotográfico del boudoir y el desnudo artístico, ayudando a las personas a ver otras formas de percibirse a sí mismas. De reconectar con el amor, el deseo, la sensualidad y la sexualidad que el día de hoy se sienten tan perdidas.",
    "sobre.exh": "Exhibiciones",
    "sobre.pub": "Publicaciones online",
    "exh.1": "Amour amor Festival – Fundación Veta, Santiago, Chile.",
    "pub.1": "Jaded Magazine Vol. 1 Issue n9, USA.",
    "pub.2": "Entrevista, portal web NudiztART, Chile.",
    "pub.3": "Revista NudiztART Vol. 5 Issue n4, Chile.",
    "pub.4": "Artells Magazine Volume 2674, Rusia.",
    "pub.5": "MALVIE, portal web de revista francesa, Francia.",
    "pub.6": "La Dolce magazine Vol. 2, España.",
    "pub.7": "Pierced magazine Issue n10, México.",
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
    "frase.eros": "Lace, Sheer and Fruit.",
    "sobre.titulo": "About me",
    "sobre.alt": "Portrait of the photographer",
    "sobre.p1": "Yaritza Manosalva is a multidisciplinary artist from Chile. She has been a self-taught photographer since the age of 13.",
    "sobre.p2": "Orquídea Escarlata is an alter ego born when she was 16, built on a solid artistic foundation formed in early childhood through dance and painting, combined with intense personal experiences that led her to discover the therapeutic qualities of photography. As her sensitivity grew, her convictions and visual language became intertwined with ideals that society at the time considered taboo.",
    "sobre.p3": "Drawn to the taboo, she delved deeper, studied, and developed a discourse on how nudity and eroticism can have a healing effect on self-image.",
    "sobre.p4": "Today, Yaritza (Orquídea Escarlata) shares this discourse with the world through the photographic language of boudoir and artistic nude, helping people see other ways of perceiving themselves. A way of reconnecting with the love, desire, sensuality and sexuality that feel so lost today.",
    "sobre.exh": "Exhibitions",
    "sobre.pub": "Online publications",
    "exh.1": "Amour amor Festival – Fundación Veta, Santiago, Chile.",
    "pub.1": "Jaded Magazine Vol. 1 Issue n9, USA.",
    "pub.2": "Interview, NudiztART web portal, Chile.",
    "pub.3": "NudiztART Magazine Vol. 5 Issue n4, Chile.",
    "pub.4": "Artells Magazine Volume 2674, Russia.",
    "pub.5": "MALVIE, French magazine web portal, France.",
    "pub.6": "La Dolce magazine Vol. 2, Spain.",
    "pub.7": "Pierced magazine Issue n10, Mexico.",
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
