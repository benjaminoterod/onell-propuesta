/* Empresas Onell — comportamiento compartido.
   Datos editables (teléfonos, correos, flota) en CONFIG y en flota.js. */

// Valores por defecto. Cada formulario puede usar los suyos con
// data-whatsapp, data-correo y data-saludo (ver maquinaria/ y maestranza/).
const CONFIG = {
  whatsapp: "56944313924",            // sin "+" ni espacios
  correoMaquinaria: "contactomaquinarias@onell.cl",
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* Header: borde al hacer scroll + menú móvil ------------------------ */
(() => {
  const hdr = $(".hdr");
  if (!hdr) return;
  const onScroll = () => hdr.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const btn = $(".menu-btn");
  const menu = $("#menu-movil");
  if (!btn || !menu) return;
  const set = (open) => {
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    menu.hidden = !open;
  };
  btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => set(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
})();

/* Nav activo según la sección visible ------------------------------ */
(() => {
  const links = $$(".nav a[href^='#']");
  if (!links.length || !("IntersectionObserver" in window)) return;
  const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.removeAttribute("aria-current"));
      map.get(en.target.id)?.setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  window.addEventListener("scroll", () => {
    if (window.scrollY < 200) links.forEach((a) => a.removeAttribute("aria-current"));
  }, { passive: true });
})();

/* Cotización: equipos elegidos, guardados en el navegador -------------- */
const Cotizacion = (() => {
  const KEY = "onell-cotizacion";
  let ids = [];
  try { ids = JSON.parse(localStorage.getItem(KEY)) || []; } catch { ids = []; }
  const subs = new Set();
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch {}
    subs.forEach((fn) => fn(ids));
  };
  return {
    get: () => [...ids],
    has: (id) => ids.includes(id),
    toggle(id) { ids = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]; save(); },
    remove(id) { ids = ids.filter((x) => x !== id); save(); },
    clear() { ids = []; save(); },
    on(fn) { subs.add(fn); fn(ids); },
  };
})();

const FLOTA = window.ONELL_FLOTA || [];
const porId = new Map(FLOTA.map((m) => [m.id, m]));

/* Catálogo de flota con filtros ----------------------------------- */
(() => {
  const grid = $("#flota-grid");
  const filtros = $("#flota-filtros");
  if (!grid || !FLOTA.length) return;

  const cats = [...new Set(FLOTA.map((m) => m.cat))];
  const conteo = (c) => FLOTA.filter((m) => m.cat === c).length;

  filtros.innerHTML =
    `<button type="button" class="chip" aria-pressed="true" data-cat="">Toda la flota <span>${FLOTA.length}</span></button>` +
    cats.map((c) => `<button type="button" class="chip" aria-pressed="false" data-cat="${c}">${c} <span>${conteo(c)}</span></button>`).join("");

  grid.innerHTML = FLOTA.map((m) => `
    <li class="equipo" data-cat="${m.cat}">
      <div class="equipo__foto"><img src="${m.foto}" alt="${m.tipo} ${m.modelo}" loading="lazy" width="360" height="225"></div>
      <div class="equipo__txt">
        <p class="equipo__tipo">${m.tipo}</p>
        <h3 class="equipo__modelo">${m.modelo}</h3>
        ${m.nota ? `<p class="equipo__nota">${m.nota}</p>` : ""}
      </div>
      <button type="button" class="equipo__add" data-id="${m.id}" aria-pressed="false">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>
        <span></span>
      </button>
    </li>`).join("");

  filtros.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    $$(".chip", filtros).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const cat = b.dataset.cat;
    $$(".equipo", grid).forEach((li) => { li.hidden = !!cat && li.dataset.cat !== cat; });
  });

  grid.addEventListener("click", (e) => {
    const b = e.target.closest(".equipo__add");
    if (b) Cotizacion.toggle(b.dataset.id);
  });

  Cotizacion.on((ids) => {
    $$(".equipo__add", grid).forEach((b) => {
      const on = ids.includes(b.dataset.id);
      b.setAttribute("aria-pressed", String(on));
      $("span", b).innerHTML = on ? "En tu cotización" : 'Agregar<span class="equipo__mas"> a cotización</span>';
      b.setAttribute("aria-label", `${on ? "Quitar de" : "Agregar a"} la cotización: ${porId.get(b.dataset.id)?.modelo || ""}`);
      b.querySelector("path").setAttribute("d", on ? "M5 12.5l4.5 4.5L19 7.5" : "M12 5v14M5 12h14");
    });
  });
})();

