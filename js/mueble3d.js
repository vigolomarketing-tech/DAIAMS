// Camas box en 3D con CSS puro (sin imágenes ni librerías).
// Unidades en centímetros: 1 cm = var(--u). Y sube desde el piso. La cabecera está en -z y los pies en +z.
// Cada pieza es un "box" de 6 caras; los grupos permiten cajones y tapas con animación.

const T = 1.8; // espesor del tablero
const L = 190; // largo de la cama
const u = (n) => `calc(var(--u)*${+n.toFixed(2)})`;

function face(cls, w, h, tf) {
  return `<i class="${cls}" style="width:${u(w)};height:${u(h)};margin:${u(-h / 2)} 0 0 ${u(-w / 2)};transform:${tf}"></i>`;
}

// f frente · k atrás · l izq · r der · t arriba · b abajo
function box(w, h, d, x, y, z, mat = "white", faces = "fklrtb") {
  const F = {
    f: face("ff", w, h, `translateZ(${u(d / 2)})`),
    k: face("fk", w, h, `rotateY(180deg) translateZ(${u(d / 2)})`),
    l: face("fl", d, h, `rotateY(-90deg) translateZ(${u(w / 2)})`),
    r: face("fr", d, h, `rotateY(90deg) translateZ(${u(w / 2)})`),
    t: face("ft", w, d, `rotateX(90deg) translateZ(${u(h / 2)})`),
    b: face("fb", w, d, `rotateX(-90deg) translateZ(${u(h / 2)})`),
  };
  return `<b class="bx m-${mat}" style="transform:translate3d(${u(x)},${u(-y)},${u(z)})">${[...faces].map((c) => F[c]).join("")}</b>`;
}

// Grupo externo fijo en (x,y,z) + grupo interno que la clase CSS puede animar
function grp(x, y, z, cls, inner, style = "") {
  return `<b class="g" style="transform:translate3d(${u(x)},${u(-y)},${u(z)})"><b class="g ${cls}" style="${style}">${inner}</b></b>`;
}

// Cajón: frente + manija + bandeja interior. Se desliza hacia afuera con la clase .open
function drawer(x, y, w, h, zf, depth, i = 0) {
  const iw = w - 4, ih = h - 4;
  const tray =
    box(0.8, ih, depth, x - iw / 2, y - 1.2, zf - T - depth / 2, "mdf", "lrtb") +
    box(0.8, ih, depth, x + iw / 2, y - 1.2, zf - T - depth / 2, "mdf", "lrtb") +
    box(iw, ih, 0.8, x, y - 1.2, zf - T - depth, "mdf", "fk") +
    box(iw, 0.8, depth, x, y - h / 2 + 2.4, zf - T - depth / 2, "mdf", "tb");
  const slab = box(w, h, T, x, y, zf - T / 2, "white", "fltrb");
  const grip = box(Math.min(18, w * 0.4), 1.1, 1.6, x, y + h / 2 - 4, zf + 0.8, "metal");
  return grp(0, 0, 0, "drw", slab + grip + tray, `--i:${i}`);
}

// Tablero blanco con "piel" de MDF crudo arriba (como en las fotos reales)
function deck(w, d, x, z, y, th = T) {
  return box(w, th, d, x, y - th / 2, z, "white", "fklrb") + box(w, 0.2, d, x, y + 0.15, z, "mdf", "t");
}

