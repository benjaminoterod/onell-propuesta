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
  // un clic fuera del menú lo cierra
  document.addEventListener("click", (e) => {
    if (btn.getAttribute("aria-expanded") === "true" && !menu.contains(e.target) && !btn.contains(e.target)) set(false);
  });
})();

/* Flecha para volver ----------------------------------------------
   Aparece al llegar desde otra página del sitio o al saltar a una sección.
   Devuelve a donde estabas; si la página se abrió directo, lleva al inicio. */
(() => {
  const btn = $(".atras");
  if (!btn) return;
  const inicio = new URL($(".marca")?.getAttribute("href") || "./", location.href);
  const esInicio = new URL("./", inicio).pathname === new URL("./", location.href).pathname;
  let interno = false;
  try {
    const ref = new URL(document.referrer);
    interno = ref.origin === location.origin && ref.pathname.startsWith(new URL("./", inicio).pathname) && ref.href !== location.href;
  } catch (e) { /* sin referente */ }
  let pasos = 0; // saltos a secciones hechos en esta página
  const pintar = () => { btn.hidden = !(pasos > 0 || interno || !esInicio); };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href^='#']");
    if (a && a.getAttribute("href") !== location.hash) { pasos++; requestAnimationFrame(pintar); }
  });
  btn.addEventListener("click", () => {
    if (pasos > 0) { pasos--; history.back(); }
    else if (interno) history.back();
    else location.href = inicio.href;
    requestAnimationFrame(pintar);
  });
  pintar();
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
        <h3 class="equipo__modelo"><a class="equipo__link" href="equipo.html?id=${m.id}">${m.modelo}</a></h3>
        <p class="equipo__ver" aria-hidden="true">Ver ficha</p>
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
// Portada de Maquinaria: la flota sale del galpón mientras se baja, y el título aparece palabra por palabra.
// Hay dos secuencias: panorámica (w, 1280×720) y vertical para celulares (h, 540×960).
// Sin JS, sin AVIF, con "reducir movimiento" o con ahorro de datos queda la imagen fija del final y todo el texto visible.
(() => {
  const sec = document.querySelector("[data-cine]");
  if (!sec) return;
  const reducir = window.matchMedia("(prefers-reduced-motion: reduce)");
  const ahorro = navigator.connection && navigator.connection.saveData;
  if (reducir.matches || ahorro) return;

  const N = 131;                 // cuadros por secuencia
  const RUTA = sec.dataset.ruta || "assets/escena/";
  const FIN_ANIM = 0.86;         // la animación termina antes del final del recorrido y queda quieta un momento
  const escena = sec.querySelector(".cine__escena");
  const canvas = sec.querySelector(".cine__lienzo");
  const ctx = canvas.getContext("2d");
  const pista = sec.querySelector(".cine__pista");
  const titulo = sec.querySelector(".cine__tit");
  const abajo = sec.querySelector(".cine__abajo");
  const raiz = document.documentElement;

  const soportaAvif = () => new Promise((ok) => {
    const img = new Image();
    img.onload = () => ok(img.width > 0);
    img.onerror = () => ok(false);
    img.src = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgANogQEAwgMg8f8D///8WfhwB8+ErK42A=";
  });

  soportaAvif().then((avif) => {
    if (!avif) return; // sin AVIF: queda la imagen fija y el texto completo
    raiz.classList.add("cine-activo");

    // el título se parte en palabras; los lectores de pantalla leen la frase completa
    const frase = titulo.textContent.trim();
    titulo.setAttribute("aria-label", frase);
    titulo.innerHTML = frase.split(/\s+/).map((p) => '<span class="p" aria-hidden="true">' + p + "</span>").join(" ");
    const spans = Array.from(titulo.querySelectorAll(".p"));

    const vertical = window.matchMedia("(max-aspect-ratio: 1/1)");
    let serie = vertical.matches ? "h" : "w";
    let cuadros = new Array(N);
    let actual = 0, objetivo = 0, dibujado = -1, visible = true, generacion = 0;

    // primero cuadros repartidos en toda la animación, después los intermedios
    function ordenCarga() {
      const orden = [], visto = new Set();
      for (let salto = 32; salto >= 1; salto /= 2) {
        for (let i = 0; i < N; i += salto) if (!visto.has(i)) { visto.add(i); orden.push(i); }
        if (!visto.has(N - 1)) { visto.add(N - 1); orden.push(N - 1); }
      }
      return orden;
    }

    function cargarSerie() {
      const gen = ++generacion, orden = ordenCarga(), lista = new Array(N);
      cuadros = lista;
      let siguiente = 0;
      const uno = () => {
        if (gen !== generacion || siguiente >= orden.length) return;
        const i = orden[siguiente++], img = new Image();
        img.decoding = "async";
        img.onload = () => {
          if (gen !== generacion) return;
          lista[i] = img;
          if (i === 0) { ajustar(); raiz.classList.add("cine-listo"); }
          dibujado = -1;
          uno();
        };
        img.onerror = uno;
        img.src = RUTA + serie + String(i).padStart(3, "0") + ".avif";
      };
      for (let k = 0; k < 6; k++) uno();
    }

    function cercano(i) {
      for (let d = 0; d < N; d++) {
        if (i - d >= 0 && cuadros[i - d]) return cuadros[i - d];
        if (i + d < N && cuadros[i + d]) return cuadros[i + d];
      }
      return null;
    }

    function ajustar() {
      const r = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
      dibujado = -1;
    }

    // como object-fit: cover; en la panorámica el foco va un poco a la derecha, donde está el galpón
    function pintar(img, alfa) {
      const cw = canvas.width, ch = canvas.height;
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * s, h = img.naturalHeight * s;
      ctx.globalAlpha = alfa;
      ctx.drawImage(img, (cw - w) * (serie === "w" ? 0.55 : 0.5), (ch - h) / 2, w, h);
    }

    // entre dos cuadros se funde uno sobre el otro: el movimiento se ve continuo
    function dibujar(f) {
      const a = Math.floor(f), b = Math.min(N - 1, a + 1), t = f - a;
      const ia = cercano(a);
      if (!ia) return;
      pintar(ia, 1);
      if (t > 0.02 && cuadros[b] && cuadros[b] !== ia) pintar(cuadros[b], t);
      ctx.globalAlpha = 1;
    }

    const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

    function medir() {
      const arriba = parseFloat(getComputedStyle(escena).top) || 0;
      const recorrido = Math.max(1, sec.offsetHeight - escena.offsetHeight);
      const progreso = Math.min(1, Math.max(0, (arriba - sec.getBoundingClientRect().top) / recorrido));
      objetivo = Math.min(1, progreso / FIN_ANIM) * (N - 1);
      pista.classList.toggle("oculta", progreso > 0.02);
      // cada palabra del título se enciende a su turno entre el 3 % y el 50 % del recorrido
      spans.forEach((s, i) => {
        const ini = 0.03 + (i / spans.length) * 0.4;
        s.style.setProperty("--o", (0.22 + 0.78 * suave(ini, ini + 0.08, progreso)).toFixed(3));
      });
      const oa = suave(0.5, 0.64, progreso);
      abajo.style.setProperty("--o-abajo", oa.toFixed(3));
      abajo.toggleAttribute("data-oculto", oa < 0.01);
    }

    function bucle() {
      if (!visible) return;
      actual += (objetivo - actual) * 0.18;
      if (Math.abs(objetivo - actual) < 0.01) actual = objetivo;
      if (Math.abs(actual - dibujado) > 0.004) { dibujar(actual); dibujado = actual; }
      requestAnimationFrame(bucle);
    }

    cargarSerie();
    medir();
    window.addEventListener("scroll", medir, { passive: true });
    window.addEventListener("resize", () => { ajustar(); medir(); });
    vertical.addEventListener("change", (e) => { serie = e.matches ? "h" : "w"; cargarSerie(); });
    new IntersectionObserver(([e]) => {
      const antes = visible;
      visible = e.isIntersecting;
      if (visible && !antes) requestAnimationFrame(bucle);
    }).observe(sec);
    requestAnimationFrame(bucle);
  });
})();