/* Bandeja inferior con el resumen ---------------------------------- */
(() => {
  const bandeja = $("#bandeja");
  if (!bandeja) return;
  const n = $("#bandeja-n");
  const form = $("#cotizar");
  let formVisible = false;
  if (form && "IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => { formVisible = en.isIntersecting; pintar(Cotizacion.get()); }, { rootMargin: "0px 0px -20% 0px" }).observe(form);
  }
  function pintar(ids) {
    const visible = ids.length > 0 && !formVisible;
    bandeja.classList.toggle("is-on", visible);
    bandeja.setAttribute("aria-hidden", String(!visible));
    $$("a, button", bandeja).forEach((el) => (el.tabIndex = visible ? 0 : -1));
    document.body.classList.toggle("has-bandeja", visible);
    n.textContent = ids.length === 1 ? "1 equipo en tu cotización" : `${ids.length} equipos en tu cotización`;
  }
  Cotizacion.on(pintar);
})();

/* Formulario de cotización ----------------------------------------
   Cada formulario define su destino con data-whatsapp, data-correo y
   data-saludo. Los campos con data-etiqueta entran al mensaje en orden. */
(() => {
  const form = $("#form-cotizar");
  if (!form) return;
  const lista = $("#cot-lista");
  const vacio = $("#cot-vacio");
  const err = $("#cot-error");
  const destino = {
    whatsapp: form.dataset.whatsapp || CONFIG.whatsapp,
    correo: form.dataset.correo || CONFIG.correoMaquinaria,
    saludo: form.dataset.saludo || "Hola, quiero solicitar una cotización.",
  };

  if (lista) {
    Cotizacion.on((ids) => {
      vacio.hidden = ids.length > 0;
      lista.innerHTML = ids.map((id) => {
        const m = porId.get(id);
        if (!m) return "";
        return `<li><span><strong>${m.modelo}</strong> ${m.tipo}</span>
          <button type="button" data-quitar="${id}" aria-label="Quitar ${m.tipo} ${m.modelo}">Quitar</button></li>`;
      }).join("");
    });
    lista.addEventListener("click", (e) => {
      const b = e.target.closest("[data-quitar]");
      if (b) Cotizacion.remove(b.dataset.quitar);
    });
  }

  const servicios = $$("input[name='servicio']", form);
  const usaFlota = !!lista && FLOTA.length > 0;
  const equipos = () => (usaFlota ? Cotizacion.get().map((id) => porId.get(id)).filter(Boolean) : []);
  const val = (n) => (form.elements[n]?.value || "").trim();

  function mensaje() {
    const l = [destino.saludo, ""];
    const srv = servicios.filter((s) => s.checked).map((s) => s.value);
    if (srv.length) l.push(`Servicio: ${srv.join(", ")}`);
    const eq = equipos();
    if (eq.length) { l.push("Equipos:"); eq.forEach((m) => l.push(`- ${m.tipo} ${m.modelo}`)); }
    $$("[data-etiqueta]", form).forEach((el) => {
      const v = el.value.trim();
      if (v) l.push(`${el.dataset.etiqueta}: ${v}`);
    });
    if (val("detalle")) l.push("", val("detalle"));
    l.push("", `${val("nombre")}${val("empresa") ? ", " + val("empresa") : ""}`);
    if (val("telefono")) l.push(`Teléfono: ${val("telefono")}`);
    if (val("correo")) l.push(`Correo: ${val("correo")}`);
    return l.join("\n");
  }

  function valido() {
    err.hidden = true;
    const nombre = form.elements.nombre;
    const tel = form.elements.telefono;
    if (!nombre.value.trim()) { mostrarError("Escribe tu nombre para que sepamos a quién responder.", nombre); return false; }
    if (!tel.value.trim() && !val("correo")) {
      mostrarError("Deja un teléfono o un correo para enviarte la cotización.", tel); return false;
    }
    if (!equipos().length && !servicios.some((s) => s.checked) && !val("detalle")) {
      const txt = usaFlota
        ? "Elige al menos un equipo o servicio, o describe el trabajo en el detalle."
        : "Elige al menos un servicio o describe el trabajo en el detalle.";
      mostrarError(txt, servicios[0]); return false;
    }
    return true;
  }
  function mostrarError(txt, el) {
    err.textContent = txt;
    err.hidden = false;
    el?.focus();
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!valido()) return;
    const via = e.submitter?.value || "whatsapp";
    const txt = mensaje();
    if (via === "correo") {
      const asunto = "Solicitud de cotización desde onell.cl";
      location.href = `mailto:${destino.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(txt)}`;
    } else {
      window.open(`https://wa.me/${destino.whatsapp}?text=${encodeURIComponent(txt)}`, "_blank", "noopener");
    }
    $("#cot-ok").hidden = false;
  });
})();

