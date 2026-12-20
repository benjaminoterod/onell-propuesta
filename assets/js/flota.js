/* Flota de Onell Maquinarias.
   Para agregar o quitar un equipo, edita esta lista: el catálogo, los filtros
   y el cotizador se actualizan solos. Fotos en assets/img/flota/. */
(() => {
  const F = "../assets/img/flota/";
  window.ONELL_FLOTA = [
    // Excavadoras y retroexcavadoras
    { id: "cat-320d",  cat: "Excavadoras", tipo: "Excavadora",      modelo: "Caterpillar 320D",  foto: F + "caterpillar_320d.jpg" },
    { id: "cat-325dl", cat: "Excavadoras", tipo: "Excavadora",      modelo: "Caterpillar 325DL", foto: F + "caterpillar_325dl.jpg" },
    { id: "cat-349",   cat: "Excavadoras", tipo: "Excavadora",      modelo: "Caterpillar 349",   foto: F + "caterpillar_349e.jpg" },
    { id: "sk350",     cat: "Excavadoras", tipo: "Excavadora",      modelo: "Kobelco SK350",     foto: F + "sk350.jpg" },
    { id: "sk485",     cat: "Excavadoras", tipo: "Excavadora",      modelo: "Kobelco SK485",     foto: F + "sk485.jpg" },
    { id: "cat-416e",  cat: "Excavadoras", tipo: "Retroexcavadora", modelo: "Caterpillar 416E",  foto: F + "caterpillar_416e.jpg" },
    { id: "jd-310j",   cat: "Excavadoras", tipo: "Retroexcavadora", modelo: "John Deere 310J",   foto: F + "deere310.jpg" },

    // Movimiento y nivelación
    { id: "cat-d8t",   cat: "Bulldozer y cargadores", tipo: "Bulldozer",       modelo: "Caterpillar D8T",  foto: F + "d8t.jpg" },
    { id: "cat-950h",  cat: "Bulldozer y cargadores", tipo: "Cargador frontal", modelo: "Caterpillar 950H", foto: F + "950h.jpg" },
    { id: "cat-th414", cat: "Bulldozer y cargadores", tipo: "Manipulador telescópico", modelo: "Caterpillar TH414", foto: F + "th414c.jpg" },
    { id: "cat-140k",  cat: "Motoniveladoras y rodillos", tipo: "Motoniveladora", modelo: "Caterpillar 140K", foto: F + "1400k.jpg" },
    { id: "nh-rg200",  cat: "Motoniveladoras y rodillos", tipo: "Motoniveladora", modelo: "New Holland RG200", foto: F + "rg200.jpg" },
    { id: "cat-cs533e", cat: "Motoniveladoras y rodillos", tipo: "Rodillo compactador", modelo: "Caterpillar CS533E", foto: F + "533.jpg" },

    // Camiones
    { id: "vw-31260",  cat: "Camiones", tipo: "Camión tolva",   modelo: "Volkswagen 31.260",   foto: F + "31260.jpg" },
    { id: "vw-31320",  cat: "Camiones", tipo: "Camión tolva",   modelo: "Volkswagen 31.320",   foto: F + "31320.jpg" },
    { id: "vw-31330",  cat: "Camiones", tipo: "Camión tolva",   modelo: "Volkswagen 31.330",   foto: F + "31330.jpg" },
    { id: "volvo-fm",  cat: "Camiones", tipo: "Camión tolva",   modelo: "Volvo FM 8x4",        foto: F + "volvo.jpg" },
    { id: "man-50480", cat: "Camiones", tipo: "Camión tolva",   modelo: "MAN TGS 50.480",      foto: F + "man50480.jpg" },
    { id: "man-41440", cat: "Camiones", tipo: "Camión tolva",   modelo: "MAN TGS 41.440",      foto: F + "man41440.jpg" },
    { id: "vw-17220",  cat: "Camiones", tipo: "Camión pluma",   modelo: "Volkswagen Worker 17.220", foto: F + "17220.jpg" },
    { id: "vw-9150",   cat: "Camiones", tipo: "Camión 3/4",     modelo: "Volkswagen Worker 9.150",  foto: F + "9150.jpg" },
    { id: "vw-11180",  cat: "Camiones", tipo: "Camión 3/4",     modelo: "Volkswagen Delivery 11.180", foto: F + "11180.jpg" },
    { id: "ford-1722", cat: "Camiones", tipo: "Camión aljibe",  modelo: "Ford Cargo 1722",     foto: F + "1722.jpg" },
    { id: "vw-31320a", cat: "Camiones", tipo: "Camión aljibe",  modelo: "Volkswagen 31.320",   foto: F + "31320agua.jpg" },
    { id: "intl-7600", cat: "Camiones", tipo: "Camión aljibe",  modelo: "International 7600",  foto: F + "aljibeinternational.jpg" },
    { id: "hy-hd78",   cat: "Camiones", tipo: "Camión de combustible", modelo: "Hyundai HD78",  foto: F + "petroleohyundai.jpg" },
    { id: "ford-2429", cat: "Camiones", tipo: "Camión de combustible", modelo: "Ford Cargo 2429", foto: F + "ford2429combustible.jpg" },
    { id: "ford-916",  cat: "Camiones", tipo: "Camión de combustible", modelo: "Ford Cargo 916",  foto: F + "ford916.jpg" },

    // Transporte de equipos
    { id: "intl-9200", cat: "Transporte", tipo: "Tracto camión", modelo: "International 9200", foto: F + "9200.jpg" },
    { id: "camabaja",  cat: "Transporte", tipo: "Cama baja",     modelo: "Cama baja",          foto: F + "camabaja.jpg", nota: "Traslado de maquinaria pesada" },
    { id: "rampla",    cat: "Transporte", tipo: "Rampla",        modelo: "Rampla",             foto: F + "rampla.jpg" },
    { id: "batea",     cat: "Transporte", tipo: "Batea",         modelo: "Random DPLS-70",     foto: F + "batea.jpg", nota: "Montada en tracto" },

    // Energía e iluminación
    { id: "generador", cat: "Iluminación", tipo: "Generador",           modelo: "Generador D44",      foto: F + "generador.jpg" },
    { id: "torre",     cat: "Iluminación", tipo: "Torre de iluminación", modelo: "Torre de iluminación", foto: F + "torre.jpg", nota: "Para turnos nocturnos en faena" },
  ];
})();
