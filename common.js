/* DARSR · módulo común (cálculo de riesgo, interfaz, XLSX). Sin dependencias. */
(function (root) {
"use strict";
/* ============ Modelo de cálculo (R = P × I) ============ */
function nivelDe(r){
  if (r >= 17) return {k:"critico", nombre:"Crítico", accion:"Intervenir ya"};
  if (r >= 10) return {k:"alto",    nombre:"Alto",    accion:"Intervenir pronto"};
  if (r >= 6)  return {k:"medio",   nombre:"Medio",   accion:"Mejorar controles"};
  return            {k:"bajo",    nombre:"Bajo",    accion:"Monitorear"};
}
function calc(p, i){ var r = p * i; return {r:r, n:nivelDe(r)}; }

var ISO = {
  "A.5.15":"Control de acceso","A.5.16":"Gestión de identidad","A.5.17":"Información de autenticación",
  "A.5.28":"Recopilación de evidencia","A.5.30":"Preparación TIC para la continuidad","A.5.34":"Privacidad y protección de datos personales",
  "A.6.3":"Concienciación y capacitación","A.7.1":"Perímetros de seguridad física","A.7.2":"Entrada física","A.7.4":"Monitoreo de seguridad física",
  "A.8.2":"Derechos de acceso privilegiado","A.8.3":"Restricción de acceso a la información","A.8.4":"Acceso al código fuente",
  "A.8.5":"Autenticación segura","A.8.6":"Gestión de la capacidad","A.8.7":"Protección contra malware","A.8.8":"Gestión de vulnerabilidades técnicas",
  "A.8.13":"Respaldo de la información","A.8.14":"Redundancia","A.8.15":"Registro (logging)","A.8.16":"Actividades de monitoreo",
  "A.8.20":"Seguridad de redes","A.8.22":"Segregación de redes","A.8.24":"Uso de criptografía"
};


var RA = { nivelDe: nivelDe, calc: calc, ISO: ISO };
var extra = {
  "A.5.1": "Políticas de seguridad de la información", "A.5.23": "Seguridad de la información en el uso de servicios en la nube",
  "A.5.24": "Planificación y preparación de la gestión de incidentes", "A.5.29": "Seguridad de la información durante una interrupción",
  "A.8.9": "Gestión de la configuración", "A.8.12": "Prevención de fuga de datos", "A.8.32": "Gestión de cambios"
};
Object.keys(extra).forEach(function (k) { ISO[k] = extra[k]; });

/* ---- CSV ---- */
RA.csvCell = function (v) {
  v = String(v == null ? "" : v);
  if (/^[=+\-@\t\r]/.test(v)) v = "'" + v;      // evita inyección de fórmulas al abrir en Excel
  return '"' + v.replace(/"/g, '""') + '"';
};
RA.csv = function (rows) { return "﻿" + rows.map(function (r) { return r.map(RA.csvCell).join(","); }).join("\r\n"); };

/* ---- XLSX mínimo (ZIP sin compresión + SpreadsheetML), sin librerías ---- */
var CRC = (function () { var t = [], c, n, k; for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(b) { var c = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function utf8(s) { return new TextEncoder().encode(s); }
function zip(files) {
  var parts = [], central = [], offset = 0;
  files.forEach(function (f) {
    var nb = utf8(f.name), crc = crc32(f.data), size = f.data.length;
    var lh = new Uint8Array(30 + nb.length), v = new DataView(lh.buffer);
    v.setUint32(0, 0x04034b50, true); v.setUint16(4, 20, true); v.setUint16(6, 0x0800, true); v.setUint16(8, 0, true);
    v.setUint16(10, 0, true); v.setUint16(12, 0x21, true); v.setUint32(14, crc, true); v.setUint32(18, size, true); v.setUint32(22, size, true);
    v.setUint16(26, nb.length, true); v.setUint16(28, 0, true); lh.set(nb, 30);
    var ch = new Uint8Array(46 + nb.length), c = new DataView(ch.buffer);
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true);
    c.setUint16(12, 0, true); c.setUint16(14, 0x21, true); c.setUint32(16, crc, true); c.setUint32(20, size, true); c.setUint32(24, size, true);
    c.setUint16(28, nb.length, true); c.setUint32(42, offset, true); ch.set(nb, 46);
    parts.push(lh, f.data); central.push(ch); offset += lh.length + size;
  });
  var cdSize = central.reduce(function (a, b) { return a + b.length; }, 0), end = new Uint8Array(22), e = new DataView(end.buffer);
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, cdSize, true); e.setUint32(16, offset, true);
  var all = parts.concat(central, [end]), total = all.reduce(function (a, b) { return a + b.length; }, 0), out = new Uint8Array(total), p = 0;
  all.forEach(function (b) { out.set(b, p); p += b.length; });
  return out;
}
function xml(s) { return String(s == null ? "" : s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function colName(n) { var s = ""; n++; while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }
function sheetXml(rows) {
  var widths = [];
  rows.forEach(function (r) { r.forEach(function (c, i) { widths[i] = Math.min(60, Math.max(widths[i] || 8, String(c == null ? "" : c).split("\n")[0].length + 2)); }); });
  var x = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">';
  if (widths.length) x += "<cols>" + widths.map(function (w, i) { return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>'; }).join("") + "</cols>";
  x += "<sheetData>";
  rows.forEach(function (r, ri) {
    x += '<row r="' + (ri + 1) + '">';
    r.forEach(function (c, ci) {
      var ref = colName(ci) + (ri + 1), st = ri === 0 ? 1 : 2;
      if (typeof c === "number" && isFinite(c)) x += '<c r="' + ref + '" s="' + st + '"><v>' + c + "</v></c>";
      else x += '<c r="' + ref + '" t="inlineStr" s="' + st + '"><is><t xml:space="preserve">' + xml(c) + "</t></is></c>";
    });
    x += "</row>";
  });
  return x + "</sheetData></worksheet>";
}
RA.xlsx = function (sheets) {
  var NS = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", used = {};
  var names = sheets.map(function (s, i) {
    var n = String(s.name || "Hoja" + (i + 1)).replace(/[\[\]:*?\/\\]/g, " ").trim().slice(0, 31) || "Hoja" + (i + 1), b = n, k = 2;
    while (used[n.toLowerCase()]) n = b.slice(0, 28) + " " + k++;
    used[n.toLowerCase()] = 1; return n;
  });
  var files = [];
  files.push({ name: "[Content_Types].xml", data: utf8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' + sheets.map(function (s, i) { return '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'; }).join("") + "</Types>") });
  files.push({ name: "_rels/.rels", data: utf8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>') });
  files.push({ name: "xl/workbook.xml", data: utf8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="' + NS + '" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' + names.map(function (n, i) { return '<sheet name="' + xml(n) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>'; }).join("") + "</sheets></workbook>") });
  files.push({ name: "xl/_rels/workbook.xml.rels", data: utf8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + sheets.map(function (s, i) { return '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>'; }).join("") + '<Relationship Id="rId' + (sheets.length + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>') });
  files.push({ name: "xl/styles.xml", data: utf8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="' + NS + '"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>') });
  sheets.forEach(function (s, i) { files.push({ name: "xl/worksheets/sheet" + (i + 1) + ".xml", data: utf8(sheetXml(s.rows)) }); });
  return zip(files);
};

/* ---- Proyecto completo (respaldo/restauración en JSON) ---- */
if (typeof document === "undefined") { root.RA = RA; if (typeof module !== "undefined" && module.exports) module.exports = RA; return; }

/* ============== Utilidades de interfaz (solo navegador) ============== */
function $(id) { return document.getElementById(id); }
function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; }
RA.$ = $; RA.el = el;
RA.chip = function (n, r) { return el("span", "chip " + n.k, n.nombre + " · " + r); };
RA.download = function (name, data, type) {
  var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data], { type: type })); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
};
RA.hoy = function () { return new Date().toLocaleDateString("es-CL"); };

RA.tema = function () {
  try { var t = localStorage.getItem("darsr.tema"); if (t) document.documentElement.setAttribute("data-theme", t); } catch (e) {}
};
RA.toggleTema = function () {
  var r = document.documentElement, oscuro = r.getAttribute("data-theme") === "dark" || (!r.getAttribute("data-theme") && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  var t = oscuro ? "light" : "dark"; r.setAttribute("data-theme", t); try { localStorage.setItem("darsr.tema", t); } catch (e) {}
};

RA.PAGINAS = [["index.html","Panel"],["alcance.html","Alcance"],["inventario.html","Inventario"],["identificacion.html","Identificación"],["matriz.html","Matriz"],["tratamiento.html","Tratamiento"],["migracion.html","Migración"],["verificacion.html","Verificación"],["politica.html","Política"],["documento.html","Documento"]];
RA.header = function (activa, acciones) {
  RA.tema();
  try {
    var params = new URLSearchParams(window.location.search);
    var tParam = params.get("theme") || params.get("tema");
    if (tParam === "light" || tParam === "dark") {
      document.documentElement.setAttribute("data-theme", tParam);
      try { localStorage.setItem("darsr.tema", tParam); } catch (e) {}
    }
  } catch (e) {}
  var h = $("top"); h.className = "top"; h.textContent = "";

  var topRow = el("div", "top-header-row");
  var b = el("div", "brand");
  var ns = "http://www.w3.org/2000/svg";
  function svgEl(tag, attrs) {
    var node = document.createElementNS(ns, tag);
    Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    return node;
  }
  var logo = svgEl("svg", { viewBox: "0 0 48 48", role: "img", "aria-label": "Logotipo DARSR" });
  logo.appendChild(svgEl("rect", { width: 48, height: 48, rx: 11, fill: "#2563eb" }));
  // Modern cybersecurity shield
  logo.appendChild(svgEl("path", { d: "M24 7 L38 12 V24 C38 33 29 39.5 24 41.5 C19 39.5 10 33 10 24 V12 Z", fill: "#1d4ed8", stroke: "#93c5fd", "stroke-width": "1.5" }));
  // AWS Cloud motif inside shield
  logo.appendChild(svgEl("path", { d: "M18 29 A3.5 3.5 0 0 1 20.5 24 A4.5 4.5 0 0 1 29 25 A3 3 0 0 1 28 30.5 H18 Z", fill: "#ffffff", opacity: ".95" }));
  // Security check / center beacon
  logo.appendChild(svgEl("circle", { cx: 24, cy: 21, r: 2.2, fill: "#f59e0b" }));
  b.appendChild(logo);

  var tWrap = el("div", "brand-text");
  var tTitle = el("div", "brand-title-wrap");
  tTitle.appendChild(el("h1", "", "DARSR"));
  tTitle.appendChild(el("span", "brand-badge", "AWS SGSI"));
  tWrap.appendChild(tTitle);
  tWrap.appendChild(el("p", "", "Migración segura a AWS · gestión de riesgos"));
  b.appendChild(tWrap);
  topRow.appendChild(b);

  var ac = el("div", "actions");
  var themeBtn;
  function updateThemeLabel() {
    if (!themeBtn) return;
    var isDark = document.documentElement.getAttribute("data-theme") === "dark" || (!document.documentElement.getAttribute("data-theme") && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    themeBtn.textContent = isDark ? "☀️ Claro" : "🌙 Oscuro";
    themeBtn.title = "Cambiar a modo " + (isDark ? "claro" : "oscuro");
  }

  (acciones || []).forEach(function (x) {
    var bt = el("button", x.cls || "", x.label);
    bt.type = "button";
    if (x.id) bt.id = x.id;
    if (x.aria) bt.setAttribute("aria-label", x.aria);
    bt.addEventListener("click", x.fn);
    ac.appendChild(bt);
  });

  themeBtn = el("button", "theme-toggle-btn", "Tema");
  themeBtn.type = "button";
  themeBtn.setAttribute("aria-label", "Cambiar tema claro u oscuro");
  themeBtn.addEventListener("click", function () {
    RA.toggleTema();
    updateThemeLabel();
  });
  updateThemeLabel();
  ac.appendChild(themeBtn);
  topRow.appendChild(ac);
  h.appendChild(topRow);

  var nav = el("nav", "nav");
  nav.setAttribute("aria-label", "Secciones");
  RA.PAGINAS.forEach(function (p) {
    var a = el("a", "", p[1]);
    a.href = p[0];
    if (p[0] === activa) a.setAttribute("aria-current", "page");
    nav.appendChild(a);
  });
  h.appendChild(nav);

  return ac;
};

/* ---- Matriz de calor 5×5 ---- */
RA.heat = function (cont, risks, modo) {
  cont.textContent = "";
  cont.setAttribute("role", "img");
  var etiqueta = modo === "inh" ? "Matriz de calor de riesgos inherentes" : "Matriz de calor de riesgos residuales";
  var datos = [];
  risks.forEach(function (x) {
    if (!x || typeof x !== "object") return;
    var p = modo === "inh" ? x.p : (x.pr || x.p), i = modo === "inh" ? x.i : (x.ir || x.i);
    p = +p; i = +i;
    if (x.id != null && isFinite(p) && Math.floor(p) === p && p >= 1 && p <= 5 && isFinite(i) && Math.floor(i) === i && i >= 1 && i <= 5) datos.push({ id: x.id, p: p, i: i });
  });
  var detalle = datos.map(function (x) { return x.id + ": P " + x.p + ", I " + x.i + "."; });
  cont.setAttribute("aria-label", etiqueta + (detalle.length ? ". " + detalle.join(" ") : ". Sin riesgos."));
  var mapa = {};
  datos.forEach(function (x) { var k = x.p + "-" + x.i; (mapa[k] = mapa[k] || []).push(x.id); });
  for (var p = 5; p >= 1; p--) {
    cont.appendChild(el("div", "ax", String(p)));
    for (var i = 1; i <= 5; i++) {
      var r = p * i, n = nivelDe(r), c = el("div", "hc " + n.k);
      c.title = "P=" + p + ", I=" + i + ", R=" + r + " (" + n.nombre + ")";
      (mapa[p + "-" + i] || []).forEach(function (id) { c.appendChild(el("span", "pill", id)); });
      c.appendChild(el("small", "", String(r))); cont.appendChild(c);
    }
  }
  cont.appendChild(el("div", "ax", ""));
  for (var j = 1; j <= 5; j++) cont.appendChild(el("div", "ax", "I = " + j));
};

/* ---- Tabla genérica: cols = [{h, f(row, i) -> texto | Node | [Node]}] ---- */
RA.table = function (cols, rows, vacio) {
  var w = el("div", "tablewrap"), t = el("table"), th = el("thead"), tr = el("tr");
  cols.forEach(function (c) { var h = el("th", c.cls || "", c.h); h.setAttribute("scope", "col"); tr.appendChild(h); }); th.appendChild(tr); t.appendChild(th);
  var tb = el("tbody");
  if (!rows.length) { var r0 = el("tr"), td = el("td", "empty", vacio || "Sin registros."); td.colSpan = cols.length; r0.appendChild(td); tb.appendChild(r0); }
  rows.forEach(function (row, idx) {
    var r = el("tr");
    cols.forEach(function (c) {
      var td = el("td", c.cls || ""), v = c.f(row, idx);
      if (Array.isArray(v)) v.forEach(function (n) { td.appendChild(n); });
      else if (v && v.nodeType) td.appendChild(v); else td.textContent = v == null ? "" : String(v);
      r.appendChild(td);
    });
    tb.appendChild(r);
  });
  t.appendChild(tb); w.appendChild(t); return w;
};

/* ---- CRUD genérico: formulario + tabla con editar/borrar ----
 * o = {mount, fields:[{k,label,type,options,req,placeholder,maxlength}], cols?, get, set, prefix, onChange, vacio, agregar, rowActions(row)->[{label,fn}]} */
RA.crud = function (o) {
  var root = el("div"), bar = el("div", "crudbar"), form = el("form", "crud-form"), tabla = el("div"), msg = el("div", "msg"), editando = null, inputs = {};
  form.hidden = true; form.noValidate = true; o.mount.appendChild(root);
  var add = el("button", "primary small", o.agregar || "＋ Agregar"); add.type = "button"; bar.appendChild(add);
  if (o.sinAgregar) add.hidden = true;
  root.appendChild(bar); root.appendChild(form); root.appendChild(tabla);

  function opts(f) { var v = typeof f.options === "function" ? f.options() : (f.options || []); return v.map(function (x) { return typeof x === "object" ? x : { v: x, l: x }; }); }
  function construir() {
    form.textContent = "";
    var grid = el("div", "crud-grid"); inputs = {};
    o.fields.forEach(function (f) {
      var box = el("div", "f-" + (f.type || "text")), lab = el("label", f.req ? "req" : "", f.label), ctl;
      var uid = "c" + Math.random().toString(36).slice(2, 8); lab.setAttribute("for", uid);
      if (f.type === "textarea") { ctl = el("textarea"); }
      else if (f.type === "select") { ctl = el("select"); opts(f).forEach(function (x) { var op = el("option", "", x.l); op.value = x.v; ctl.appendChild(op); }); }
      else if (f.type === "checks") {
        ctl = el("div", "checks"); lab.removeAttribute("for"); lab.id = uid + "-label"; ctl.id = uid; ctl.setAttribute("role", "group"); ctl.setAttribute("aria-labelledby", lab.id);
        var os = opts(f); if (!os.length) ctl.appendChild(el("span", "note", f.vacio || "Sin opciones disponibles."));
        os.forEach(function (x) { var l = el("label", "chk"), c = el("input"); c.type = "checkbox"; c.value = x.v; l.appendChild(c); l.appendChild(document.createTextNode(" " + x.l)); ctl.appendChild(l); });
      } else { ctl = el("input"); ctl.type = f.type || "text"; }
      if (f.placeholder) ctl.placeholder = f.placeholder;
      if (f.type !== "checks") { ctl.id = uid; if (f.maxlength || !f.type || f.type === "text" || f.type === "textarea") ctl.maxLength = f.maxlength || 400; }
      if (f.type === "number") { ctl.min = f.min != null ? f.min : 0; if (f.max != null) ctl.max = f.max; }
      inputs[f.k] = ctl; box.appendChild(lab); box.appendChild(ctl); grid.appendChild(box);
    });
    form.appendChild(grid); form.appendChild(msg);
    var ok = el("button", "primary", "Guardar"); ok.type = "submit"; var cx = el("button", "", "Cancelar"); cx.type = "button"; cx.addEventListener("click", cerrar);
    form.appendChild(ok); form.appendChild(document.createTextNode(" ")); form.appendChild(cx);
  }
  function setVal(f, v) {
    var c = inputs[f.k];
    if (f.toForm) v = f.toForm(v);
    if (f.type === "checks") Array.prototype.forEach.call(c.querySelectorAll("input"), function (i) { i.checked = (v || []).indexOf(i.value) >= 0; });
    else { c.value = v == null ? "" : v; if (f.type === "select" && c.selectedIndex < 0) c.selectedIndex = 0; }
  }
  function getVal(f) {
    var c = inputs[f.k], v;
    if (f.type === "checks") v = Array.prototype.filter.call(c.querySelectorAll("input"), function (i) { return i.checked; }).map(function (i) { return i.value; });
    else if (f.type === "number") v = c.value === "" ? "" : Number(c.value);
    else v = c.value.trim();
    return f.fromForm ? f.fromForm(v) : v;
  }
  function abrir(row) {
    construir(); editando = row ? row.id : null; msg.textContent = "";
    o.fields.forEach(function (f) { setVal(f, row ? row[f.k] : (f.def !== undefined ? f.def : "")); });
    form.hidden = false; var p = form.querySelector("input,select,textarea"); if (p && p.focus) p.focus();
  }
  function cerrar() { form.hidden = true; editando = null; }
  function siguienteId(lista) {
    var n = 0; lista.forEach(function (r) { var m = new RegExp("^" + o.prefix + "-(\\d+)$").exec(r.id || ""); if (m) n = Math.max(n, +m[1]); });
    return o.prefix + "-" + String(n + 1).padStart(2, "0");
  }
  add.addEventListener("click", function () { abrir(null); });
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var lista = o.get(), row = {};
    for (var i = 0; i < o.fields.length; i++) {
      var f = o.fields[i], v = getVal(f); row[f.k] = v;
      if (f.req && (v === "" || (Array.isArray(v) && !v.length))) { msg.textContent = "Completa el campo obligatorio: " + f.label + "."; return; }
    }
    if (o.validar) { var e = o.validar(row, lista, editando); if (e) { msg.textContent = e; return; } }
    if (editando) { lista = lista.map(function (r) { return r.id === editando ? Object.assign({}, r, row, { id: editando }) : r; }); }
    else { row.id = siguienteId(lista); lista = lista.concat([row]); }
    o.set(lista); cerrar(); dibujar(); if (o.onChange) o.onChange();
  });
  function dibujar() {
    var lista = o.get();
    var cols = (o.cols || o.fields.map(function (f) { return { h: f.label, f: function (r) { var v = r[f.k]; return Array.isArray(v) ? v.join(", ") : v; } }; })).slice();
    cols.push({ h: "Acciones", cls: "noprint", f: function (r) {
      var out = [], mk = function (txt, cls, fn) { var b = el("button", "small " + cls, txt); b.type = "button"; b.style.marginRight = "4px"; b.addEventListener("click", fn); out.push(b); };
      mk("Editar", "", function () { abrir(r); }); out[out.length - 1].setAttribute("aria-label", "Editar " + r.id);
      if (!o.sinBorrar) { mk("Borrar", "danger", function () { if (!window.confirm("¿Borrar " + r.id + "?")) return; o.set(o.get().filter(function (x) { return x.id !== r.id; })); dibujar(); if (o.onChange) o.onChange(); }); out[out.length - 1].setAttribute("aria-label", "Borrar " + r.id); }
      (o.rowActions ? o.rowActions(r) : []).forEach(function (a) { mk(a.label, a.cls || "", a.fn); });
      return out;
    } });
    tabla.textContent = ""; tabla.appendChild(RA.table(cols, o.filtro ? lista.filter(o.filtro) : lista, o.vacio));
  }
  dibujar();
  return { render: dibujar, abrir: abrir, toolbar: bar };
};

root.RA = RA;
})(typeof window !== "undefined" ? window : globalThis);
