/* Ficha de cada equipo (maquinaria/equipo.html?id=...) ---------------
   Usa la lista de flota.js. Los textos van por tipo de equipo, así que una
   máquina nueva en flota.js tiene ficha sin hacer nada más. Para un texto
   propio de un modelo, agrega su id en PROPIOS. */
(() => {
  const raiz = $("#ficha");
  if (!raiz) return;
  const G = "../assets/img/";

  // fotos grandes de Onell trabajando, por tipo de equipo
  const GALERIAS = {
    "Excavadora": [G + "g-excavadoras_1.webp", G + "g-excavadoras_2.webp", G + "g-excavadoras_3.webp", G + "g-excavadoras_5.webp", G + "g-excavadoras_6.webp"],
    "Retroexcavadora": [G + "g-excavadoras_1.webp", G + "g-excavadoras_2.webp", G + "g-excavadoras_3.webp", G + "g-excavadoras_5.webp", G + "g-excavadoras_6.webp"],
    "Bulldozer": [G + "g-otras_1.webp", G + "g-otras_2.jpg", G + "g-otras_3.webp", G + "g-otras_4.jpg"],
    "Cargador frontal": [G + "g-cargador_3.webp", G + "g-cargador_4.webp", G + "g-otras_iluminacion.webp"],
    "Manipulador telescópico": [G + "g-otras_5.webp"],
    "Motoniveladora": [G + "g-moto_1.webp", G + "g-moto_2.webp", G + "g-moto_3.webp", G + "g-moto_4.webp"],
    "Rodillo compactador": [G + "g-moto_1.webp", G + "g-moto_2.webp", G + "g-moto_3.webp", G + "g-moto_4.webp"],
    "Camión tolva": [G + "g-camiones_1.webp", G + "g-camiones_2.webp", G + "g-camiones_3.webp", G + "g-camiones_4.webp", G + "g-camiones_5.webp", G + "g-camiones_6.jpg"],
    "Camión aljibe": [G + "g-camiones_1.webp", G + "g-camiones_2.webp", G + "g-camiones_3.webp", G + "g-camiones_4.webp", G + "g-camiones_5.webp", G + "g-camiones_6.jpg"],
    "Camión pluma": [G + "g-camiones_1.webp", G + "g-camiones_2.webp", G + "g-camiones_3.webp", G + "g-camiones_4.webp", G + "g-camiones_5.webp", G + "g-camiones_6.jpg"],
    "Camión 3/4": [G + "g-camiones_1.webp", G + "g-camiones_2.webp", G + "g-camiones_3.webp", G + "g-camiones_4.webp", G + "g-camiones_5.webp", G + "g-camiones_6.jpg"],
    "Camión de combustible": [G + "g-camiones_1.webp", G + "g-camiones_2.webp", G + "g-camiones_3.webp", G + "g-camiones_4.webp", G + "g-camiones_5.webp", G + "g-camiones_6.jpg"],
    "Generador": [G + "g-otras_iluminacion.webp"],
    "Torre de iluminación": [G + "g-otras_iluminacion.webp"],
    "Cama baja": [G + "g-excavadoras_1.webp", G + "g-excavadoras_5.webp"],
  };

  // portada: la foto grande que mejor muestra ese equipo (misma marca o tipo).
  // Si un equipo no está aquí, la portada es su propia foto ampliada.
  const PORTADA = {
    "cat-320d": "g-excavadoras_1.webp", "cat-325dl": "g-excavadoras_2.webp", "cat-349": "g-excavadoras_2.webp",
    "sk350": "g-excavadoras_3.webp", "sk485": "g-excavadoras_3.webp",
    "cat-d8t": "g-otras_1.webp", "cat-950h": "g-cargador_3.webp", "cat-th414": "g-otras_5.webp",
    "cat-140k": "g-moto_1.webp", "nh-rg200": "g-moto_3.webp",
    "man-50480": "g-camiones_1.webp", "man-41440": "g-camiones_1.webp", "volvo-fm": "g-camiones_6.jpg",
    "vw-17220": "g-camiones_4.webp", "intl-7600": "g-camiones_3.webp", "ford-2429": "g-camiones_2.webp",
    "camabaja": "g-excavadoras_1.webp", "generador": "g-otras_iluminacion.webp", "torre": "g-otras_iluminacion.webp",
  };

  const TIPOS = {
    "Excavadora": {
      desc: "Excavadora sobre orugas para excavación masiva, carguío de camiones y trabajos de zanja en terreno duro. Es el equipo base de nuestras faenas de movimiento de tierra en minería y obras civiles.",
      usos: ["Excavación masiva y escarpe", "Carguío de camiones tolva", "Zanjas para ductos y drenes", "Encauzamiento de ríos y defensas fluviales"],
    },
    "Retroexcavadora": {
      desc: "Retroexcavadora con pala frontal y brazo trasero: un solo equipo que excava, carga y nivela. Se mueve por camino sin cama baja, ideal para obras urbanas y trabajos de menor escala.",
      usos: ["Excavaciones y zanjas menores", "Rellenos y nivelación", "Carguío de material suelto", "Despeje de terrenos y apoyo en obra"],
    },
    "Bulldozer": {
      desc: "Bulldozer de orugas para empuje de material, escarpe y apertura de caminos donde todavía no hay huella. Trabaja en pendientes y terreno de alta montaña.",
      usos: ["Apertura de caminos y accesos", "Escarpe y empuje de material", "Construcción de plataformas", "Trabajo en alta montaña"],
    },
    "Cargador frontal": {
      desc: "Cargador frontal sobre ruedas para carguío rápido de camiones, acopio y manejo de áridos. Se mueve ágil dentro de la faena entre frentes de trabajo.",
      usos: ["Carguío de camiones", "Acopio y manejo de áridos", "Limpieza de derrames", "Apoyo en plantas y canchas"],
    },
    "Manipulador telescópico": {
      desc: "Manipulador telescópico para levantar y posicionar cargas en altura o a distancia, con horquillas o accesorios según la tarea.",
      usos: ["Carga y descarga de materiales", "Posicionamiento de cargas en altura", "Apoyo en montajes", "Movimiento de pallets y estructuras"],
    },
    "Motoniveladora": {
      desc: "Motoniveladora para perfilar y nivelar caminos y plataformas con precisión. Clave en la construcción y mantención de caminos de faena y rutas públicas.",
      usos: ["Perfilado y nivelación de caminos", "Mantención de caminos mineros", "Conformación de plataformas", "Limpieza de cunetas y bermas"],
    },
    "Rodillo compactador": {
      desc: "Rodillo compactador vibratorio para compactar bases, sub-bases y rellenos. Acompaña a la motoniveladora para dejar el camino firme y parejo.",
      usos: ["Compactación de bases y rellenos", "Construcción de caminos", "Plataformas y explanadas", "Obras viales públicas y privadas"],
    },
    "Camión tolva": {
      desc: "Camión tolva para el transporte de material: tierra, áridos, estéril o escombros. Trabaja en ciclo con excavadoras y cargadores dentro y fuera de la faena.",
      usos: ["Transporte de material de excavación", "Traslado de áridos", "Retiro de escombros", "Ciclos de carguío con excavadora"],
    },
    "Camión aljibe": {
      desc: "Camión aljibe para riego de caminos y abastecimiento de agua en faena. Mantiene controlado el polvo y entrega agua para compactación.",
      usos: ["Riego y control de polvo", "Agua para compactación", "Abastecimiento en faena", "Mantención de caminos"],
    },
    "Camión pluma": {
      desc: "Camión con grúa pluma para cargar, trasladar y posicionar piezas y materiales sin depender de otro equipo de levante.",
      usos: ["Carga y descarga de piezas", "Traslado de materiales a faena", "Apoyo en montajes", "Movimiento de contenedores y estructuras menores"],
    },
    "Camión 3/4": {
      desc: "Camión 3/4 para logística liviana de la faena: herramientas, repuestos, insumos y apoyo a los equipos en terreno.",
      usos: ["Traslado de herramientas e insumos", "Apoyo logístico en faena", "Reparto de repuestos", "Servicio a equipos en terreno"],
    },
    "Camión de combustible": {
      desc: "Camión de combustible para abastecer la maquinaria directamente en el frente de trabajo, sin que los equipos tengan que salir de la faena.",
      usos: ["Abastecimiento de maquinaria en terreno", "Apoyo en faenas remotas", "Turnos continuos sin traslados", "Control de consumo por equipo"],
    },
    "Tracto camión": {
      desc: "Tracto camión para arrastre de cama baja, rampla o batea. Es la base del traslado de nuestra maquinaria pesada hasta cada faena.",
      usos: ["Arrastre de cama baja", "Traslado de maquinaria pesada", "Transporte de carga con rampla", "Arrastre de batea"],
    },
    "Cama baja": {
      desc: "Cama baja para trasladar maquinaria pesada por camino: excavadoras, bulldozer y equipos que no pueden circular por sí mismos.",
      usos: ["Traslado de excavadoras y bulldozer", "Movilización de equipos entre faenas", "Transporte de carga sobredimensionada", "Retiro de equipos al término de obra"],
    },
    "Rampla": {
      desc: "Rampla plana para transporte de carga general, estructuras y materiales de gran tamaño.",
      usos: ["Transporte de estructuras", "Carga general y materiales", "Traslado de contenedores", "Apoyo logístico de obra"],
    },
    "Batea": {
      desc: "Batea montada en tracto para el transporte de grandes volúmenes de material a granel en distancias largas.",
      usos: ["Transporte de áridos a granel", "Material de excavación en distancia", "Abastecimiento de plantas", "Retiro de estéril"],
    },
    "Generador": {
      desc: "Generador para dar energía a faenas sin conexión a la red: iluminación, herramientas y campamentos.",
      usos: ["Energía para iluminación", "Herramientas eléctricas en faena", "Apoyo a campamentos", "Respaldo ante cortes"],
    },
    "Torre de iluminación": {
      desc: "Torre de iluminación para trabajar de noche con buena visibilidad y seguridad en el frente de trabajo.",
      usos: ["Turnos nocturnos", "Iluminación de frentes de trabajo", "Seguridad en accesos y caminos", "Faenas de emergencia"],
    },
  };

  // datos de referencia por modelo (clase de peso según el fabricante)
  const PROPIOS = {
    "cat-320d": { clase: "Excavadora de unas 20 toneladas" },
    "cat-325dl": { clase: "Excavadora de unas 25 toneladas, tren de rodaje largo" },
    "cat-349": { clase: "Excavadora de unas 49 toneladas" },
    "sk350": { clase: "Excavadora de unas 35 toneladas" },
    "sk485": { clase: "Excavadora de unas 48 toneladas" },
    "cat-d8t": { clase: "Bulldozer de unas 38 toneladas" },
  };

  const params = new URLSearchParams(location.search);
  const m = porId.get(params.get("id"));
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  if (!m) {
    document.title = "Equipo no encontrado | Onell Maquinarias";
    raiz.innerHTML = `
      <div class="ficha__vacia">
        <h1>No encontramos ese equipo</h1>
        <p class="lead">Puede que ya no esté en la flota o que el enlace esté incompleto.</p>
        <a class="btn btn--cotizar" href="./#flota">Ver toda la flota</a>
      </div>`;
    return;
  }

  const nombre = m.tipo === m.modelo ? m.modelo : `${m.tipo} ${m.modelo}`; // "Cama baja", no "Cama baja Cama baja"
  const t = TIPOS[m.tipo] || { desc: `${m.tipo} disponible para arriendo con o sin operador.`, usos: [] };
  const propio = PROPIOS[m.id] || {};
  const marca = /^(Caterpillar|Kobelco|John Deere|New Holland|Volkswagen|Volvo|MAN|Ford|International|Hyundai|Random)\b/.exec(m.modelo)?.[1];
  const grande = m.foto.replace("/flota/", "/flota/grande/");
  const propiaFoto = { src: grande, alt: `${nombre} de Onell Maquinarias`, pie: "Foto del equipo" };
  const portada = PORTADA[m.id] && { src: G + PORTADA[m.id], alt: `${m.tipo} de la flota de Onell en faena`, pie: "Flota de Onell en faena" };
  const resto = (GALERIAS[m.tipo] || [])
    .filter((src) => !portada || src !== portada.src)
    .map((src, i) => ({ src, alt: `${m.cat}: equipo de Onell en faena (${i + 1})`, pie: "Flota de Onell en faena" }));
  const fotos = (portada ? [portada, propiaFoto] : [propiaFoto]).concat(resto);
  const wsp = `https://wa.me/56944313924?text=${encodeURIComponent(`Hola, quiero cotizar: ${nombre}.`)}`;
  const otros = FLOTA.filter((x) => x.cat === m.cat && x.id !== m.id);

  document.title = `${nombre} en arriendo | Onell Maquinarias`;
  const metaDesc = $('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", `${nombre} en arriendo, con o sin operador, en La Serena y la Región de Coquimbo. ${t.desc}`);

  raiz.innerHTML = `
    <nav class="migas" aria-label="Ruta">
      <a href="./">Maquinaria</a><span aria-hidden="true">/</span><a href="./#flota">Flota</a><span aria-hidden="true">/</span><span aria-current="page">${esc(m.modelo)}</span>
    </nav>

    <div class="ficha__grid">
      <div class="ficha__galeria">
        <a class="ficha__principal" href="${fotos[0].src}" data-galeria="eq" data-alt="${esc(fotos[0].alt)}">
          <img src="${fotos[0].src}" alt="${esc(fotos[0].alt)}" width="720" height="450" fetchpriority="high">
          <span class="ficha__lupa" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16l4 4M11 8.5v5M8.5 11h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>
        </a>
        <p class="ficha__pie" id="ficha-pie">${fotos[0].pie}</p>
        ${fotos.length > 1 ? `
        <ul class="ficha__minis" aria-label="Fotos">
          ${fotos.map((f, i) => `
            <li><button type="button" class="ficha__mini" data-i="${i}" aria-pressed="${i === 0}" aria-label="Ver foto ${i + 1} de ${fotos.length}">
              <img src="${f.src}" alt="" loading="lazy" width="160" height="110">
            </button></li>`).join("")}
        </ul>` : ""}
        <div hidden>${fotos.map((f) => `<a href="${f.src}" data-galeria="eq" data-alt="${esc(f.alt)}"></a>`).join("")}</div>
      </div>

      <aside class="ficha__pasos" aria-labelledby="pasos-tit">
        <h2 id="pasos-tit">Cómo se arrienda</h2>
        <ol>
          <li><strong>Pides la cotización</strong><span>Agrega este equipo y los que necesites, o escríbenos por WhatsApp.</span></li>
          <li><strong>Te respondemos</strong><span>Con disponibilidad, valor y si va con operador.</span></li>
          <li><strong>Lo llevamos a tu faena</strong><span>Coordinamos el traslado en cama baja hasta la obra.</span></li>
        </ol>
        <ul class="ficha__sellos">
          <li><b>1994</b><span>Trabajando en la región</span></li>
          <li><b>${FLOTA.length}</b><span>Equipos en la flota</span></li>
          <li><b>Norte</b><span>Coquimbo y faenas mineras</span></li>
        </ul>
      </aside>

      <div class="ficha__txt">
        <p class="ficha__tipo">${esc(m.tipo)}</p>
        <h1 class="ficha__modelo">${esc(m.modelo)}</h1>
        <p class="lead">${esc(t.desc)}</p>
        ${m.nota ? `<p class="ficha__nota">${esc(m.nota)}</p>` : ""}

        <dl class="ficha__datos">
          <div><dt>Tipo</dt><dd>${esc(m.tipo)}</dd></div>
          ${marca ? `<div><dt>Marca</dt><dd>${esc(marca)}</dd></div>` : ""}
          <div><dt>Categoría</dt><dd>${esc(m.cat)}</dd></div>
          ${propio.clase ? `<div><dt>Tamaño</dt><dd>${esc(propio.clase)}<small>Referencia del fabricante</small></dd></div>` : ""}
          <div><dt>Modalidad</dt><dd>Por hora, día o mes, con o sin operador</dd></div>
          <div><dt>Zona</dt><dd>La Serena, Región de Coquimbo y faenas del norte</dd></div>
        </dl>

        <div class="ficha__ctas">
          <button type="button" class="btn btn--cotizar ficha__add" data-id="${m.id}"></button>
          <a class="btn btn--borde" href="${wsp}" target="_blank" rel="noopener">Consultar por WhatsApp</a>
        </div>
        <p class="ficha__ayuda">Agrega este y otros equipos, y completa una sola solicitud. Te respondemos con disponibilidad y valores.</p>
      </div>
    </div>

    ${t.usos.length ? `
    <section class="ficha__usos" aria-labelledby="usos-tit">
      <h2 id="usos-tit">En qué trabaja</h2>
      <ul>${t.usos.map((u) => `<li>${esc(u)}</li>`).join("")}</ul>
    </section>` : ""}

    ${otros.length ? `
    <section class="ficha__otros" aria-labelledby="otros-tit">
      <div class="ficha__otros-head">
        <h2 id="otros-tit">Más equipos en ${esc(m.cat.toLowerCase())}</h2>
        <a class="link" href="./#flota">Ver toda la flota</a>
      </div>
      <ul class="flota">
        ${otros.map((o) => `
          <li class="equipo">
            <div class="equipo__foto"><img src="${o.foto}" alt="" loading="lazy" width="360" height="225"></div>
            <div class="equipo__txt">
              <p class="equipo__tipo">${esc(o.tipo)}</p>
              <h3 class="equipo__modelo"><a class="equipo__link" href="equipo.html?id=${o.id}">${esc(o.modelo)}</a></h3>
            </div>
          </li>`).join("")}
      </ul>
    </section>` : ""}`;

  // datos estructurados para Google (ruta y ficha del equipo)
  const abs = (u) => new URL(u, location.href).href;
  const ld = document.createElement("script");
  ld.type = "application/ld+json";
  ld.textContent = JSON.stringify([
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Maquinaria", item: abs("./") },
      { "@type": "ListItem", position: 2, name: "Flota", item: abs("./#flota") },
      { "@type": "ListItem", position: 3, name: m.modelo, item: location.href },
    ] },
    { "@context": "https://schema.org", "@type": "Product", name: nombre, category: m.cat, description: t.desc,
      image: fotos.map((f) => abs(f.src)), ...(marca ? { brand: { "@type": "Brand", name: marca } } : {}) },
  ]);
  document.head.appendChild(ld);

  // galería: las miniaturas cambian la foto principal; la principal abre el visor
  const principal = $(".ficha__principal", raiz);
  const pie = $("#ficha-pie");
  $$(".ficha__mini", raiz).forEach((b) => b.addEventListener("click", () => {
    const f = fotos[+b.dataset.i];
    const img = $("img", principal);
    img.src = f.src; img.alt = f.alt;
    principal.href = f.src; principal.dataset.alt = f.alt;
    pie.textContent = f.pie;
    $$(".ficha__mini", raiz).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    if (img.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      img.animate([{ opacity: 0.4, transform: "scale(1.02)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "cubic-bezier(0.23, 1, 0.32, 1)" });
    }
  }));

  // agregar o quitar de la cotización (la misma lista que en la flota)
  const add = $(".ficha__add", raiz);
  add.addEventListener("click", () => Cotizacion.toggle(m.id));
  Cotizacion.on((ids) => {
    const on = ids.includes(m.id);
    add.textContent = on ? "En tu cotización ✓" : "Agregar a cotización";
    add.setAttribute("aria-pressed", String(on));
  });
})();