/* Movimiento al hacer scroll -------------------------------------------
   - Bloques que aparecen al entrar en pantalla, escalonados según llegan.
   - Fotos que se descubren, cinta reflectante que se tiende.
   - Cifras que cuentan hasta su valor (los años quedan fijos).
   - Barra de avance de lectura bajo el encabezado.
   Solo se marca lo que está bajo el pliegue: nada parpadea al cargar, y sin JS
   o con "reducir movimiento" todo queda visible y quieto. */
(() => {
  const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // barra de avance (también con movimiento reducido: no desplaza nada, solo indica)
  const hdr = $(".hdr");
  if (hdr) {
    const barra = document.createElement("span");
    barra.className = "hdr__avance";
    barra.setAttribute("aria-hidden", "true");
    (hdr.querySelector(".hdr__in") || hdr).appendChild(barra);
    let pendiente = false;
    const pintar = () => {
      pendiente = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      barra.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : 0) + ")";
    };
    window.addEventListener("scroll", () => { if (!pendiente) { pendiente = true; requestAnimationFrame(pintar); } }, { passive: true });
    pintar();
  }

  if (quieto || !("IntersectionObserver" in window)) return;

  const BLOQUES = [
    ".sec-head > *", ".servicios__head > *", ".srv", ".equipo", ".chip",
    ".proy__txt > *", ".valores > *", ".empresa > *:not(.valores)", ".trabaja > *",
    ".cotizar__grid > *", ".capa", ".acc", ".obra__txt",
    ".hechos > div", ".cine__despues > .lead", ".pie__grid > *",
  ].join(",");
  const FOTOS = ".proy__fotos a, .obra__foto, .panorama";

  const bajoPliegue = (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92;

  // terminada la entrada se quitan las clases, para que el hover y otros efectos respondan al instante
  // en las fotos la transición que termina última es la de la imagen (transform)
  const limpiar = (el, a, b) => {
    const foto = a === "rv-foto";
    const fin = (e) => {
      if (foto ? !(e.target.tagName === "IMG" && e.propertyName === "transform") : e.target !== el) return;
      el.removeEventListener("transitionend", fin);
      el.classList.remove(a);
      el.classList.remove(b);
      el.style.removeProperty("--rv-d");
    };
    el.addEventListener("transitionend", fin);
  };

  const io = new IntersectionObserver((entradas) => {
    // las que entran juntas (una fila de tarjetas, por ejemplo) se escalonan
    let n = 0;
    entradas.filter((e) => e.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
      .forEach((e) => {
        const el = e.target;
        el.style.setProperty("--rv-d", Math.min(n++, 6) * 70 + "ms");
        el.classList.add("visto");
        if (el.classList.contains("rv-foto")) limpiar(el, "rv-foto", "visto");
        else if (el.classList.contains("rv")) limpiar(el, "rv", "visto");
        io.unobserve(el);
      });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  const marcar = (sel, clase) => $$(sel).forEach((el) => {
    if (el.closest(".entra, .cine") || el.classList.contains(clase) || !bajoPliegue(el)) return;
    el.classList.add(clase);
    io.observe(el);
  });
  marcar(FOTOS, "rv-foto");
  marcar(BLOQUES, "rv");
  marcar(".sec .cinta", "rv-cinta");

  // cifras que cuentan: solo el primer número de cada una; los años (1900 a 2100) no se animan
  const fmt = new Intl.NumberFormat("es-CL");
  const contador = new IntersectionObserver((entradas) => entradas.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    contador.unobserve(el);
    const t0 = performance.now(), dur = 1400;
    const paso = (t) => {
      const k = Math.min(1, (t - t0) / dur), v = 1 - Math.pow(1 - k, 4);
      el._nodo.nodeValue = el._pre + fmt.format(Math.round(el._fin * v)) + el._post;
      if (k < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }), { threshold: 0.6 });
  $$(".hechos dd, .capa__cifra").forEach((el) => {
    const nodo = Array.from(el.childNodes).find((n) => n.nodeType === 3 && /\d/.test(n.nodeValue));
    if (!nodo || !bajoPliegue(el)) return;
    const m = nodo.nodeValue.match(/^(\D*)([\d.]+)([\s\S]*)$/);
    if (!m) return;
    const fin = parseInt(m[2].replace(/\./g, ""), 10);
    if (!fin || (fin > 1900 && fin < 2100)) return;
    el.style.minWidth = el.getBoundingClientRect().width + "px"; // el ancho no salta mientras cuenta
    el._nodo = nodo; el._fin = fin; el._pre = m[1]; el._post = m[3];
    nodo.nodeValue = m[1] + "0" + m[3];
    contador.observe(el);
  });

  // al filtrar la flota, las tarjetas que quedan entran en cascada corta
  const filtros = $("#flota-filtros");
  if (filtros && Element.prototype.animate) {
    filtros.addEventListener("click", (e) => {
      if (!e.target.closest(".chip")) return;
      requestAnimationFrame(() => {
        $$("#flota-grid .equipo:not([hidden])").slice(0, 16).forEach((li, i) => {
          li.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }],
            { duration: 320, delay: i * 28, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "backwards" });
        });
      });
    });
  }
})();

$$("[data-anio]").forEach((el) => (el.textContent = new Date().getFullYear()));

// Clientes: la lista se duplica para que la cinta pase sin cortes (la copia no se lee dos veces)
(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  $$(".clientes__in > ul").forEach((ul) => {
    const cinta = document.createElement("div");
    cinta.className = "clientes__cinta";
    const pista = document.createElement("div");
    pista.className = "clientes__pista";
    ul.replaceWith(cinta);
    cinta.append(pista);
    const copia = ul.cloneNode(true);
    copia.setAttribute("aria-hidden", "true");
    copia.querySelectorAll("img").forEach((i) => (i.alt = ""));
    pista.append(ul, copia);
  });
})();
