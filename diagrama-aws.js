/* DARSR · Diagrama de arquitectura AWS.
   Se dibuja desde migracion.diagrama (contenedores anidados, elementos y flujos), se edita arrastrando,
   se descarga como SVG o PNG y se puede generar desde el inventario real de la cuenta (infra/06-inventario.sh). */
(function (root) {
"use strict";
var P = root.P, NS = "http://www.w3.org/2000/svg";
if (!P) return;

/* ===== Catálogos ===== */
var CLASE_GRUPO = {
  "Nube AWS": "g-nube", "Región": "g-region", "VPC": "g-vpc", "Zona de disponibilidad": "g-az",
  "Subred pública": "g-pub", "Subred privada": "g-prv", "Security Group": "g-sg", "Otro": "g-otro"
};
/* tipo de elemento → [familia de color, icono] */
var TIPOS = {
  "Usuarios / Internet": ["ext", "globo"], "Administrador": ["ext", "persona"], "DNS": ["red", "dns"],
  "Internet Gateway": ["red", "igw"], "NAT Gateway": ["red", "nat"], "Balanceador de carga": ["red", "alb"], "Endpoint de VPC": ["red", "endpoint"],
  "Instancia EC2": ["comp", "ec2"], "Base de datos": ["bd", "bd"], "Almacenamiento S3": ["alm", "s3"], "Volumen EBS": ["alm", "ebs"],
  "CloudTrail": ["ges", "trail"], "CloudWatch": ["ges", "watch"], "AWS Budgets": ["ges", "budget"],
  "IAM": ["seg", "candado"], "Certificado TLS": ["seg", "escudo"], "Otro servicio": ["otro", "cubo"]
};
var CLASE_FLUJO = { "Tráfico permitido": "", "Administración": "adm", "Registro y servicio": "reg" };
P.AWS_GRUPOS = Object.keys(CLASE_GRUPO);
P.AWS_TIPOS = Object.keys(TIPOS);
P.AWS_FLUJOS = Object.keys(CLASE_FLUJO);

/* Iconos propios (24×24, trazo blanco sobre el color de la familia). Cada entrada: [etiqueta SVG, atributos]. */
var ICONOS = {
  globo: [["circle", { cx: 12, cy: 12, r: 7.5 }], ["ellipse", { cx: 12, cy: 12, rx: 3.2, ry: 7.5 }], ["path", { d: "M4.5 12h15" }]],
  persona: [["circle", { cx: 12, cy: 8.5, r: 3.2 }], ["path", { d: "M5.5 19.5c0-4 3-6 6.5-6s6.5 2 6.5 6" }]],
  dns: [["path", { d: "M12 4.5v15M12 6h5.5l2 2-2 2H12M12 12.5H6.5l-2 2 2 2H12" }]],
  igw: [["path", { d: "M6 19v-7.5a6 6 0 0 1 12 0V19M4 19h16M12 10v6M9.5 12.5L12 10l2.5 2.5" }]],
  nat: [["path", { d: "M5 9h13M15 6l3 3-3 3M19 15H6M9 12l-3 3 3 3" }]],
  alb: [["circle", { cx: 7, cy: 12, r: 2.5 }], ["path", { d: "M9.5 12H14M14 6.5v11M14 6.5h2.5M14 12h2.5M14 17.5h2.5" }], ["circle", { cx: 18, cy: 6.5, r: 1.2 }], ["circle", { cx: 18, cy: 12, r: 1.2 }], ["circle", { cx: 18, cy: 17.5, r: 1.2 }]],
  endpoint: [["circle", { cx: 15.5, cy: 12, r: 4.5 }], ["path", { d: "M3.5 12H11M8 9l3 3-3 3" }]],
  ec2: [["rect", { x: 7.5, y: 7.5, width: 9, height: 9, rx: 1 }], ["path", { d: "M10 4.5v3M14 4.5v3M10 16.5v3M14 16.5v3M4.5 10h3M4.5 14h3M16.5 10h3M16.5 14h3" }]],
  bd: [["ellipse", { cx: 12, cy: 7, rx: 6, ry: 2.5 }], ["path", { d: "M6 7v10c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V7M6 12c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5" }]],
  s3: [["ellipse", { cx: 12, cy: 7, rx: 6.5, ry: 2.2 }], ["path", { d: "M5.5 7l1.6 11c.3 1 2.3 1.6 4.9 1.6s4.6-.6 4.9-1.6L18.5 7" }]],
  ebs: [["rect", { x: 5, y: 6, width: 14, height: 12, rx: 2 }], ["path", { d: "M5 14h14M8 16.2h3" }]],
  trail: [["path", { d: "M7 4.5h7l3.5 3.5v11.5H7zM14 4.5V8h3.5M9.5 11.5h5M9.5 14.5h5M9.5 17h3" }]],
  watch: [["path", { d: "M5 5v14h14M8 15.5l3-4 2.5 2.5 4-6" }]],
  budget: [["circle", { cx: 12, cy: 12, r: 7.5 }], ["path", { d: "M14.5 9.6c-.6-.8-1.5-1.2-2.5-1.2-1.5 0-2.6.7-2.6 1.9 0 2.6 5.3 1.1 5.3 3.8 0 1.2-1.2 1.9-2.7 1.9-1.2 0-2.2-.5-2.8-1.3M12 6.8v10.4" }]],
  candado: [["rect", { x: 7, y: 11, width: 10, height: 8.5, rx: 1.5 }], ["path", { d: "M9 11V8.5a3 3 0 0 1 6 0V11M12 14.3v2" }]],
  escudo: [["path", { d: "M12 4l6.5 2.5v5c0 4-2.8 6.6-6.5 8-3.7-1.4-6.5-4-6.5-8v-5zM9 12l2.2 2.2 3.8-4.4" }]],
  cubo: [["path", { d: "M12 4l7 4v8l-7 4-7-4V8zM5 8l7 4 7-4M12 12v8" }]]
};

/* ===== Utilidades ===== */
function esObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
function mk(t, at, tx) { var e = document.createElementNS(NS, t); Object.keys(at || {}).forEach(function (k) { e.setAttribute(k, at[k]); }); if (tx != null) e.textContent = tx; return e; }
function corta(t, max) { t = String(t == null ? "" : t).trim(); return t.length > max ? t.slice(0, max - 1) + "…" : t; }
/* Parte un texto en líneas: primero por « · » y, si un tramo no cabe, por palabras. */
function partir(txt, max, lineas) {
  var out = [], c = "";
  String(txt || "").split(/\s+·\s+|\n/).filter(Boolean).forEach(function (tok) {
    var junto = c ? c + " · " + tok : tok;
    if (junto.length <= max) { c = junto; return; }
    if (c) { out.push(c); c = ""; }
    tok.split(/\s+/).forEach(function (w) { var k = c ? c + " " + w : w; if (k.length <= max || !c) c = k; else { out.push(c); c = w; } });
  });
  if (c) out.push(c);
  if (out.length > lineas) { out = out.slice(0, lineas); out[lineas - 1] = corta(out[lineas - 1] + " …", max + 2); }
  return out.map(function (l) { return corta(l, max + 4); });
}
function datos() { var m = P.d().migracion; return m.diagrama; }

/* ===== Modelo: árbol de contenedores con sus elementos ===== */
var PX = 16, PT = 30, PB = 16, SEP_N = 30, SEP_G = 32, SEP_C = 80, EXT = 104;
function modelo(dg) {
  var raiz = { id: "", subs: [], nodos: [], raiz: true }, gs = Object.create(null), todos = [];
  (dg.grupos || []).filter(esObj).forEach(function (g) {
    if (gs[g.id]) return;
    var nombre = corta(g.nombre || g.tipo || g.id, 70), det = corta(g.detalle, 110);
    gs[g.id] = { id: g.id, tipo: g.tipo, cls: CLASE_GRUPO[g.tipo] || "g-otro", nombre: nombre, det: det, dentro: g.dentro || "", subs: [], nodos: [],
      minW: Math.max(nombre.length * 7, det.length * 5.6) + 2 * PX, pt: PT + (det ? 13 : 0) };
    todos.push(gs[g.id]);
  });
  todos.forEach(function (g) {
    var q = g.dentro, vistos = Object.create(null), ok = !!gs[q]; vistos[g.id] = 1;
    while (ok && q) { if (vistos[q]) { ok = false; break; } vistos[q] = 1; q = gs[q].dentro; if (!gs[q]) q = ""; }
    g.padre = ok ? gs[g.dentro] : raiz; g.padre.subs.push(g);
  });
  var nodos = (dg.nodos || []).filter(esObj).map(function (n) {
    var t = TIPOS[n.tipo] || TIPOS["Otro servicio"], tl = partir(n.nombre || n.tipo || n.id, 26, 2), dl = partir(n.detalle, 38, 3), a = 0;
    tl.forEach(function (l) { a = Math.max(a, l.length * 7); }); dl.forEach(function (l) { a = Math.max(a, l.length * 5.9); });
    var o = { id: n.id, fam: t[0], icono: t[1], tl: tl, dl: dl, w: Math.max(150, Math.min(292, Math.round(52 + a + 12))), h: Math.max(50, 18 + tl.length * 15 + dl.length * 13), x: 0, y: 0, padre: gs[n.dentro] || raiz };
    o.padre.nodos.push(o); return o;
  });
  /* un contenedor sin nada dentro se dibuja con un marcador para poder verlo y moverlo */
  todos.forEach(function (g) {
    if (g.nodos.length || g.subs.length) return;
    var o = { id: "~" + g.id, vacio: true, tl: ["(sin elementos)"], dl: [], w: 132, h: 30, x: 0, y: 0, padre: g };
    g.nodos.push(o); nodos.push(o);
  });
  function prof(g, k) { g.nivel = k; g.subs.forEach(function (s) { prof(s, k + 1); }); }
  prof(raiz, -1);
  nodos.forEach(function (n) { var mx = 12, my = 12, g = n.padre; while (g && !g.raiz) { mx += PX; my += g.pt; g = g.padre; } n.minX = mx; n.minY = my; });
  return { raiz: raiz, grupos: todos, nodos: nodos };
}

/* Distribución automática: los elementos sueltos de una VPC (gateways, endpoints) van en una columna a la izquierda de sus
   subredes; los de la cuenta o la región (CloudTrail, S3, Budgets), a la derecha; y lo externo a AWS, a la izquierda de todo. */
function medir(g) {
  g.subs.forEach(medir);
  var hayS = g.subs.length > 0, nw = 0, nh = 0, sw = 0, sh = 0;
  if (hayS || g.raiz) { g.nodos.forEach(function (n, k) { nw = Math.max(nw, n.w); nh += n.h + (k ? SEP_N : 0); }); }
  else {
    var cols = Math.min(3, g.nodos.length), x = 0, filaH = 0;
    g.nodos.forEach(function (n, k) { if (k && k % cols === 0) { nh += filaH + SEP_N; x = 0; filaH = 0; } x += n.w + (k % cols ? SEP_C : 0); nw = Math.max(nw, x); filaH = Math.max(filaH, n.h); });
    nh += filaH;
  }
  g.subs.forEach(function (s, k) { sw = Math.max(sw, s.w); sh += s.h + (k ? SEP_G : 0); });
  g.subs.forEach(function (s) { s.w = sw; s.minW = Math.max(s.minW, sw); });
  g.nw = nw; g.nh = nh; g.sw = sw; g.sh = sh;
  var sep = g.raiz ? EXT : SEP_C, cw = nw + (nw && sw ? sep : 0) + sw, ch = Math.max(nh, sh);
  if (g.raiz) { g.w = cw; g.h = ch; return; }
  g.w = Math.max(cw + 2 * PX, g.minW); g.h = ch + g.pt + PB;
}
function colocar(g, x, y) {
  var cx = g.raiz ? x : x + PX, cy = g.raiz ? y : y + g.pt, ch = Math.max(g.nh, g.sh), hayS = g.subs.length > 0;
  var izq = g.raiz || g.tipo === "VPC" || !hayS, sep = g.raiz ? EXT : SEP_C;
  var xn = izq ? cx : cx + g.sw + (g.sw ? sep : 0), xs = izq ? cx + g.nw + (g.nw && hayS ? sep : 0) : cx;
  if (hayS || g.raiz) { var yn = cy + (ch - g.nh) / 2; g.nodos.forEach(function (n) { n.x = xn + (g.nw - n.w) / 2; n.y = yn; yn += n.h + SEP_N; }); }
  else {
    var cols = Math.min(3, g.nodos.length), px = cx, py = cy, filaH = 0;
    g.nodos.forEach(function (n, k) { if (k && k % cols === 0) { py += filaH + SEP_N; px = cx; filaH = 0; } n.x = px; n.y = py; px += n.w + SEP_C; filaH = Math.max(filaH, n.h); });
  }
  var ys = cy + (ch - g.sh) / 2; g.subs.forEach(function (s) { colocar(s, xs, ys); ys += s.h + SEP_G; });
}
/* Recuadro de cada contenedor: envuelve a sus elementos y subcontenedores. */
function cajas(g) {
  var x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
  g.nodos.forEach(function (n) { x1 = Math.min(x1, n.x); y1 = Math.min(y1, n.y); x2 = Math.max(x2, n.x + n.w); y2 = Math.max(y2, n.y + n.h); });
  g.subs.forEach(function (s) { var c = cajas(s); x1 = Math.min(x1, c[0]); y1 = Math.min(y1, c[1]); x2 = Math.max(x2, c[2]); y2 = Math.max(y2, c[3]); });
  if (g.raiz) return [x1, y1, x2, y2];
  g.rx = x1 - PX; g.ry = y1 - g.pt; g.rw = Math.max(x2 - x1 + 2 * PX, g.minW); g.rh = y2 - y1 + g.pt + PB;
  return [g.rx, g.ry, g.rx + g.rw, g.ry + g.rh];
}
function descendientes(g, out) { out = out || []; g.nodos.forEach(function (n) { out.push(n); }); g.subs.forEach(function (s) { descendientes(s, out); }); return out; }

/* ===== Dibujo ===== */
var serie = 0;
P.topoAws = function (mount, editable) {
  var d = P.d(), dg = datos(), M = modelo(dg), pos = (d.posiciones && d.posiciones.aws) || {};
  mount.textContent = "";
  if (!M.nodos.length) { var v = document.createElement("p"); v.className = "note"; v.textContent = "El diagrama está vacío. Agrega contenedores y elementos, o genera el diagrama desde el inventario de AWS."; mount.appendChild(v); return; }
  medir(M.raiz); colocar(M.raiz, 24, 20);
  M.nodos.forEach(function (n) { var q = pos[n.id]; if (Array.isArray(q) && isFinite(q[0]) && isFinite(q[1])) { n.x = +q[0]; n.y = +q[1]; } });
  /* se normaliza para que nada quede fuera del lienzo por la izquierda o por arriba */
  var c0 = cajas(M.raiz), dx = Math.max(0, 14 - c0[0]), dy = Math.max(0, 14 - c0[1]);
  if (dx || dy) M.nodos.forEach(function (n) { n.x += dx; n.y += dy; });
  M.nodos.forEach(function (n) { n.x = Math.max(n.minX, n.x); n.y = Math.max(n.minY, n.y); });
  function tamano() { var c = cajas(M.raiz); return [Math.max(820, Math.ceil(c[2] + 30)), Math.max(260, Math.ceil(c[3] + 46))]; }
  var T = tamano(), VW = T[0], VH = T[1], uid = "awsf" + (++serie);
  var svg = mk("svg", { viewBox: "0 0 " + VW + " " + VH, "class": "topo aws" + (editable ? " edit" : ""), role: editable ? "group" : "img",
    "aria-label": "Arquitectura AWS: " + dg.nodos.length + " elementos en " + dg.grupos.length + " contenedores y " + dg.enlaces.length + " flujos" });
  var defs = mk("defs"); svg.appendChild(defs);
  var punta = mk("marker", { id: uid, viewBox: "0 0 9 8", refX: 8, refY: 4, markerWidth: 9, markerHeight: 8, markerUnits: "userSpaceOnUse", orient: "auto" });
  punta.appendChild(mk("path", { d: "M0,0L9,4L0,8z", "class": "aflecha" })); defs.appendChild(punta);

  /* contenedores, de afuera hacia adentro */
  var capaG = mk("g"); svg.appendChild(capaG);
  M.grupos.slice().sort(function (a, b) { return a.nivel - b.nivel; }).forEach(function (g) {
    g.el = mk("g", { "class": "ag " + g.cls });
    g.rect = mk("rect", { rx: g.cls === "g-nube" ? 12 : 8, "class": "caja" }); g.el.appendChild(g.rect);
    g.asa = mk("rect", { "class": "asa", height: g.pt }); g.el.appendChild(g.asa);
    g.tit = mk("text", { "class": "at" }, g.nombre); g.el.appendChild(g.tit);
    if (g.det) { g.sub = mk("text", { "class": "ad" }, g.det); g.el.appendChild(g.sub); }
    capaG.appendChild(g.el);
  });

  /* flujos: los que unen el mismo par de elementos se separan en paralelo */
  var capaF = mk("g"); svg.appendChild(capaF);
  /* contenedor más externo de «a» que no contiene a «b»: la etiqueta del flujo se pone fuera de él para no pisar títulos */
  function externo(a, b) {
    var c = null, g = a.padre;
    while (g && !g.raiz) { var q = b.padre, dentro = false; while (q && !q.raiz) { if (q === g) { dentro = true; break; } q = q.padre; } if (dentro) break; c = g; g = g.padre; }
    return c;
  }
  function cruce(g, x1, y1, x2, y2) {
    var ex = x2 - x1, ey = y2 - y1, tx = ex > 0 ? (g.rx + g.rw - x1) / ex : ex < 0 ? (g.rx - x1) / ex : Infinity, ty = ey > 0 ? (g.ry + g.rh - y1) / ey : ey < 0 ? (g.ry - y1) / ey : Infinity;
    return Math.max(0, Math.min(1, Math.min(tx, ty)));
  }
  var porId = Object.create(null), pares = Object.create(null); M.nodos.forEach(function (n) { porId[n.id] = n; });
  var flujos = (dg.enlaces || []).filter(function (e) { return esObj(e) && porId[e.de] && porId[e.a] && e.de !== e.a; }).map(function (e) {
    var k = e.de < e.a ? e.de + "|" + e.a : e.a + "|" + e.de, cls = CLASE_FLUJO[e.tipo] || "";
    var f = { a: porId[e.de], b: porId[e.a], ca: externo(porId[e.de], porId[e.a]), cb: externo(porId[e.a], porId[e.de]), inv: e.de > e.a, tipo: CLASE_FLUJO[e.tipo] !== undefined ? e.tipo : P.AWS_FLUJOS[0], el: mk("line", { "class": "af " + cls, "marker-end": "url(#" + uid + ")" }) };
    capaF.appendChild(f.el); if (e.etiqueta) { f.tx = mk("text", { "text-anchor": "middle", "class": "tt" }, corta(e.etiqueta, 40)); }
    (pares[k] = pares[k] || []).push(f); f.k = pares[k].length - 1; f.par = pares[k]; return f;
  });
  flujos.forEach(function (f) { if (f.tx) capaF.appendChild(f.tx); });
  function borde(n, px, py) {
    var cx = n.x + n.w / 2, cy = n.y + n.h / 2, ex = px - cx, ey = py - cy; if (!ex && !ey) return [cx, cy];
    var k = Math.min(ex ? (n.w / 2) / Math.abs(ex) : Infinity, ey ? (n.h / 2) / Math.abs(ey) : Infinity); return [cx + ex * k, cy + ey * k];
  }
  function trazar() {
    cajas(M.raiz);
    M.grupos.forEach(function (g) {
      g.rect.setAttribute("x", g.rx); g.rect.setAttribute("y", g.ry); g.rect.setAttribute("width", g.rw); g.rect.setAttribute("height", g.rh);
      g.asa.setAttribute("x", g.rx); g.asa.setAttribute("y", g.ry); g.asa.setAttribute("width", g.rw);
      g.tit.setAttribute("x", g.rx + 12); g.tit.setAttribute("y", g.ry + 19); if (g.sub) { g.sub.setAttribute("x", g.rx + 12); g.sub.setAttribute("y", g.ry + 33); }
    });
    flujos.forEach(function (f) {
      var A = f.a, B = f.b, ax = A.x + A.w / 2, ay = A.y + A.h / 2, bx = B.x + B.w / 2, by = B.y + B.h / 2;
      var p1 = borde(A, bx, by), p2 = borde(B, ax, ay), ex = p2[0] - p1[0], ey = p2[1] - p1[1], L = Math.sqrt(ex * ex + ey * ey) || 1, n = f.par.length;
      var s = (f.inv ? -1 : 1) * (f.k - (n - 1) / 2) * 12, ox = -ey / L * s, oy = ex / L * s;
      var x1 = p1[0] + ox, y1 = p1[1] + oy, x2 = p2[0] + ox - ex / L * 2, y2 = p2[1] + oy - ey / L * 2;
      f.el.setAttribute("x1", x1); f.el.setAttribute("y1", y1); f.el.setAttribute("x2", x2); f.el.setAttribute("y2", y2);
      if (!f.tx) return;
      var ta = f.ca ? cruce(f.ca, x1, y1, x2, y2) : 0, tb = f.cb ? 1 - cruce(f.cb, x2, y2, x1, y1) : 1; if (ta >= tb) { ta = 0; tb = 1; }
      var t = n > 2 ? ta + (tb - ta) * (f.k + 1) / (n + 1) : (ta + tb) / 2, lx = x1 + (x2 - x1) * t, ly = y1 + (y2 - y1) * t + 3.5, ancla = "middle";
      /* dos flujos en paralelo: cada etiqueta va por el lado de afuera de su línea */
      if (n === 2) { if (Math.abs(ey) > Math.abs(ex)) { ancla = ox > 0 ? "start" : "end"; lx += ox > 0 ? 7 : -7; } else ly += oy > 0 ? 9 : -9; }
      f.tx.setAttribute("x", lx); f.tx.setAttribute("y", ly); f.tx.setAttribute("text-anchor", ancla);
    });
  }
  function guardar() { var dd = P.d(); dd.posiciones = dd.posiciones || {}; var q = {}; M.nodos.forEach(function (n) { q[n.id] = [Math.round(n.x), Math.round(n.y)]; }); dd.posiciones.aws = q; P.guardar(); }
  function punto(ev) { var pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; return pt.matrixTransform(svg.getScreenCTM().inverse()); }
  function ubicar(n) { n.g.setAttribute("transform", "translate(" + n.x + "," + n.y + ")"); }
  /* mueve un conjunto de elementos (uno solo, o todos los de un contenedor) sin deformarlo */
  function mover(lista, mx, my) {
    lista.forEach(function (n) { mx = Math.max(mx, n.minX - n.x); my = Math.max(my, n.minY - n.y); mx = Math.min(mx, VW - 14 - n.w - n.x); my = Math.min(my, VH - 40 - n.h - n.y); });
    lista.forEach(function (n) { n.x += mx; n.y += my; ubicar(n); }); trazar();
  }
  function soltar() { guardar(); var t = tamano(); if (t[0] !== VW || t[1] !== VH) P.topoAws(mount, editable); }
  function arrastrable(el, lista, nombre) {
    el.setAttribute("tabindex", "0"); el.setAttribute("role", "button"); el.setAttribute("aria-label", nombre + ": arrastra o usa las flechas para moverlo"); el.style.touchAction = "none";
    var ult = null;
    el.addEventListener("pointerdown", function (ev) { ult = punto(ev); el.setPointerCapture(ev.pointerId); el.classList.add("drag"); ev.preventDefault(); ev.stopPropagation(); if (el.focus) el.focus(); });
    el.addEventListener("pointermove", function (ev) { if (!ult) return; var q = punto(ev); mover(lista(), q.x - ult.x, q.y - ult.y); ult = q; });
    var fin = function () { if (!ult) return; ult = null; el.classList.remove("drag"); soltar(); };
    el.addEventListener("pointerup", fin); el.addEventListener("pointercancel", fin);
    el.addEventListener("keydown", function (ev) {
      var paso = ev.shiftKey ? 24 : 8, k = ev.key, mx = k === "ArrowLeft" ? -paso : k === "ArrowRight" ? paso : 0, my = k === "ArrowUp" ? -paso : k === "ArrowDown" ? paso : 0;
      if (mx || my) { ev.preventDefault(); mover(lista(), mx, my); guardar(); }
    });
  }

  M.nodos.forEach(function (n) {
    var g = n.g = mk("g", { "class": "an f-" + (n.vacio ? "vacio" : n.fam) });
    g.appendChild(mk("rect", { x: 0, y: 0, width: n.w, height: n.h, rx: 8, "class": "fondo" }));
    if (n.vacio) g.appendChild(mk("text", { x: n.w / 2, y: 19, "text-anchor": "middle", "class": "nd" }, n.tl[0]));
    else {
      var ic = mk("g", { "class": "ic", transform: "translate(9," + ((n.h - 34) / 2) + ")" }); ic.appendChild(mk("rect", { width: 34, height: 34, rx: 6 }));
      var tr = mk("g", { transform: "translate(5,5)" }); (ICONOS[n.icono] || ICONOS.cubo).forEach(function (p) { tr.appendChild(mk(p[0], p[1])); }); ic.appendChild(tr); g.appendChild(ic);
      var y = (n.h - (n.tl.length * 15 + n.dl.length * 13)) / 2 + 11.5;
      n.tl.forEach(function (l) { g.appendChild(mk("text", { x: 52, y: y, "class": "nt" }, l)); y += 15; });
      y -= 1; n.dl.forEach(function (l) { g.appendChild(mk("text", { x: 52, y: y, "class": "nd" }, l)); y += 13; });
    }
    ubicar(n); if (editable) arrastrable(g, function () { return [n]; }, n.tl.join(" "));
    svg.appendChild(g);
  });
  if (editable) M.grupos.forEach(function (g) { arrastrable(g.asa, function () { return descendientes(g); }, "Contenedor " + g.nombre); });

  /* leyenda: solo los tipos de flujo que se usan */
  var usados = P.AWS_FLUJOS.filter(function (t) { return flujos.some(function (f) { return f.tipo === t; }); }), lx = 16, ley = mk("g", { "class": "ley" });
  usados.forEach(function (t) {
    ley.appendChild(mk("line", { x1: lx, y1: VH - 16, x2: lx + 30, y2: VH - 16, "class": "af " + CLASE_FLUJO[t], "marker-end": "url(#" + uid + ")" }));
    ley.appendChild(mk("text", { x: lx + 37, y: VH - 12.5, "class": "nd" }, t)); lx += 37 + t.length * 5.9 + 22;
  });
  svg.appendChild(ley);
  trazar(); mount.appendChild(svg);
};
P.awsRestablecer = function () { var d = P.d(); d.posiciones = d.posiciones || {}; d.posiciones.aws = {}; P.guardar(); };

/* ===== Descarga como imagen: el SVG se copia con sus estilos ya resueltos para que se vea igual fuera del sitio ===== */
function svgAutonomo(svg) {
  var copia = svg.cloneNode(true), a = svg.querySelectorAll("*"), b = copia.querySelectorAll("*"), i,
    props = ["fill", "fill-opacity", "stroke", "stroke-width", "stroke-dasharray", "stroke-linecap", "stroke-linejoin", "opacity", "font-family", "font-size", "font-weight", "letter-spacing", "paint-order"];
  for (i = 0; i < a.length; i++) {
    if (a[i].closest("defs") && a[i].tagName !== "path") continue;
    var cs = root.getComputedStyle(a[i]), st = ""; props.forEach(function (p) { var v = cs.getPropertyValue(p); if (v) st += p + ":" + v + ";"; });
    b[i].setAttribute("style", st); ["tabindex", "role", "aria-label", "class"].forEach(function (k) { b[i].removeAttribute(k); });
  }
  var vb = svg.viewBox.baseVal, fondo = mk("rect", { x: 0, y: 0, width: vb.width, height: vb.height, fill: root.getComputedStyle(svg).backgroundColor || "#ffffff" });
  copia.insertBefore(fondo, copia.firstChild);
  copia.setAttribute("xmlns", NS); copia.setAttribute("width", vb.width); copia.setAttribute("height", vb.height); copia.removeAttribute("class"); copia.removeAttribute("style");
  return { xml: new XMLSerializer().serializeToString(copia), w: vb.width, h: vb.height };
}
P.awsDescargar = function (mount, formato) {
  var svg = mount.querySelector("svg"); if (!svg) return;
  var s = svgAutonomo(svg), nombre = "arquitectura-aws-grupo" + P.g();
  if (formato !== "png") { root.RA.download(nombre + ".svg", '<?xml version="1.0" encoding="UTF-8"?>\n' + s.xml, "image/svg+xml"); return; }
  var img = new Image(), k = 2;
  img.onload = function () {
    var c = document.createElement("canvas"); c.width = s.w * k; c.height = s.h * k; c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    c.toBlob(function (bl) { if (bl) root.RA.download(nombre + ".png", bl, "image/png"); }, "image/png");
  };
  img.onerror = function () { root.alert("No se pudo generar el PNG en este navegador; descarga el SVG."); };
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s.xml);
};

/* ===== Generar el diagrama desde el inventario real de la cuenta (infra/06-inventario.sh) ===== */
var PUERTOS = { 22: "SSH", 80: "HTTP", 443: "HTTPS", 3306: "MySQL", 5432: "PostgreSQL", 3389: "RDP" }, ADMIN = { 22: 1, 3389: 1 }, BD = { 3306: 1, 5432: 1, 1433: 1, 27017: 1, 6379: 1 };
P.awsDesdeInventario = function (inv) {
  if (!esObj(inv) || inv.app !== "DARSR-AWS") throw new Error("El archivo no es un inventario de AWS generado por infra/06-inventario.sh.");
  function L(k) { return Array.isArray(inv[k]) ? inv[k].filter(esObj) : []; }
  function A(v) { return Array.isArray(v) ? v.filter(function (x) { return x != null; }) : []; }
  var vpcs = L("vpc"), subredes = L("subredes"), rutas = L("rutas"), igws = L("igw"), nats = L("nat"), eps = L("endpoints"), insts = L("instancias"), sgs = L("sg"),
    vols = L("volumenes"), eips = L("eip"), albs = L("balanceadores"), trails = L("trails"), pres = L("presupuestos");
  if (!vpcs.length) throw new Error("El inventario no contiene ninguna VPC.");
  var grupos = [], nodos = [], acum = Object.create(null), orden = [], avisos = [];
  function id2(p, n) { return p + "-" + String(n).padStart(2, "0"); }
  function G(tipo, nombre, detalle, dentro) { var id = id2("G", grupos.length + 1); grupos.push({ id: id, tipo: tipo, nombre: corta(nombre, 80), detalle: corta(detalle, 200), dentro: dentro || "" }); return id; }
  function N(tipo, nombre, detalle, dentro) { var id = id2("N", nodos.length + 1); nodos.push({ id: id, tipo: tipo, nombre: corta(nombre, 80), detalle: corta(detalle, 300), dentro: dentro || "" }); return id; }
  function F(de, a, tipo, etiqueta) { if (!de || !a || de === a) return; var k = de + "|" + a + "|" + tipo; if (!acum[k]) { acum[k] = { de: de, a: a, tipo: tipo, et: [] }; orden.push(k); } if (etiqueta && acum[k].et.indexOf(etiqueta) < 0) acum[k].et.push(etiqueta); }
  function une(l) { return l.filter(Boolean).join(" · "); }

  var sgPorId = Object.create(null); sgs.forEach(function (s) { sgPorId[s.id] = s; });
  function tablaDe(sub) {
    var t = rutas.filter(function (r) { return A(r.subredes).indexOf(sub.id) >= 0; })[0];
    return t || rutas.filter(function (r) { return r.vpc === sub.vpc && r.principal; })[0] || { destinos: [] };
  }
  function salida(sub) { var v = ""; A(tablaDe(sub).destinos).forEach(function (r) { if (esObj(r) && (r.destino === "0.0.0.0/0" || r.destino === "::/0") && r.via) v = String(r.via); }); return v; }
  function esInterna(cidr) { var p = String(cidr).split("/")[0].split("."); return vpcs.some(function (v) { var q = String(v.cidr).split("/")[0].split("."); return p[0] === q[0] && p[1] === q[1]; }); }

  var nube = G("Nube AWS", "Cuenta AWS del grupo", ""), region = G("Región", "Región " + (inv.region || "de AWS"), "", nube);
  var internet = "", admin = "", otras = Object.create(null);
  function nInternet() { return internet || (internet = N("Usuarios / Internet", "Internet", "Clientes y visitantes", "")); }
  function nAdmin() { return admin || (admin = N("Administrador", "Administración", "Solo desde la IP de administración /32", "")); }
  function nRed(cidr) { return otras[cidr] || (otras[cidr] = N("Usuarios / Internet", "Red autorizada", cidr, "")); }

  var gVpc = Object.create(null), gSub = Object.create(null), nIgw = Object.create(null), nInst = Object.create(null), nAlb = Object.create(null), nNat = Object.create(null), subPorId = Object.create(null);
  subredes.forEach(function (s) { subPorId[s.id] = s; });
  vpcs.forEach(function (v) {
    gVpc[v.id] = G("VPC", (v.predeterminada ? "VPC predeterminada " : "VPC ") + v.cidr, une([v.nombre, v.id]), region);
    igws.filter(function (g) { return g.vpc === v.id; }).forEach(function (g) { nIgw[v.id] = N("Internet Gateway", "Internet Gateway", une([g.nombre, g.id]), gVpc[v.id]); });
    var mias = subredes.filter(function (s) { return s.vpc === v.id; });
    function ocupada(s) { return insts.some(function (i) { return i.subred === s.id; }) || nats.some(function (n) { return n.subred === s.id; }); }
    var vacias = mias.filter(function (s) { return !ocupada(s); }), omitir = mias.length > 4 ? vacias : [];
    mias.forEach(function (s) {
      if (omitir.indexOf(s) >= 0) return;
      var via = salida(s), pub = /^igw-/.test(via);
      gSub[s.id] = G(pub ? "Subred pública" : "Subred privada", (pub ? "Subred pública " : "Subred privada ") + s.cidr,
        une([s.nombre, s.id, s.az, pub ? "ruta a Internet por el Internet Gateway" : /^nat-/.test(via) ? "salida por NAT Gateway" : "sin ruta a Internet"]), gVpc[v.id]);
    });
    if (omitir.length) { var gv = grupos.filter(function (g) { return g.id === gVpc[v.id]; })[0]; gv.detalle = une([gv.detalle, omitir.length + " subredes sin recursos omitidas"]); }
  });
  nats.forEach(function (n) { if (gSub[n.subred]) { nNat[n.id] = N("NAT Gateway", "NAT Gateway", n.id, gSub[n.subred]); if (nIgw[n.vpc]) F(nNat[n.id], nIgw[n.vpc], "Registro y servicio", "salida"); } });

  function puertosBd(lista) { return lista.some(function (id) { return sgPorId[id] && A(sgPorId[id].entradas).some(function (r) { return esObj(r) && BD[r.desde]; }); }); }
  insts.forEach(function (i) {
    var s = subPorId[i.subred], donde = gSub[i.subred] || gVpc[i.vpc]; if (!donde) return;
    var eip = eips.filter(function (e) { return e.instancia === i.id; })[0], ipPub = (eip && eip.ip) || i.ipPublica || "";
    var mv = vols.filter(function (v) { return v.instancia === i.id; }), sinCifrar = mv.filter(function (v) { return !v.cifrado; }).length;
    var nombresSg = A(i.sg).map(function (id) { return sgPorId[id] ? sgPorId[id].nombre : id; });
    var esBd = /(^|[^a-z])(bd|db|base|sql|maria|mysql|postgres|mongo|redis)/i.test(i.nombre || "") || puertosBd(A(i.sg));
    i._ipPub = ipPub; i._pub = !!(s && /^igw-/.test(salida(s)) && ipPub);
    nInst[i.id] = N(esBd ? "Base de datos" : "Instancia EC2", i.nombre || i.id, une([i.ipPrivada, ipPub ? (eip ? "IP elástica " : "IP pública ") + ipPub : "sin IP pública",
      nombresSg.length ? "SG " + nombresSg.join(", ") : "", mv.length ? (sinCifrar ? "EBS SIN cifrar" : "EBS cifrado") : "", i.tipo, i.estado && i.estado !== "running" ? "estado: " + i.estado : "", i.id]), donde);
  });
  albs.forEach(function (b) { if (gVpc[b.vpc]) { b._pub = b.esquema === "internet-facing"; nAlb[b.nombre] = N("Balanceador de carga", b.nombre, une([b._pub ? "público (internet-facing)" : "interno", b.tipo]), gVpc[b.vpc]); } });

  /* flujos permitidos: se leen de las reglas de entrada de los Security Groups */
  function miembros(sgId) {
    var o = []; insts.forEach(function (i) { if (A(i.sg).indexOf(sgId) >= 0 && nInst[i.id]) o.push(nInst[i.id]); });
    albs.forEach(function (b) { if (A(b.sg).indexOf(sgId) >= 0 && nAlb[b.nombre]) o.push(nAlb[b.nombre]); }); return o;
  }
  function entrada(dest, vpc, publico, listaSg, nombre) {
    listaSg.forEach(function (sid) {
      var sg = sgPorId[sid]; if (!sg) return;
      A(sg.entradas).filter(esObj).forEach(function (r) {
        var todo = String(r.proto) === "-1", icmp = /icmp/.test(String(r.proto)), unico = r.desde === r.hasta, adm = !todo && !icmp && unico && ADMIN[r.desde];
        var et = todo ? "todo el tráfico" : icmp ? "ICMP" : (r.proto === "udp" ? "UDP " : "") + (unico ? String(r.desde) : r.desde + "-" + r.hasta), tipo = adm ? "Administración" : "Tráfico permitido";
        A(r.cidrs).forEach(function (c) {
          var abierto = c === "0.0.0.0/0" || c === "::/0", origen;
          if (!abierto && esInterna(c)) return;
          if (!publico || !nIgw[vpc]) { if (abierto) avisos.push(nombre + ": " + sg.nombre + " permite " + et + " desde Internet, pero no tiene ruta pública."); return; }
          if (abierto && adm) avisos.push(nombre + ": " + sg.nombre + " permite " + (PUERTOS[r.desde] || "") + " " + r.desde + " desde cualquier dirección (0.0.0.0/0).");
          origen = abierto ? nInternet() : /\/32$/.test(c) ? nAdmin() : nRed(c);
          F(origen, nIgw[vpc], tipo, et); F(nIgw[vpc], dest, tipo, et);
        });
        A(r.grupos).forEach(function (g) { miembros(g).forEach(function (m) { F(m, dest, tipo, et); }); });
      });
    });
  }
  insts.forEach(function (i) { if (nInst[i.id]) entrada(nInst[i.id], i.vpc, i._pub, A(i.sg), i.nombre || i.id); });
  albs.forEach(function (b) { if (nAlb[b.nombre]) entrada(nAlb[b.nombre], b.vpc, b._pub, A(b.sg), b.nombre); });

  /* salidas de las subredes privadas: endpoints de tipo gateway y NAT */
  eps.forEach(function (e) {
    if (!gVpc[e.vpc]) return;
    var srv = String(e.servicio || "").split(".").pop().toUpperCase(), n = N("Endpoint de VPC", "Endpoint " + srv + (e.tipo === "Gateway" ? " (gateway)" : " (interfaz)"), une([e.id, "acceso a " + srv + " sin salir a Internet"]), gVpc[e.vpc]);
    insts.forEach(function (i) { var s = subPorId[i.subred]; if (s && nInst[i.id] && A(e.rutas).indexOf(tablaDe(s).id) >= 0 && !/^igw-/.test(salida(s))) F(nInst[i.id], n, "Registro y servicio", srv); });
  });
  insts.forEach(function (i) { var s = subPorId[i.subred], via = s ? salida(s) : ""; if (nInst[i.id] && nNat[via]) F(nInst[i.id], nNat[via], "Registro y servicio", "salida"); });

  /* servicios de la cuenta */
  trails.forEach(function (t) {
    var n = N("CloudTrail", "CloudTrail " + (t.nombre || ""), une([t.multirregion ? "multirregión" : "una región", t.validacion ? "validación de integridad" : "sin validación de integridad"]), nube);
    if (t.bucket) F(n, N("Almacenamiento S3", "Bucket de registros", une([t.bucket, "S3"]), nube), "Registro y servicio", "registros");
  });
  pres.forEach(function (b) { N("AWS Budgets", "AWS Budgets", une([b.nombre, b.limite ? Math.round(+b.limite) + " " + (b.unidad || "USD") + (b.periodo === "MONTHLY" ? "/mes" : "") : ""]), nube); });

  var enlaces = orden.map(function (k, n) {
    var f = acum[k], nums = f.et.filter(function (x) { return /^\d+$/.test(x); }).sort(function (a, b) { return a - b; }), resto = f.et.filter(function (x) { return !/^\d+$/.test(x); });
    var et = nums.length === 1 && !resto.length && PUERTOS[nums[0]] ? PUERTOS[nums[0]] + " " + nums[0] : nums.concat(resto).join(", ");
    return { id: id2("F", n + 1), de: f.de, a: f.a, etiqueta: corta(et, 40), tipo: f.tipo };
  });
  return { diagrama: { grupos: grupos, nodos: nodos, enlaces: enlaces }, avisos: avisos.filter(function (x, k, l) { return l.indexOf(x) === k; }) };
};

/* Deja coherente el diagrama después de editar las tablas: lo que estaba dentro de un contenedor borrado sube al contenedor
   padre (anteriores = lista de contenedores antes del cambio) y los flujos de un elemento borrado se eliminan. */
P.awsDepurar = function (anteriores) {
  var dg = datos(), gs = Object.create(null), ns = Object.create(null), previo = Object.create(null);
  (anteriores || []).forEach(function (g) { previo[g.id] = g.dentro || ""; });
  dg.grupos.forEach(function (g) { gs[g.id] = g; });
  function subir(id) { var k = 0; while (id && !gs[id] && k++ < 50) id = previo[id] || ""; return gs[id] ? id : ""; }
  dg.grupos.forEach(function (g) { g.dentro = g.dentro === g.id ? "" : subir(g.dentro); });
  dg.nodos.forEach(function (n) { n.dentro = subir(n.dentro); ns[n.id] = 1; });
  dg.enlaces = dg.enlaces.filter(function (e) { return ns[e.de] && ns[e.a]; });
  P.guardar();
};
})(typeof window !== "undefined" ? window : globalThis);
