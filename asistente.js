/* DARSR · Asistente con IA dentro del sitio.
   El panel envía la pregunta y un resumen del proyecto a /api/asistente (función del propio sitio, functions/api/asistente.js),
   que es la única que conoce la clave del servicio de IA. Aquí no hay ninguna clave. */
(function (root) {
"use strict";
var P = root.P, RA = root.RA, doc = root.document;
if (!P || !RA || !doc) return;
var el = RA.el, API = "api/asistente", KEY = "darsr.asistente", hist = [], ocupado = false, estado = null, ui = null;
try { var g = JSON.parse(root.sessionStorage.getItem(KEY) || "[]"); if (Array.isArray(g)) hist = g.filter(function (m) { return m && typeof m.texto === "string"; }).slice(-20); } catch (e) {}
function recordar() { try { root.sessionStorage.setItem(KEY, JSON.stringify(hist.slice(-20))); } catch (e) {} }
function c(t, n) { t = String(t == null ? "" : t).replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1) + "…" : t; }

/* Resumen compacto del proyecto para la IA: sin integrantes ni docente, y sin nada que no esté ya en el sistema. */
function contexto() {
  var d = P.d(), L = [], ni = P.niveles("inh"), nr = P.niveles("res"), pr = d.verificacion.pruebas, dg = d.migracion.diagrama || { nodos: [], enlaces: [] };
  function nivel(n) { return n.critico + " críticos, " + n.alto + " altos, " + n.medio + " medios y " + n.bajo + " bajos"; }
  L.push("Organización: " + c(d.meta.org, 60) + " · grupo " + P.g() + " · criterio de aceptación: riesgo residual ≤ " + P.umbral() + " (R = P × I, escala 1 a 25)");
  L.push("Página que está mirando el usuario: " + c(doc.title, 60));
  L.push("Riesgos inherentes: " + nivel(ni) + ". Riesgos residuales verificados: " + nivel(nr) + ".");
  L.push("Avance de la migración: " + P.avance() + " %. Pruebas aprobadas: " + pr.filter(function (t) { return t.resultado === "Aprobada"; }).length + " de " + pr.length + ".");
  L.push("ALCANCE: " + c(d.alcance.alcance, 420));
  L.push("ACTIVOS: " + d.activos.map(function (a) { return a.id + " " + c(a.nombre, 38) + " (" + c(a.zona, 20) + ")"; }).join("; "));
  L.push("FALENCIAS (id [activo] falencia):"); d.hallazgos.forEach(function (h) { L.push(h.id + " [" + h.activo + "] " + c(h.falencia, 100)); });
  L.push("RIESGOS (id | activo | amenaza | inherente | residual | estado | tratamiento y control | controles ISO | estado del control):");
  d.riesgos.forEach(function (r) {
    var i = P.inh(r), s = P.resid(r);
    L.push([r.id, r.activo, c(r.amenaza, 90), i.r + " " + i.n.nombre, s.r + " " + s.n.nombre, P.estadoRiesgo(r), r.tratamiento + ": " + c(r.control, 120), (r.iso || []).join(", "), r.estadoControl || ""].join(" | "));
  });
  L.push("ETAPAS DE LA MIGRACIÓN: " + d.migracion.etapas.map(function (e) { return e.id + " " + c(e.nombre, 40) + " (" + e.estado + ")"; }).join("; "));
  L.push("ARQUITECTURA AWS: región " + d.migracion.arq.region + ", VPC " + d.migracion.arq.vpc + ", subred pública " + d.migracion.arq.subredPublica + ", subred privada " + d.migracion.arq.subredPrivada + ". " + c(d.migracion.arq.descripcion, 380));
  var nom = {}; dg.nodos.forEach(function (n) { nom[n.id] = n.nombre; });
  if (dg.enlaces.length) L.push("FLUJOS PERMITIDOS: " + dg.enlaces.map(function (f) { return c(nom[f.de], 30) + " → " + c(nom[f.a], 30) + (f.etiqueta ? " (" + f.etiqueta + ")" : ""); }).join("; "));
  L.push("PRUEBAS (id → riesgo: resultado · prueba):"); pr.forEach(function (t) { L.push(t.id + " → " + t.riesgo + ": " + t.resultado + " · " + c(t.prueba, 110)); });
  L.push("POLÍTICAS ESPECÍFICAS: " + d.politica.especificas.map(function (p) { return p.id + " (" + p.ambito + ") " + c(p.titulo, 80) + " → mitiga " + (p.riesgos || []).join(", "); }).join("; "));
  return L.join("\n").slice(0, 13500);
}

/* Texto de la respuesta: se escribe como texto (nunca como HTML); solo se reconoce **negrita**. */
function pintarTexto(caja, t) {
  String(t).split(/(\*\*[^*\n]+\*\*)/).forEach(function (tr) {
    var m = /^\*\*([^*\n]+)\*\*$/.exec(tr); if (m) caja.appendChild(el("b", "", m[1])); else if (tr) caja.appendChild(doc.createTextNode(tr.replace(/^#{1,4}\s+/gm, "").replace(/`/g, "")));
  });
}
function burbuja(rol, t, cls) { var b = el("div", "asis-msg " + (rol === "usuario" ? "yo" : "ia") + (cls ? " " + cls : "")); pintarTexto(b, t); ui.lista.appendChild(b); ui.lista.scrollTop = ui.lista.scrollHeight; return b; }
function aviso(t) { ui.aviso.textContent = t || ""; ui.aviso.hidden = !t; }
function pintarHistorial() {
  ui.lista.textContent = "";
  if (!hist.length) {
    ui.lista.appendChild(el("p", "asis-intro", "Pregúntame por los riesgos, los controles ISO 27001, la migración a AWS o las pruebas de este proyecto."));
    var caja = el("div", "asis-sug");
    ["¿Qué riesgos tenían el nivel más alto y cómo quedaron?", "Explícame la arquitectura de AWS y sus flujos", "¿Qué controles ISO cubren la inyección SQL?", "¿Qué preguntas podría hacer el docente en la defensa?"].forEach(function (s) {
      var b = el("button", "small", s); b.type = "button"; b.addEventListener("click", function () { enviar(s); }); caja.appendChild(b);
    });
    ui.lista.appendChild(caja); return;
  }
  hist.forEach(function (m) { burbuja(m.rol, m.texto); });
}
function comprobar() {
  if (estado !== null) return;
  estado = "…";
  if (!/^https?:$/.test(root.location.protocol)) { estado = "no"; aviso("El asistente funciona en el sitio publicado (Cloudflare Pages), no al abrir los archivos directamente."); return; }
  root.fetch(API, { headers: { Accept: "application/json" } }).then(function (r) { return r.ok ? r.json() : { disponible: false }; }).then(function (j) {
    estado = j && j.disponible ? "si" : "no";
    if (estado === "no") aviso("El asistente aún no está activo en este despliegue: falta configurar el secreto GROQ_API_KEY en Cloudflare Pages (ver README).");
  }).catch(function () { estado = "no"; aviso("No se pudo contactar al asistente. En una copia local no está disponible."); });
}
function enviar(t) {
  t = String(t || ui.txt.value).trim(); if (!t || ocupado) return;
  if (/(contrase|password|clave|token|secret)\S*\s*[:=]\s*\S{4,}|AKIA[0-9A-Z]{12,}|ASIA[0-9A-Z]{12,}|gsk_[A-Za-z0-9]{20,}/i.test(t)) { aviso("Parece que tu mensaje incluye una clave o contraseña: quítala antes de enviarlo."); return; }
  if (!hist.length) ui.lista.textContent = "";
  aviso(""); ocupado = true; ui.btn.disabled = true; ui.txt.value = "";
  var previo = hist.slice(-8); hist.push({ rol: "usuario", texto: t }); burbuja("usuario", t);
  var espera = burbuja("asistente", "Pensando…", "espera");
  root.fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pregunta: t, historial: previo, contexto: contexto() }) })
    .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
    .then(function (x) {
      espera.remove();
      if (!x.ok || !x.j.respuesta) { hist.pop(); aviso(x.j.error || "El asistente no pudo responder. Intenta de nuevo."); ui.txt.value = t; return; }
      hist.push({ rol: "asistente", texto: x.j.respuesta }); burbuja("asistente", x.j.respuesta); recordar();
    })
    .catch(function () { espera.remove(); hist.pop(); aviso("No se pudo contactar al asistente."); ui.txt.value = t; })
    .then(function () { ocupado = false; ui.btn.disabled = false; ui.txt.focus(); });
}
function construir() {
  var lanzador = el("button", "asis-lanzador noprint", "Asistente"); lanzador.type = "button"; lanzador.id = "asisAbrir"; lanzador.setAttribute("aria-haspopup", "dialog"); lanzador.setAttribute("aria-expanded", "false");
  var panel = el("section", "asis-panel noprint"); panel.id = "asisPanel"; panel.hidden = true; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Asistente del proyecto");
  var cab = el("div", "asis-cab"), tit = el("b", "", "Asistente"), nueva = el("button", "small", "Nueva conversación"), cerrar = el("button", "small", "Cerrar");
  nueva.type = "button"; cerrar.type = "button"; cerrar.setAttribute("aria-label", "Cerrar el asistente"); cab.appendChild(tit); cab.appendChild(nueva); cab.appendChild(cerrar);
  var lista = el("div", "asis-lista"); lista.setAttribute("aria-live", "polite");
  var av = el("div", "asis-aviso"); av.hidden = true; av.setAttribute("role", "status");
  var form = el("form", "asis-form"), txt = el("textarea"), btn = el("button", "primary", "Enviar");
  txt.rows = 2; txt.maxLength = 800; txt.placeholder = "Escribe tu pregunta…"; txt.setAttribute("aria-label", "Pregunta para el asistente"); btn.type = "submit"; form.appendChild(txt); form.appendChild(btn);
  var pie = el("p", "asis-pie", "Respuestas generadas por IA (Groq): revísalas antes de usarlas. Tu pregunta y un resumen del proyecto se envían a ese servicio; no escribas contraseñas.");
  [cab, lista, av, form, pie].forEach(function (x) { panel.appendChild(x); });
  doc.body.appendChild(lanzador); doc.body.appendChild(panel);
  ui = { panel: panel, lista: lista, aviso: av, txt: txt, btn: btn };
  function abrir(si) { panel.hidden = !si; lanzador.setAttribute("aria-expanded", si ? "true" : "false"); if (si) { pintarHistorial(); comprobar(); txt.focus(); } else lanzador.focus(); }
  lanzador.addEventListener("click", function () { abrir(panel.hidden); });
  cerrar.addEventListener("click", function () { abrir(false); });
  nueva.addEventListener("click", function () { hist = []; recordar(); pintarHistorial(); aviso(estado === "no" ? ui.aviso.textContent : ""); txt.focus(); });
  form.addEventListener("submit", function (ev) { ev.preventDefault(); enviar(); });
  txt.addEventListener("keydown", function (ev) { if (ev.key === "Enter" && !ev.shiftKey) { ev.preventDefault(); enviar(); } });
  panel.addEventListener("keydown", function (ev) { if (ev.key === "Escape") abrir(false); });
}
P.asistenteContexto = contexto;
if (doc.body) construir(); else doc.addEventListener("DOMContentLoaded", construir);
})(typeof window !== "undefined" ? window : globalThis);
