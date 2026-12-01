const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const C = CONFIG.contacto;
const peso = (n) => "$ " + n.toLocaleString("es-AR");
const wa = (t) => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`;
const etiquetaCorta = (p) => { const t = p.nombre.replace("Cama box ", ""); return t[0].toUpperCase() + t.slice(1); };
const medida = (cm) => (cm / 100).toFixed(2).replace(".", ",");

// Precios, visibilidad y fotos editables desde admin.html (demo: se guardan en el navegador)
const leer = (k) => { try { return JSON.parse(localStorage.getItem(k) || "{}"); } catch (e) { return {}; } };
const ov = leer("dm_admin"), fotosOv = leer("dm_fotos");
const conOv = (p) => ({ ...p, ...(ov[p.id] || {}) });
const PRODS = CONFIG.productos.map(conOv).filter((p) => p.activo !== false);
const OTROS = CONFIG.otros.map(conOv).filter((p) => p.activo !== false);
const FOTOS = CONFIG.fotos.map((f, i) => ({ ...f, src: fotosOv[i] || f.src }));
const msgProducto = (p, cm) =>
  `¡Hola Daniel! Vi tu web y quiero consultar por:\n• ${p.nombre} (${p.subtitulo})${cm ? ` — colchón ${medida(cm)} × 1,90` : ""} — ${peso(p.precio)}\n¿Tenés disponibilidad y plazo de entrega?`;

// Enlaces y textos desde CONFIG
$$("[data-wa]").forEach((a) => { a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-cfg]").forEach((e) => (e.textContent = C[e.dataset.cfg]));
$("#igLink").href = C.instagram;
$("#mailLink").href = "mailto:" + C.email;
$("#mapsLink").href = C.mapsLink;
$("#mapa").src = C.mapsEmbed;
$("#anio").textContent = new Date().getFullYear();

// Cinta
const cinta = ["Directo de fábrica", "Calidad", "Diseño", "Durabilidad", "Cajones y bauleras", "6 cuotas sin interés", "Envíos: los cotizamos"];
$("#ribbon").innerHTML = [...cinta, ...cinta, ...cinta].map((t) => `<span>${t}</span>`).join("");

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Hero: la cama abre y cierra cajones y bauleras sola
const heroScene = $("#heroScene");
heroScene.innerHTML = mueble3d("bauleras8z", 160);
if (!reduce) {
  let t = 0;
  setInterval(() => {
    t = (t + 1) % 4;
    heroScene.classList.toggle("open", t === 1 || t === 2);
    heroScene.classList.toggle("lids", t === 2 || t === 3);
  }, 2200);
}

// Visor 3D
const vScene = $("#vScene"), vStage = $("#vStage");
let cur, ancho, ry = -35, rx = -28, drag = false, lx = 0, ly = 0, idle = 0;

function armar() {
  vScene.innerHTML = mueble3d(cur.modelo, ancho);
  aplicarRot();
  const m = cur.medidas;
  $("#vInfo").innerHTML = `
    <div class="chips" role="tablist">${PRODS.map((p) => `<button role="tab" data-id="${p.id}" class="${p.id === cur.id ? "on" : ""}">${etiquetaCorta(p)}</button>`).join("")}</div>
    <h3>${cur.nombre}</h3>
    <div class="sub">${cur.subtitulo}</div>
    <p>${cur.descripcion}</p>
    <div class="lbl" style="margin-top:1.2rem">Medida del colchón (× 1,90 m)</div>
    <div class="chips sz">${m.map((cm) => `<button data-w="${cm}" class="${cm === ancho ? "on" : ""}">${medida(cm)}</button>`).join("")}</div>
    <div class="price">${peso(cur.precio)}<small>Precio en pesos argentinos · Envíos: los cotizamos</small></div>
    <div class="dims"><div><b>${ancho} cm</b><span>Ancho</span></div><div><b>190 cm</b><span>Largo</span></div><div><b>${cur.alto} cm</b><span>Alto</span></div></div>
    <ul class="feat">${cur.caracteristicas.map(([t, d]) => `<li><div><b>${t}</b><br><span>${d}</span></div></li>`).join("")}</ul>
    <a class="btn btn-wa" target="_blank" rel="noopener" href="${wa(msgProducto(cur, ancho))}">Consultar este modelo por WhatsApp</a>`;
  $$("#vInfo .chips:not(.sz) button").forEach((b) => b.addEventListener("click", () => elegir(b.dataset.id)));
  $$("#vInfo .sz button").forEach((b) => b.addEventListener("click", () => { ancho = +b.dataset.w; armar(); }));
}

function elegir(id) {
  cur = PRODS.find((p) => p.id === id) || PRODS[0];
  ancho = cur.medidas.includes(ancho) ? ancho : cur.medidas[Math.floor(cur.medidas.length / 2)];
  vScene.className = "stage";
  $("#vTag").textContent = cur.etiqueta;
  $("#vActions").innerHTML = cur.acciones.map((a) => `<button data-c="${a.clase}">${a.label}</button>`).join("");
  $$("#vActions button").forEach((b) => b.addEventListener("click", () => {
    const on = vScene.classList.toggle(b.dataset.c);
    b.classList.toggle("on", on);
    idle = 0;
  }));
  armar();
}
function aplicarRot() {
  const r = vScene.firstElementChild;
  if (r) { r.style.setProperty("--ry", ry + "deg"); r.style.setProperty("--rx", rx + "deg"); }
}
vStage.addEventListener("pointerdown", (e) => { drag = true; lx = e.clientX; ly = e.clientY; vStage.setPointerCapture(e.pointerId); });
vStage.addEventListener("pointermove", (e) => {
  if (!drag) return;
  ry += (e.clientX - lx) * 0.6; rx = Math.max(-60, Math.min(-6, rx + (e.clientY - ly) * 0.25));
  lx = e.clientX; ly = e.clientY; idle = 0; aplicarRot();
});
["pointerup", "pointercancel"].forEach((ev) => vStage.addEventListener(ev, () => (drag = false)));
(function loop() {
  if (!drag && !reduce) { idle++; if (idle > 90) { ry += 0.25; aplicarRot(); } }
  requestAnimationFrame(loop);
})();
elegir(PRODS[0].id);

// Carrusel genérico (scroll-snap + flechas + puntitos)
function carrusel(track, dots, prev, next) {
  const items = $$(":scope > *", track);
  dots.innerHTML = items.map(() => "<i></i>").join("");
  const paso = () => items[0].offsetWidth + 22;
  prev.onclick = () => track.scrollBy({ left: -paso(), behavior: "smooth" });
  next.onclick = () => track.scrollBy({ left: paso(), behavior: "smooth" });
  const marcar = () => {
    const i = Math.round(track.scrollLeft / paso());
    $$("i", dots).forEach((d, k) => d.classList.toggle("on", k === Math.min(i, items.length - 1)));
  };
  track.addEventListener("scroll", marcar, { passive: true }); marcar();
}

// Catálogo (carrusel con la cama en 3D)
$("#car").innerHTML = PRODS.map((p) => `
  <article class="card">
    <div class="mini"><span class="badge">${p.etiqueta}</span><div class="stage">${mueble3d(p.modelo, p.medidas[Math.floor(p.medidas.length / 2)])}</div></div>
    <div class="body">
      <h3>${p.nombre}</h3><div class="s">${p.subtitulo}</div>
      <div class="p">${peso(p.precio)}</div>
      <div class="row"><button class="btn btn-line" data-ver="${p.id}">Ver en 3D</button><a class="btn btn-wa" target="_blank" rel="noopener" href="${wa(msgProducto(p))}">Consultar</a></div>
    </div>
  </article>`).join("");
carrusel($("#car"), $("#dots"), $("#prev"), $("#next"));
$$("[data-ver]").forEach((b) => b.addEventListener("click", () => {
  elegir(b.dataset.ver);
  $("#modelos").scrollIntoView({ behavior: "smooth" });
}));

// Otros modelos
$("#otrosLista").innerHTML = OTROS.map((o) => `
  <div class="row2 rv">
    <div>${o.etiqueta ? `<span class="tag">${o.etiqueta}</span>` : ""}<h3>${o.titulo}</h3><div class="d">${o.detalle}</div></div>
    <div class="pr">${peso(o.precio)}${o.precioAntes ? `<s>${peso(o.precioAntes)}</s>` : ""}</div>
    <a class="btn btn-gold" target="_blank" rel="noopener" href="${wa(`¡Hola Daniel! Vi tu web y quiero consultar por:\n• ${o.titulo} (${o.detalle}) — ${peso(o.precio)}\n¿Tenés disponibilidad y plazo de entrega?`)}">Consultar</a>
  </div>`).join("");

// Fotos reales (carrusel)
$("#car2").innerHTML = FOTOS.map((f, i) => `
  <figure class="ph"><img src="${f.src}" alt="${f.alt}" width="${f.ancho}" height="${f.alto}" loading="lazy"><figcaption>${f.titulo}</figcaption></figure>`).join("");
carrusel($("#car2"), $("#dots2"), $("#prev2"), $("#next2"));

$("#ventajas").innerHTML = CONFIG.ventajas.map((v, i) => `<div class="vbox rv"><div class="n">0${i + 1}</div><h3>${v.titulo}</h3><p>${v.texto}</p></div>`).join("");
$("#pasos").innerHTML = CONFIG.pasos.map((p, i) => `<div class="step rv"><div class="c">${i + 1}</div><h3>${p.titulo}</h3><p>${p.texto}</p></div>`).join("");

// Formulario → WhatsApp
$("#selProducto").innerHTML = [...PRODS.map((p) => p.nombre + " — " + p.subtitulo), ...OTROS.map((o) => o.titulo + " — " + o.detalle), "Mueble a medida", "Otro"].map((t) => `<option>${t}</option>`).join("");
$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target), v = (k) => (f.get(k) || "").toString().trim();
  const t = [`¡Hola Daniel! Quiero pedir un presupuesto.`, `• Modelo: ${v("producto")}`, `• Medida del colchón: ${v("medida")}`, `• Entrega: ${v("entrega")}`,
    v("comentarios") && `• Comentarios: ${v("comentarios")}`,
    `Nombre: ${v("nombre")}`, `Localidad: ${v("localidad")}`].filter(Boolean).join("\n");
  window.open(wa(t), "_blank", "noopener");
});

// Menú móvil
const links = $("#links");
$("#burger").addEventListener("click", () => links.classList.toggle("open"));
$$("#links a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));

// Reveal al hacer scroll
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
$$(".rv").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 90 + "ms"; io.observe(el); });
