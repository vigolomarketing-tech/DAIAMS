// CONFIG — Daiams Muebles (demo Vigolo Web Studio)
// Todo el contenido editable vive acá. Lo marcado PENDIENTE CLIENTE hay que confirmarlo.

const CONFIG = {
  negocio: {
    nombre: "Daiams Muebles",
    rubro: "Camas box directo de fábrica",
    localidad: "Libertad, Merlo",
    eslogan: "Calidad, diseño y durabilidad",
  },

  contacto: {
    whatsapp: "5491179044260", // WhatsApp Business del perfil. PENDIENTE CLIENTE: el flyer dice 11 3762-5296, confirmar cuál usar
    mensajeWhatsapp: "¡Hola Daniel! Vi tu web y quería consultar por una cama box.",
    telefono: "+54 9 11 7904-4260",
    email: "mueblesdaiams@gmail.com",
    instagram: "https://instagram.com/mueblesdaiams",
    instagramUser: "@mueblesdaiams",
    facebook: "https://facebook.com/DaiamsMuebles",
    direccion: "Warnes 155, Libertad, Merlo, Buenos Aires",
    mapsEmbed: "https://www.google.com/maps?q=Warnes+155%2C+Libertad%2C+Buenos+Aires%2C+Argentina&output=embed",
    mapsLink: "https://www.google.com/maps/search/?api=1&query=Warnes+155%2C+Libertad%2C+Buenos+Aires%2C+Argentina",
    horarios: "Por WhatsApp, las 24 horas, todos los días",
  },

  seo: {
    titulo: "Camas box con cajones en Merlo | Daiams Muebles",
    descripcion: "Camas box con cajones, bauleras y zapatero, directo de fábrica en Merlo. Todas las medidas y 6 cuotas sin interés. Pedí tu presupuesto por WhatsApp.",
    url: "https://daiamsmuebles.com.ar", // PENDIENTE CLIENTE: dominio
  },

  // Cada cama se dibuja en 3D con js/mueble3d.js (campo "modelo"). Precios del flyer "Promo cama box".
  productos: [
    {
      id: "baulera-6-cajones",
      modelo: "baulera6",
      nombre: "Cama box con baulera central",
      subtitulo: "Baulera central + 6 cajones",
      etiqueta: "Promo",
      precio: 300000,
      medidas: [120, 130, 140, 150, 160],
      alto: 36,
      descripcion: "Guardado de sobra: una baulera central grande para frazadas y almohadones, y seis cajones a los costados para toda la ropa.",
      caracteristicas: [
        ["Baulera central", "Se abre levantando la tapa"],
        ["6 cajones", "Tres de cada lado"],
        ["Directo de fábrica", "Sin intermediarios"],
        ["Todas las medidas", "De 1,20 a 1,60 × 1,90 m"],
      ],
      acciones: [{ label: "Abrir cajones", clase: "open" }, { label: "Abrir baulera", clase: "lids" }],
    },
    {
      id: "tapa-reforzada",
      modelo: "tapa",
      nombre: "Cama box tapa reforzada",
      subtitulo: "Tapa reforzada + 6 cajones",
      etiqueta: "La más baja · 30 cm",
      precio: 280000,
      medidas: [120, 130, 140, 150, 160],
      alto: 30,
      descripcion: "Una base firme y baja, de 30 cm de alto, con tapa reforzada y seis cajones amplios para guardar sin que se note.",
      caracteristicas: [
        ["Tapa reforzada", "Base firme para tu colchón"],
        ["6 cajones", "Tres de cada lado"],
        ["30 cm de alto", "Ideal si querés una cama bien baja"],
        ["Todas las medidas", "De 1,20 a 1,60 × 1,90 m"],
      ],
      acciones: [{ label: "Abrir cajones", clase: "open" }],
    },
    {
      id: "baulera-4-cajones-zapatero",
      modelo: "baulera4z",
      nombre: "Cama box con zapatero",
      subtitulo: "Baulera central + 4 cajones + zapatero frontal",
      etiqueta: "Con zapatero",
      precio: 320000,
      medidas: [120, 130, 140, 150, 160],
      alto: 36,
      descripcion: "Además de la baulera y los cajones, suma un zapatero frontal a los pies de la cama: calzado a mano y el dormitorio ordenado.",
      caracteristicas: [
        ["Baulera central", "Se abre levantando la tapa"],
        ["4 cajones", "Dos de cada lado"],
        ["Zapatero frontal", "Estantes abiertos a los pies de la cama"],
        ["Todas las medidas", "De 1,20 a 1,60 × 1,90 m"],
      ],
      acciones: [{ label: "Abrir cajones", clase: "open" }, { label: "Abrir baulera", clase: "lids" }],
    },
    {
      id: "2-bauleras-8-cajones",
      modelo: "bauleras8z",
      nombre: "Cama box full guardado",
      subtitulo: "2 bauleras + 8 cajones + zapatero frontal",
      etiqueta: "La más completa",
      precio: 375000,
      medidas: [120, 130, 140, 150, 160],
      alto: 38,
      descripcion: "La más completa: dos bauleras, ocho cajones y zapatero frontal. Para guardar todo lo del dormitorio.",
      caracteristicas: [
        ["2 bauleras", "Dos tapas independientes"],
        ["8 cajones", "Cuatro de cada lado"],
        ["Zapatero frontal", "Estantes abiertos a los pies de la cama"],
        ["Todas las medidas", "De 1,20 a 1,60 × 1,90 m"],
      ],
      acciones: [{ label: "Abrir cajones", clase: "open" }, { label: "Abrir bauleras", clase: "lids" }],
    },
    {
      id: "una-plaza",
      modelo: "unaplaza",
      nombre: "Cama box de una plaza",
      subtitulo: "3 cajones de un lado + baulera",
      etiqueta: "Una plaza",
      precio: 260000, // catálogo de WhatsApp. PENDIENTE CLIENTE: confirmar detalle (la descripción del catálogo está cortada)
      medidas: [80, 90, 100],
      alto: 36,
      descripcion: "Para el cuarto de los chicos o el de huéspedes: tres cajones de un lado y una baulera para aprovechar cada centímetro.",
      caracteristicas: [
        ["3 cajones", "Todos del mismo lado"],
        ["Baulera", "Se abre levantando la tapa"],
        ["Medidas de una plaza", "0,80, 0,90 o 1,00 × 1,90 m"],
        ["Directo de fábrica", "Sin intermediarios"],
      ],
      acciones: [{ label: "Abrir cajones", clase: "open" }, { label: "Abrir baulera", clase: "lids" }],
    },
  ],

  // Otros modelos del catálogo de WhatsApp. PENDIENTE CLIENTE: completar los detalles que figuran cortados.
  otros: [
    { id: "o-zapatero-una-plaza", titulo: "Cama box 0,80 / 0,90 / 1,00 × 1,90", detalle: "2 cajones grandes y zapatero", precio: 340000 },
    { id: "o-bicolor", titulo: "Cama box 1,20 a 1,60 × 1,90", detalle: "6 u 8 cajones + 2 bauleras", precio: 395000 },
    { id: "o-sin-detalle", titulo: "Cama box 1,20 a 1,60 × 1,90", detalle: "Consultá por el detalle de este modelo", precio: 365000 },
    { id: "o-premium", titulo: "Línea Premium", detalle: "Estructura en MDF (detalle completo por WhatsApp)", precio: 485000, precioAntes: 520000, etiqueta: "Oferta" },
  ],

  // Fotos reales (del flyer). Se pueden cambiar desde admin.html
  fotos: [
    { src: "img/foto-baulera-6-cajones.webp", titulo: "Baulera central + 6 cajones", alt: "Cama box blanca con baulera central abierta y cajones a los costados", ancho: 520, alto: 287 },
    { src: "img/foto-tapa-reforzada.webp", titulo: "Tapa reforzada + 6 cajones", alt: "Cama box blanca de 30 cm de alto con tapa reforzada sobre piso de parquet", ancho: 520, alto: 287 },
    { src: "img/foto-baulera-4-cajones-zapatero.webp", titulo: "Baulera + 4 cajones + zapatero frontal", alt: "Cama box con baulera, cajones laterales y zapatero abierto a los pies", ancho: 520, alto: 238 },
    { src: "img/foto-2-bauleras-8-cajones.webp", titulo: "2 bauleras + 8 cajones + zapatero", alt: "Cama box con dos bauleras abiertas, ocho cajones y zapatero frontal", ancho: 520, alto: 238 },
  ],

  ventajas: [
    { titulo: "Directo de fábrica", texto: "Sin intermediarios: le comprás al que fabrica la cama." },
    { titulo: "Guardado de verdad", texto: "Cajones, bauleras y zapatero frontal para aprovechar cada rincón." },
    { titulo: "Todas las medidas", texto: "Desde una plaza (0,80 m) hasta 1,60 × 1,90 m." },
    { titulo: "Pagás como te convenga", texto: "Promo en efectivo o transferencia, o 6 cuotas sin interés con tarjeta." },
  ],

  pasos: [
    { titulo: "Elegí tu modelo", texto: "Mirá las camas en 3D, elegí la medida y cuántos cajones querés." },
    { titulo: "Escribinos por WhatsApp", texto: "Te pasamos presupuesto, plazos y el costo del envío." },
    { titulo: "Recibila en tu casa", texto: "Fabricamos tu cama box y te cotizamos el envío a domicilio." },
  ],

  resenas: [
    // PENDIENTE CLIENTE: sumar reseñas reales de clientes (Google o Instagram)
  ],
};