// o: { W ancho, H alto, dl/dr cajones por lado, lids 0|1|2, zap zapatero frontal }
function cama(o) {
  const { W, H, dl = 0, dr = 0, lids = 0, zap = false } = o;
  const zd = zap ? 34 : 0;
  const zs = -L / 2 + T; // inicio del tramo útil (después de la cabecera)
  const ze = L / 2 - (zap ? zd : T); // fin del tramo útil
  const Lb = ze - zs, zc = (zs + ze) / 2;
  const nb = (dl ? 1 : 0) + (dr ? 1 : 0);
  const bw = Math.min(42, (W - 30 - (2 - nb) * T) / nb);
  const bl = dl ? bw : T, br = dr ? bw : T;
  const wc = W - bl - br, cx = (bl - br) / 2; // ancho y centro de la baulera central
  const hw = H - T; // alto de las paredes (hasta abajo del tablero)
  let h = "";

  h += box(W - 0.2, T, L - 0.2, 0, T / 2, 0, "mdf"); // piso
  h += box(W - 0.2, hw, T, 0, hw / 2, -L / 2 + T / 2); // cabecera
  if (!zap) h += box(W - 0.2, hw, T, 0, hw / 2, L / 2 - T / 2); // pie
  // paredes: laterales cerrados, o separador entre cajones y baulera
  const lateral = (s) => box(T, hw, L - 0.2, s * (W / 2 - T / 2), hw / 2, 0);
  h += dl ? box(T, hw, Lb, -W / 2 + bl - T / 2, hw / 2, zc) : lateral(-1);
  h += dr ? box(T, hw, Lb, W / 2 - br + T / 2, hw / 2, zc) : lateral(1);

  // tablero sobre los cajones y tiras de cabecera y pies
  h += deck(bl, L - 0.2, -W / 2 + bl / 2, 0, H);
  h += deck(br, L - 0.2, W / 2 - br / 2, 0, H);
  h += deck(wc, T, cx, -L / 2 + T / 2, H);
  h += deck(wc, L / 2 - ze, cx, (ze + L / 2) / 2, H);

  // cajones a los costados: se dibujan de frente y se giran a cada lado
  const cajones = (n, s) => {
    if (!n) return "";
    const len = Lb / n, depth = bl - 2 * T - 0.6;
    let c = "";
    for (let i = 0; i < n; i++) {
      const zi = zs + (i + 0.5) * len;
      c += drawer(s > 0 ? -zi : zi, H / 2, len - 0.6, H - 2 * T - 1, W / 2, depth, i);
    }
    return `<b class="g" style="transform:rotateY(${s * 90}deg)">${c}</b>`;
  };
  h += cajones(dl, -1) + cajones(dr, 1);

  // baulera central: tapa(s) con bisagra o tapa reforzada fija
  if (lids === 0) {
    h += box(wc, 2 * T, Lb, cx, H - T, zc, "white", "fklrb") + box(wc, 0.2, Lb, cx, H + 0.15, zc, "mdf", "t");
  } else {
    const len = lids === 1 ? Math.min(100, Lb - 0.4) : (Lb - 0.8) / 2;
    const lid = (dir, cls) => {
      const cz = dir * len / 2;
      const top = box(wc - 0.4, 0.2, len, 0, T / 2 + 0.15, cz, "mdf", "t");
      const under = box(wc - 0.4, 0.2, len, 0, -T / 2 - 0.15, cz, "mdf", "b");
      const hole = box(2.6, 0.1, 2.6, 0, T / 2 + 0.3, dir * (len - 6), "dark", "t");
      return grp(cx, H - T / 2, dir > 0 ? zs + 0.2 : ze - 0.2, cls, box(wc - 0.4, T, len, 0, 0, cz, "white", "fklrt") + top + under + hole);
    };
    h += lid(1, "lid1");
    if (lids === 2) h += lid(-1, "lid2");
    else if (Lb - len > 1) h += deck(wc - 0.4, Lb - len - 0.8, cx, ze - (Lb - len - 0.8) / 2, H); // resto fijo
  }

  // zapatero frontal: estantes abiertos hacia los pies
  if (zap) {
    const zz = L / 2 - zd / 2, dz = zd - T - 0.4;
    h += box(W - 0.2, hw, T, 0, hw / 2, ze + T / 2, "mdf"); // fondo
    for (const s of [-1, 1]) h += box(T, hw, zd, s * (W / 2 - T / 2), hw / 2, zz);
    h += box(W - 2 * T, T * 0.8, dz, 0, H / 2, zz + T / 2, "mdf");
    for (const s of [-1, 1]) h += box(T * 0.8, hw - 2 * T, dz, s * W / 6, H / 2, zz + T / 2, "mdf");
  }
  return h;
}

const MODELOS = {
  baulera6: (W) => cama({ W, H: 36, dl: 3, dr: 3, lids: 1 }),
  tapa: (W) => cama({ W, H: 30, dl: 3, dr: 3, lids: 0 }),
  baulera4z: (W) => cama({ W, H: 36, dl: 2, dr: 2, lids: 1, zap: true }),
  bauleras8z: (W) => cama({ W, H: 38, dl: 4, dr: 4, lids: 2, zap: true }),
  unaplaza: (W) => cama({ W, H: 36, dl: 0, dr: 3, lids: 1 }),
};

// Escala para que la cama entre en el escenario
const ESCALA = 0.34;

function mueble3d(modelo, ancho = 140) {
  return `<div class="rig" style="--u:calc(var(--ub)*${ESCALA})"><b class="g" style="transform:translateY(${u(38)})">${MODELOS[modelo](ancho)}</b></div>`;
}