/* Galerías de proyectos (lightbox con <dialog>) ---------------------- */
(() => {
  const dlg = $("#visor");
  if (!dlg) return;
  const img = $("img", dlg);
  const cap = $("#visor-cap");
  let fotos = [], i = 0;

  const mostrar = () => {
    const f = fotos[i];
    img.src = f.src;
    img.alt = f.alt;
    cap.textContent = fotos.length > 1 ? `${f.alt} (${i + 1} de ${fotos.length})` : f.alt;
  };
  const abrir = (grupo, idx) => {
    fotos = $$(`[data-galeria="${grupo}"]`).map((a) => ({ src: a.getAttribute("href"), alt: a.dataset.alt || $("img", a)?.alt || "" }));
    const unicos = [];
    fotos.forEach((f) => { if (!unicos.some((u) => u.src === f.src)) unicos.push(f); });
    fotos = unicos;
    i = Math.max(0, fotos.findIndex((f) => f.src === idx));
    dlg.classList.toggle("visor--uno", fotos.length < 2);
    mostrar();
    dlg.showModal();
  };
  const mover = (d) => { i = (i + d + fotos.length) % fotos.length; mostrar(); };

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-abrir-galeria]");
    if (b) {
      const primero = $(`[data-galeria="${b.dataset.abrirGaleria}"]`);
      if (primero) abrir(b.dataset.abrirGaleria, primero.getAttribute("href"));
      return;
    }
    const a = e.target.closest("[data-galeria]");
    if (!a) return;
    e.preventDefault();
    abrir(a.dataset.galeria, a.getAttribute("href"));
  });
  $("#visor-prev").addEventListener("click", () => mover(-1));
  $("#visor-next").addEventListener("click", () => mover(1));
  $("#visor-cerrar").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") mover(-1);
    if (e.key === "ArrowRight") mover(1);
  });
})();

/* Año actual en el pie -------------------------------------------- */
// Portada con video en bucle: solo se carga si el usuario no pidió reducir el movimiento.
// Elige el archivo según el ancho, se pausa fuera de pantalla y tiene botón de pausa.
(() => {
  const fig = document.querySelector("[data-hero-video]");
  if (!fig) return;
  const video = fig.querySelector("video");
  const boton = fig.querySelector(".hero__pausa");
  const reducir = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducir.matches || !video.canPlayType("video/mp4")) return;
  const ahorro = navigator.connection && navigator.connection.saveData;
  if (ahorro) return;
  const grande = window.matchMedia("(min-width: 700px)").matches && window.devicePixelRatio * fig.clientWidth > 900;
  video.src = grande ? video.dataset.srcGrande : video.dataset.srcChico;
  video.preload = "auto";
  let pausadoPorUsuario = false;
  const reproducir = () => { const p = video.play(); if (p) p.catch(() => {}); };
  video.addEventListener("playing", () => { fig.classList.add("reproduce"); boton.hidden = false; }, { once: true });
  boton.addEventListener("click", () => {
    pausadoPorUsuario = !video.paused;
    if (pausadoPorUsuario) video.pause(); else reproducir();
    boton.setAttribute("aria-pressed", String(pausadoPorUsuario));
    boton.querySelector("span").textContent = pausadoPorUsuario ? "Reanudar animación" : "Pausar animación";
  });
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { if (!pausadoPorUsuario) reproducir(); } else video.pause();
  }, { threshold: 0.15 }).observe(fig);
  reducir.addEventListener("change", (e) => { if (e.matches) { video.pause(); fig.classList.remove("reproduce"); boton.hidden = true; } });
})();

$$("[data-anio]").forEach((el) => (el.textContent = new Date().getFullYear()));
