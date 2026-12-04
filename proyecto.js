/* DARSR · modelo de datos del proyecto, catálogo ISO/IEC 27001:2022, cálculos y caso precargado (TecnoNorte). Sin dependencias. */
(function (root) {
"use strict";
var RA = root.RA, P = {};
var KEY = "darsr.proyecto", KEY_RESP = "darsr.proyecto.respaldo";

/* ===== Catálogo de controles del Anexo A de ISO/IEC 27001:2022 (93 controles) ===== */
var ISO = {
"A.5.1":"Políticas de seguridad de la información","A.5.2":"Roles y responsabilidades de seguridad de la información","A.5.3":"Segregación de funciones","A.5.4":"Responsabilidades de la dirección","A.5.5":"Contacto con las autoridades","A.5.6":"Contacto con grupos de interés especial","A.5.7":"Inteligencia de amenazas","A.5.8":"Seguridad de la información en la gestión de proyectos","A.5.9":"Inventario de información y otros activos asociados","A.5.10":"Uso aceptable de la información y otros activos","A.5.11":"Devolución de activos","A.5.12":"Clasificación de la información","A.5.13":"Etiquetado de la información","A.5.14":"Transferencia de información","A.5.15":"Control de acceso","A.5.16":"Gestión de identidad","A.5.17":"Información de autenticación","A.5.18":"Derechos de acceso","A.5.19":"Seguridad de la información en las relaciones con proveedores","A.5.20":"Abordar la seguridad en los acuerdos con proveedores","A.5.21":"Gestión de la seguridad en la cadena de suministro TIC","A.5.22":"Seguimiento, revisión y gestión de cambios de servicios de proveedores","A.5.23":"Seguridad de la información para el uso de servicios en la nube","A.5.24":"Planificación y preparación de la gestión de incidentes","A.5.25":"Evaluación y decisión sobre eventos de seguridad","A.5.26":"Respuesta a incidentes de seguridad","A.5.27":"Aprendizaje de los incidentes de seguridad","A.5.28":"Recopilación de evidencia","A.5.29":"Seguridad de la información durante una interrupción","A.5.30":"Preparación de las TIC para la continuidad del negocio","A.5.31":"Requisitos legales, estatutarios, reglamentarios y contractuales","A.5.32":"Derechos de propiedad intelectual","A.5.33":"Protección de registros","A.5.34":"Privacidad y protección de datos personales","A.5.35":"Revisión independiente de la seguridad de la información","A.5.36":"Cumplimiento de políticas, reglas y normas","A.5.37":"Procedimientos operativos documentados",
"A.6.1":"Selección del personal","A.6.2":"Términos y condiciones de empleo","A.6.3":"Concienciación, educación y capacitación","A.6.4":"Proceso disciplinario","A.6.5":"Responsabilidades tras la terminación o cambio de empleo","A.6.6":"Acuerdos de confidencialidad","A.6.7":"Trabajo remoto","A.6.8":"Reporte de eventos de seguridad de la información",
"A.7.1":"Perímetros de seguridad física","A.7.2":"Entrada física","A.7.3":"Seguridad de oficinas, salas e instalaciones","A.7.4":"Monitoreo de la seguridad física","A.7.5":"Protección contra amenazas físicas y ambientales","A.7.6":"Trabajo en áreas seguras","A.7.7":"Escritorio y pantalla limpios","A.7.8":"Emplazamiento y protección de equipos","A.7.9":"Seguridad de los activos fuera de las instalaciones","A.7.10":"Medios de almacenamiento","A.7.11":"Servicios de apoyo","A.7.12":"Seguridad del cableado","A.7.13":"Mantenimiento de equipos","A.7.14":"Eliminación o reutilización segura de equipos",
"A.8.1":"Dispositivos finales de usuario","A.8.2":"Derechos de acceso privilegiado","A.8.3":"Restricción de acceso a la información","A.8.4":"Acceso al código fuente","A.8.5":"Autenticación segura","A.8.6":"Gestión de la capacidad","A.8.7":"Protección contra malware","A.8.8":"Gestión de vulnerabilidades técnicas","A.8.9":"Gestión de la configuración","A.8.10":"Eliminación de información","A.8.11":"Enmascaramiento de datos","A.8.12":"Prevención de fuga de datos","A.8.13":"Respaldo de la información","A.8.14":"Redundancia de instalaciones de procesamiento","A.8.15":"Registro de actividad (logging)","A.8.16":"Actividades de monitoreo","A.8.17":"Sincronización de relojes","A.8.18":"Uso de programas de utilidad privilegiados","A.8.19":"Instalación de software en sistemas operativos","A.8.20":"Seguridad de redes","A.8.21":"Seguridad de los servicios de red","A.8.22":"Segregación de redes","A.8.23":"Filtrado web","A.8.24":"Uso de criptografía","A.8.25":"Ciclo de vida de desarrollo seguro","A.8.26":"Requisitos de seguridad de las aplicaciones","A.8.27":"Arquitectura de sistemas seguros y principios de ingeniería","A.8.28":"Codificación segura","A.8.29":"Pruebas de seguridad en el desarrollo y la aceptación","A.8.30":"Desarrollo externalizado","A.8.31":"Separación de entornos de desarrollo, prueba y producción","A.8.32":"Gestión de cambios","A.8.33":"Información de prueba","A.8.34":"Protección de los sistemas de información durante las pruebas de auditoría"
};
P.ISO = ISO; RA.ISO = ISO;
P.CLASIF = ["Pública", "Interna", "Confidencial", "Restringida"];
P.TIPOS = ["Red", "Servidor", "Aplicación", "Datos", "Estación de trabajo", "Servicio externo"];
P.TRAT = ["Mitigar", "Evitar", "Transferir", "Aceptar"];
P.ESTADOS = ["Pendiente", "En curso", "Completada", "Bloqueada"];
P.CTRL = ["Pendiente", "En curso", "Implementado"];
P.RESULT = ["Pendiente", "Aprobada", "Fallida"];
P.PROB = ["1 · Muy improbable (sin antecedentes ni facilidad de explotación)", "2 · Improbable (requiere condiciones especiales)", "3 · Posible (vulnerabilidad conocida, sin intentos documentados)", "4 · Probable (vulnerabilidad expuesta y de explotación conocida)", "5 · Casi seguro (explotable sin autenticación con herramientas públicas)"];
P.IMP = ["1 · Insignificante (sin efecto en datos ni servicio)", "2 · Menor (efecto limitado y recuperable)", "3 · Moderado (interrupción parcial o exposición acotada)", "4 · Mayor (exposición de datos personales o pérdida de servicio)", "5 · Crítico (compromiso total de datos personales o del servicio, con consecuencias legales)"];

/* ===== Caso precargado: TecnoNorte. «N» se reemplaza por el número de grupo en Alcance. ===== */
/* Estado de cada control tras la migración (04-12-2026). R-06 implementado con dominio y certificado de Let's Encrypt. En curso:
   R-08 (falta minimizar los datos del checkout y publicar el aviso de privacidad) y R-16 (MFA en root y usuario IAM no disponibles en AWS Academy). */
var EN_CURSO = { "08": 1, "16": 1 };
function R(id, ambito, activo, amenaza, vuln, hall, p, i, fuente, trat, control, iso, resp) {
  return { id: id, ambito: ambito, activo: activo, amenaza: amenaza, vulnerabilidad: vuln, hallazgos: hall, p: p, i: i, fuente: fuente,
    tratamiento: trat, control: control, iso: iso, responsable: resp, estadoControl: EN_CURSO[id.slice(-2)] ? "En curso" : "Implementado", nuevoTratamiento: "" };
}
P.semilla = function () {
  var web = "Administrador de la tienda", bd = "Administrador de BD", red = "Administrador de red";
  return {
    app: "DARSR", version: 1,
    meta: { org: "TecnoNorte", titulo: "Migración segura de la infraestructura on premise a AWS", grupo: "1", integrantes: ["Matias Nonque", "Diego Barraza", "Sergio Cubelli"],
      docente: "Daniel Ruz Moreno", asignatura: "Diseño de Arquitectura de Redes Seguras", sede: "La Serena", urlSistema: "https://darsr-grupo1.pages.dev", urlRepo: "https://github.com/matiasNon/darsr-grupo1", urlTienda: "https://darsr-g1.academiafightclub.cl", fecha: "" },
    alcance: {
      alcance: "El SGSI cubre la tienda web TecnoNorte (aplicación PHP), su base de datos darsr_tienda (MariaDB) y la infraestructura de red on premise que los soporta (router de borde, switches, DMZ, LAN de usuarios y LAN de servidores), además de su migración a la VPC 10.1.0.0/16 en AWS (cuenta del grupo). Incluye los datos personales de clientes (nombre, RUT, correo, teléfono y dirección). Queda fuera la infraestructura del proveedor de Internet y los dispositivos personales del personal.",
      objetivos: "1. Migrar la tienda y la base de datos a AWS sin perder datos ni disponibilidad.\n2. Corregir las falencias de seguridad detectadas antes de exponer el servicio en la nube.\n3. Proteger los datos personales de los clientes (Ley 21.719) y mantener trazabilidad de la actividad.\n4. Mantener el costo dentro de la capa gratuita de AWS.\n5. Demostrar con pruebas que los riesgos quedan bajo el criterio de aceptación.",
      umbral: 9,
      criterio: "Se acepta un riesgo residual de nivel Medio o inferior (R ≤ 9, escala 1–25). Todo riesgo residual Alto (10–16) o Crítico (17–25) exige un nuevo tratamiento y su aprobación explícita. Los riesgos sobre datos personales no se aceptan por encima de R = 6."
    },
    activos: [
      { id: "A-01", diagrama: "Sí", nombre: "Router de borde", tipo: "Red", zona: "Internet / ISP", ip: "200.100.0.6/29 (G0/0.100); G0/0.99 con IP del proveedor", servicio: "Cisco IOS: NAT inside/outside, gateway de la DMZ", clasif: "Interna", responsable: red },
      { id: "A-02", diagrama: "Sí", nombre: "Switch DMZ", tipo: "Red", zona: "DMZ", ip: "—", servicio: "Cisco: VLAN 99 y 100, troncal hacia el router", clasif: "Interna", responsable: red },
      { id: "A-03", diagrama: "Sí", nombre: "Servidor web", tipo: "Servidor", zona: "DMZ", ip: "200.100.0.1/29", servicio: "Ubuntu Server 24.04: Apache 2.4 + PHP 8.3 (80), SSH (22)", clasif: "Confidencial", responsable: web },
      { id: "A-04", diagrama: "Sí", nombre: "Servidor de base de datos", tipo: "Servidor", zona: "DMZ", ip: "200.100.0.3/29", servicio: "Ubuntu Server 24.04: MariaDB 10.11 (3306), SSH (22)", clasif: "Restringida", responsable: bd },
      { id: "A-05", diagrama: "No", nombre: "Aplicación tienda web TecnoNorte", tipo: "Aplicación", zona: "DMZ", ip: "200.100.0.1/29", servicio: "index, carrito, checkout, admin, config, backup/ (HTTP 80)", clasif: "Confidencial", responsable: web },
      { id: "A-06", diagrama: "No", nombre: "Base de datos darsr_tienda", tipo: "Datos", zona: "DMZ", ip: "200.100.0.3/29", servicio: "Tablas productos, clientes (RUT y datos personales), pedidos, detalle_pedido", clasif: "Restringida", responsable: bd },
      { id: "A-07", diagrama: "No", nombre: "Router (gateways LAN)", tipo: "Red", zona: "LAN Usuarios", ip: "192.168.10.1/24 (G0/1, DHCP); 192.168.20.1/24 (G0/2)", servicio: "Gateway VLAN 10 y VLAN 20; servidor DHCP de usuarios", clasif: "Interna", responsable: red },
      { id: "A-08", diagrama: "Sí", nombre: "Switch de acceso VLAN 10", tipo: "Red", zona: "LAN Usuarios", ip: "—", servicio: "Cisco: puertos de acceso VLAN 10", clasif: "Interna", responsable: red },
      { id: "A-09", diagrama: "Sí", nombre: "Estación de trabajo / auditoría", tipo: "Estación de trabajo", zona: "LAN Usuarios", ip: "DHCP (192.168.10.0/24)", servicio: "Cliente de la LAN de usuarios y equipo de auditoría", clasif: "Interna", responsable: "Personal TI" },
      { id: "A-10", diagrama: "Sí", nombre: "Switch 2 de acceso VLAN 20", tipo: "Red", zona: "LAN Servidores", ip: "—", servicio: "Cisco: puertos de acceso VLAN 20", clasif: "Interna", responsable: red },
      { id: "A-11", diagrama: "Sí", nombre: "Servidor de archivos", tipo: "Servidor", zona: "LAN Servidores", ip: "192.168.20.10/24", servicio: "Ubuntu Server: Samba (445), carpetas compartidas, SSH (22)", clasif: "Confidencial", responsable: "Administrador de servidores" },
      { id: "A-12", diagrama: "Sí", nombre: "Enlace de Internet (ISP)", tipo: "Servicio externo", zona: "Internet / ISP", ip: "IP del proveedor", servicio: "Enlace WAN conectado al Switch DMZ (VLAN 99)", clasif: "Pública", responsable: "Proveedor de Internet" }
    ],
    zonas: [
      { id: "Z-01", nombre: "Internet / ISP", detalle: "VLAN 99", nota: "" },
      { id: "Z-02", nombre: "DMZ", detalle: "200.100.0.0/29 · VLAN 100", nota: "Web y BD en el mismo segmento, sin filtrado (H-07, H-14)" },
      { id: "Z-03", nombre: "LAN Usuarios", detalle: "192.168.10.0/24 · VLAN 10", nota: "" },
      { id: "Z-04", nombre: "LAN Servidores", detalle: "192.168.20.0/24 · VLAN 20", nota: "" }
    ],
    enlaces: [
      { id: "L-01", de: "A-12", a: "A-01", etiqueta: "WAN", curva: "No" },
      { id: "L-02", de: "A-01", a: "A-02", etiqueta: "G0/0.100", curva: "No" },
      { id: "L-03", de: "A-01", a: "A-08", etiqueta: "G0/1", curva: "No" },
      { id: "L-04", de: "A-01", a: "A-10", etiqueta: "G0/2", curva: "No" },
      { id: "L-05", de: "A-02", a: "A-03", etiqueta: "", curva: "No" },
      { id: "L-06", de: "A-02", a: "A-04", etiqueta: "", curva: "No" },
      { id: "L-07", de: "A-08", a: "A-09", etiqueta: "", curva: "No" },
      { id: "L-08", de: "A-10", a: "A-11", etiqueta: "", curva: "No" }
    ],
    posiciones: { topo: { "A-12": [30, 150], "A-01": [210, 157], "A-02": [410, 100], "A-03": [570, 62], "A-04": [570, 130], "A-08": [230, 290], "A-09": [40, 283], "A-10": [480, 290], "A-11": [660, 290] }, aws: {} },
    hallazgos: [
      { id: "H-01", activo: "A-05", tipo: "Tienda web", falencia: "Inyección SQL en el buscador de productos", amenaza: "Un atacante sin cuenta manipula la consulta para leer o modificar la base de datos", evidencia: "web/index.php líneas 2–4: $q llega de $_GET['q'] (línea 2), se concatena en \"SELECT * FROM productos WHERE nombre LIKE '%$q%' ORDER BY id\" (línea 3) y se ejecuta con $db->query (línea 4), sin validar ni consulta preparada. Comprobado en una réplica local: ' OR 1=1 devuelve los 8 productos y un UNION SELECT entrega RUT de clientes." },
      { id: "H-02", activo: "A-06", tipo: "Base de datos", falencia: "Usuario de aplicación con todos los privilegios y acceso desde cualquier host", amenaza: "Con la credencial filtrada se controla todo el servidor de BD y se accede desde cualquier lugar", evidencia: "bd/darsr_tienda.sql línea 65: CREATE USER IF NOT EXISTS 'tienda'@'%' (acceso desde cualquier host); línea 66: GRANT ALL PRIVILEGES ON *.* TO 'tienda'@'%'. La especificación de la base de datos lo confirma (fila «Usuario de aplicación»)." },
      { id: "H-03", activo: "A-05", tipo: "Tienda web", falencia: "Panel de administración sin autenticación", amenaza: "Cualquier visitante lista pedidos con nombre, RUT, correo, teléfono y dirección de los clientes", evidencia: "web/admin.php líneas 1–3: incluye header.php y consulta pedidos y clientes sin comprobar sesión ni credenciales; las líneas 7–8 muestran RUT, correo, teléfono y dirección. El enlace «Admin» está en el menú público (web/header.php línea 20). Comprobado en una réplica local: GET /admin.php responde 200 sin credenciales." },
      { id: "H-04", activo: "A-05", tipo: "Tienda web", falencia: "Respaldo de configuración publicado en el sitio", amenaza: "Descarga directa de las credenciales de la base de datos", evidencia: "web/backup/config.php.bak es idéntico a config.php (líneas 4–7: servidor, usuario, clave y base). README.md línea 28 (cp -r web/* /var/www/html/) lo publica y Apache no ejecuta la extensión .bak. Comprobado en una réplica local: /backup/config.php.bak responde 200 y entrega el código en texto plano." },
      { id: "H-05", activo: "A-05", tipo: "Tienda web", falencia: "Credenciales de la BD escritas en el código y con clave débil", amenaza: "Filtración por el repositorio, el respaldo o el servidor; clave adivinable", evidencia: "web/config.php líneas 5–6: $DB_USER y $DB_PASS definidos en texto plano (valor omitido en este documento: clave débil y predecible). La misma clave se repite en web/backup/config.php.bak línea 6 y en bd/darsr_tienda.sql línea 65." },
      { id: "H-06", activo: "A-03", tipo: "Arquitectura", falencia: "Tráfico en HTTP sin cifrado", amenaza: "Interceptación de datos personales del checkout y de la sesión del carrito", evidencia: "Especificación de la tienda (fila «Tecnología»): Apache + PHP por HTTP, puerto 80; no se define HTTPS (443). El despliegue de README.md (líneas 25–29) no instala certificado ni TLS, y el formulario de web/checkout.php (líneas 23–30) envía nombre, RUT, correo, teléfono y dirección por ese canal." },
      { id: "H-07", activo: "A-04", tipo: "Arquitectura", falencia: "Servidor de base de datos en la DMZ con dirección IP pública", amenaza: "MariaDB (3306) alcanzable desde Internet y desde el servidor web comprometido", evidencia: "Especificación (tabla de equipos): base de datos en 200.100.0.3/29, segmento DMZ, con MariaDB en 3306. web/config.php línea 4 confirma esa dirección; README.md líneas 34–35 pide abrir bind-address a conexiones remotas y bd/darsr_tienda.sql línea 65 acepta al usuario desde cualquier origen." },
      { id: "H-08", activo: "A-05", tipo: "Tienda web", falencia: "Sin protección CSRF y sesión sin endurecer", amenaza: "Acciones forzadas en nombre del usuario; robo o fijación de sesión", evidencia: "Sin token CSRF: web/index.php líneas 14–17 (agregar), web/carrito.php líneas 2–3 (agregar por POST y quitar por GET, enlace en la línea 11) y web/checkout.php líneas 3 y 23–30. web/config.php línea 14 llama session_start() sin Secure, HttpOnly ni SameSite. Comprobado en una réplica local: POST y GET sin token aceptados y Set-Cookie solo con path=/." },
      { id: "H-09", activo: "A-05", tipo: "Tienda web", falencia: "Compra sin transacción ni verificación de stock", amenaza: "Pedidos parciales o stock negativo ante fallos o compras simultáneas", evidencia: "web/checkout.php líneas 4–15: inserta cliente (4–6), pedido (11) y detalle (13) y descuenta stock (14) sin transacción ni comprobar existencias o errores; web/carrito.php línea 2 no limita la cantidad. Comprobado en una réplica local: 9 unidades de un producto con stock 6 generan el pedido y dejan el stock en -3." },
      { id: "H-10", activo: "A-05", tipo: "Tienda web", falencia: "Mensajes de error técnicos mostrados al usuario", amenaza: "Divulgación de la IP interna y de detalles del motor de BD", evidencia: "web/config.php línea 11: die('Error de conexion a ' . $DB_HOST . ': ' . $db->connect_error) muestra el servidor de BD; web/index.php línea 19 imprime $db->error. Comprobado en una réplica local: q=' muestra el error de sintaxis de MariaDB y, con la BD detenida, la página muestra el servidor y el error de conexión." },
      { id: "H-11", activo: "A-06", tipo: "Base de datos", falencia: "Datos personales sin cifrado ni minimización", amenaza: "Exposición de RUT, correo, teléfono y dirección ante cualquier acceso a la BD", evidencia: "bd/darsr_tienda.sql líneas 12–20: la tabla clientes guarda rut, email, telefono y direccion en texto plano (líneas 15–18), con 6 registros en las líneas 51–57. web/admin.php líneas 7–8 los muestra completos, sin enmascarar, y el formulario de web/checkout.php (líneas 23–30) no incluye aviso de privacidad." },
      { id: "H-12", activo: "A-01", tipo: "Arquitectura", falencia: "Credenciales por defecto en todos los equipos (usuario y clave iguales)", amenaza: "Acceso administrativo trivial por fuerza bruta o conocimiento público", evidencia: "Pauta, «Recursos entregados por el docente» (tercer punto): todos los servidores y equipos usan el mismo usuario y la misma clave de laboratorio, iguales entre sí (valor omitido). Afecta al router, los switches, el servidor web, la base de datos y el servidor de archivos." },
      { id: "H-13", activo: "A-03", tipo: "Arquitectura", falencia: "SSH (22) publicado en servidores de la DMZ sin restricción de origen", amenaza: "Intentos de fuerza bruta y acceso remoto no autorizado", evidencia: "Especificación (tabla de equipos): servidor web 200.100.0.1/29 y base de datos 200.100.0.3/29 exponen SSH (22) en la DMZ; no se documenta ACL, firewall ni VPN que limite el origen. Se agrava con las credenciales por defecto (H-12)." },
      { id: "H-14", activo: "A-02", tipo: "Arquitectura", falencia: "Servidor web y BD en el mismo segmento, sin filtrado entre ambos", amenaza: "El compromiso de uno habilita el movimiento lateral hacia el otro", evidencia: "Especificación (tablas de zonas y de equipos): servidor web 200.100.0.1 y base de datos 200.100.0.3 comparten 200.100.0.0/29 (VLAN 100) en el Switch DMZ, sin firewall, ACL ni VLAN intermedia documentada entre ambos." },
      { id: "H-15", activo: "A-11", tipo: "Arquitectura", falencia: "Servicio Samba con carpetas compartidas sin evidencia de control de acceso", amenaza: "Acceso no autorizado o cifrado malicioso de archivos compartidos", evidencia: "Especificación (tabla de equipos): servidor de archivos 192.168.20.10/24 con Samba (445), carpetas compartidas y SSH (22); no se documentan permisos, usuarios ni respaldos (ausencia de evidencia: a confirmar con el docente)." },
      { id: "H-16", activo: "A-01", tipo: "Arquitectura", falencia: "Sin registro ni monitoreo centralizado de la actividad", amenaza: "Incidentes no detectados y sin evidencia forense", evidencia: "La especificación no describe servidor de logs, SIEM ni respaldos (ausencia de evidencia: a confirmar con el docente). En el código, web/config.php línea 2 desactiva los avisos de mysqli (MYSQLI_REPORT_OFF) y ningún archivo de web/ llama a error_log() ni registra los accesos a admin.php." }
    ],
    riesgos: [
      R("R-G1-01", "On premise", "A-05", "Extracción o alteración de la base de datos mediante inyección SQL", "Consulta concatenada en el buscador", ["H-01"], 5, 5,
        "P=5: explotable sin autenticación con herramientas públicas (sqlmap); OWASP Top 10 2021 A03. I=5: da acceso a la tabla clientes (datos personales) y a modificar pedidos. Evidencia H-01 (index.php:3).", "Mitigar",
        "Consultas preparadas (mysqli prepare) y validación de entrada; usuario de BD sin FILE ni privilegios globales; WAF si hay presupuesto.", ["A.8.28", "A.8.26", "A.8.29"], "Equipo de desarrollo"),
      R("R-G1-02", "On premise", "A-06", "Control total del servidor de BD con la credencial de la aplicación", "Usuario 'tienda'@'%' con ALL PRIVILEGES sobre *.*", ["H-02", "H-05"], 4, 5,
        "P=4: credencial débil y repetida en tres archivos, usable desde cualquier host. I=5: acceso total a todos los datos y bases. Evidencia H-02 y H-05.", "Mitigar",
        "Usuario con SELECT/INSERT/UPDATE sobre darsr_g1 únicamente, restringido al Security Group del servidor web; clave robusta y rotada.", ["A.8.2", "A.8.3", "A.5.15", "A.5.18"], bd),
      R("R-G1-03", "On premise", "A-05", "Lectura de pedidos y datos de clientes por cualquier visitante", "admin.php sin autenticación", ["H-03"], 5, 4,
        "P=5: la página es pública y está enlazada en el menú. I=4: expone RUT, correo, teléfono y dirección de clientes (Ley 21.719). Evidencia H-03.", "Mitigar",
        "Autenticación con usuario individual y contraseña con hash, o restricción por IP/VPN; sesión con cookies Secure/HttpOnly; registro de accesos.", ["A.5.15", "A.8.5", "A.8.3", "A.5.34"], web),
      R("R-G1-04", "On premise", "A-05", "Obtención de las credenciales de la BD descargando el respaldo", "backup/config.php.bak accesible por HTTP", ["H-04"], 5, 4,
        "P=5: basta una petición GET; los buscadores y escáneres revisan rutas de respaldos (.bak). I=4: entrega la clave de la BD. Evidencia H-04.", "Evitar",
        "Eliminar backup/ del sitio publicado, bloquear extensiones .bak/.old y guardar respaldos fuera del directorio web.", ["A.8.9", "A.5.17", "A.8.3"], web),
      R("R-G1-05", "On premise", "A-05", "Filtración de credenciales almacenadas en el código", "Clave débil escrita en texto plano en config.php, en el respaldo .bak y en el SQL", ["H-05"], 4, 4,
        "P=4: el código se comparte por repositorio y la clave es débil. I=4: permite conectar a la BD. Evidencia H-05.", "Mitigar",
        "Credenciales fuera del código y del repositorio (archivo fuera de /var/www o AWS Secrets Manager / Parameter Store), clave robusta y rotación.", ["A.5.17", "A.8.4", "A.8.9"], web),
      R("R-G1-06", "On premise", "A-03", "Interceptación de datos personales y de la sesión en tránsito", "Servicio sólo en HTTP (80)", ["H-06"], 4, 4,
        "P=4: tráfico en claro captable en cualquier punto de la ruta (Wi-Fi, ISP). I=4: datos personales del checkout. Evidencia H-06.", "Mitigar",
        "HTTPS con certificado válido, redirección 80→443, HSTS y cookies Secure.", ["A.8.24", "A.5.14", "A.8.20"], web),
      R("R-G1-07", "On premise", "A-04", "Acceso directo a MariaDB desde Internet o desde el servidor web comprometido", "BD en la DMZ con IP pública y bind-address abierto", ["H-07", "H-14"], 4, 5,
        "P=4: el puerto 3306 es objetivo habitual de escaneo y fuerza bruta. I=5: contiene todos los datos personales. Evidencia H-07 y H-14.", "Mitigar",
        "BD en subred privada sin IP pública; 3306 sólo desde el Security Group del servidor web.", ["A.8.20", "A.8.22", "A.8.21"], red),
      R("R-G1-08", "On premise", "A-06", "Divulgación y uso indebido de datos personales de clientes", "Datos personales sin cifrado, sin minimización ni aviso de privacidad", ["H-11"], 3, 5,
        "P=3: depende de que falle otro control (R-G1-01 a R-G1-04). I=5: infracción a la Ley 21.719 y daño a los titulares. Evidencia H-11.", "Mitigar",
        "Cifrado en reposo (volúmenes EBS cifrados), minimizar datos del checkout, aviso de privacidad y acceso por mínimo privilegio.", ["A.5.34", "A.8.24", "A.8.11", "A.5.31"], bd),
      R("R-G1-09", "On premise", "A-03", "Acceso remoto no autorizado a los servidores", "Credenciales por defecto y SSH publicado", ["H-12", "H-13"], 5, 4,
        "P=5: SSH expuesto con credenciales conocidas recibe ataques automatizados continuos. I=4: control del servidor. Evidencia H-12 y H-13.", "Mitigar",
        "SSH sólo desde la IP de administración, autenticación por clave, sin contraseña ni root; cambio de todas las credenciales por defecto.", ["A.5.17", "A.8.5", "A.8.20", "A.8.9"], red),
      R("R-G1-10", "On premise", "A-02", "Movimiento lateral entre servidores de la DMZ", "Sin segmentación ni filtrado entre web y BD", ["H-14"], 3, 4,
        "P=3: requiere comprometer primero un servidor. I=4: alcanza la base de datos. Evidencia H-14.", "Mitigar",
        "Segmentar web y BD en subredes distintas con reglas de mínimo privilegio entre ellas.", ["A.8.22", "A.8.20"], red),
      R("R-G1-11", "On premise", "A-05", "Acciones forzadas o secuestro de sesión del carrito", "Sin token CSRF y cookies de sesión sin endurecer", ["H-08", "H-09"], 3, 3,
        "P=3: técnicas conocidas, requieren interacción del usuario. I=3: afecta pedidos y sesión, sin acceso a la BD. Evidencia H-08 y H-09.", "Mitigar",
        "Token CSRF, cookies Secure/HttpOnly/SameSite, transacción y verificación de stock en el checkout.", ["A.8.26", "A.8.28"], "Equipo de desarrollo"),
      R("R-G1-12", "On premise", "A-05", "Reconocimiento del entorno por mensajes de error", "Errores técnicos con IP y detalle del motor", ["H-10"], 3, 2,
        "P=3: se provoca con peticiones simples. I=2: entrega información útil pero no datos. Evidencia H-10.", "Mitigar",
        "Mensajes genéricos al usuario, errores detallados sólo en el registro del servidor (display_errors=Off).", ["A.8.9", "A.8.28"], web),
      R("R-G1-13", "On premise", "A-01", "Incidentes no detectados y sin evidencia forense", "Sin registro ni monitoreo centralizado", ["H-16"], 3, 4,
        "P=3: no hay evidencia de monitoreo (a confirmar). I=4: sin trazabilidad no se acota un incidente. Evidencia H-16.", "Mitigar",
        "Registro de actividad en AWS (CloudTrail) y de los servicios; retención y revisión periódica.", ["A.8.15", "A.8.16", "A.5.28"], red),
      R("R-G1-14", "On premise", "A-11", "Pérdida o cifrado de datos sin posibilidad de recuperación", "Sin respaldos verificados documentados (BD y archivos)", ["H-15", "H-16"], 3, 4,
        "P=3: no hay evidencia de respaldos ni de pruebas de restauración. I=4: pérdida de pedidos y archivos. Evidencia H-15 y H-16.", "Mitigar",
        "Respaldo periódico de la BD y de los archivos con prueba de restauración (snapshots EBS y dump de la BD).", ["A.8.13", "A.5.30"], "Administrador de servidores"),
      R("R-G1-15", "Migración", "MIG", "Cobros fuera de la capa gratuita de AWS", "Recursos mal dimensionados o olvidados encendidos", [], 3, 3,
        "P=3: es un error frecuente en cuentas nuevas. I=3: costo económico sin pérdida de datos. Fuente: límites de la capa gratuita de AWS.", "Mitigar",
        "AWS Budgets con alerta, instancias de la capa gratuita, etiquetado y revisión semanal de la facturación.", ["A.8.6", "A.5.23"], "Líder de migración"),
      R("R-G1-16", "Migración", "MIG", "Toma de control de la cuenta AWS", "Cuenta root sin MFA y uso de credenciales de largo plazo", [], 3, 5,
        "P=3: cuenta nueva sin MFA, sin intentos documentados. I=5: la cuenta root controla todos los recursos y datos. Fuente: buenas prácticas de seguridad de AWS IAM.", "Mitigar",
        "MFA en root, usuario IAM de administración con MFA, no usar root, claves de acceso no necesarias.", ["A.5.16", "A.8.5", "A.8.2"], "Líder de migración"),
      R("R-G1-17", "Migración", "MIG", "Exposición de datos o credenciales durante el traspaso", "Transferencia del script SQL y del código por canales sin proteger", [], 3, 4,
        "P=3: el traspaso pasa por estaciones y enlaces no controlados. I=4: incluye datos personales y claves. Fuente: contenido de darsr_tienda.sql.", "Mitigar",
        "Transferir por SSH/SCP con clave, usar datos de prueba, borrar copias temporales y no incluir claves en el código.", ["A.5.14", "A.8.24", "A.8.10"], "Líder de migración"),
      R("R-G1-18", "Migración", "MIG", "Exposición accidental de servicios por Security Groups mal configurados", "Reglas abiertas a 0.0.0.0/0", [], 4, 4,
        "P=4: error común al crear grupos de seguridad por consola. I=4: expone SSH o MariaDB a Internet. Fuente: lista de falencias H-07 y H-13 que se repetirían en la nube.", "Mitigar",
        "Security Groups por mínimo privilegio, revisión de reglas antes de abrir y escaneo de puertos de verificación.", ["A.8.20", "A.8.9", "A.8.32"], "Líder de migración"),
      R("R-G1-19", "Migración", "MIG", "Pérdida de datos o indisponibilidad al migrar sin plan de retorno", "Cambio sin respaldo previo ni rollback", [], 3, 4,
        "P=3: la restauración del SQL puede fallar o quedar incompleta. I=4: pérdida de pedidos y servicio caído. Fuente: contenido de darsr_tienda.sql (4 pedidos y 6 clientes).", "Mitigar",
        "Respaldo previo de la BD, migración por etapas con verificación y plan de retorno al entorno on premise.", ["A.8.13", "A.5.30", "A.8.32"], "Líder de migración"),
      R("R-G1-20", "Migración", "MIG", "Falta de trazabilidad de las acciones en la cuenta AWS", "CloudTrail sin configurar", [], 3, 3,
        "P=3: no viene activo para eventos de datos ni con retención propia. I=3: dificulta investigar cambios de configuración. Fuente: configuración por defecto de AWS CloudTrail.", "Mitigar",
        "CloudTrail multi-región con registro en bucket S3 protegido y validación de integridad.", ["A.8.15", "A.8.16"], "Líder de migración")
    ],
    migracion: {
      etapas: [
        { id: "E-01", nombre: "Asegurar la cuenta AWS", responsable: "Líder de migración", estado: "Completada", avance: 100, fecha: "2026-12-03", riesgos: ["R-G1-15", "R-G1-16"], depende: [], descripcion: "Acceso por rol federado de AWS Academy con credenciales temporales (sin root ni claves permanentes) y alerta de presupuesto en AWS Budgets (10 USD/mes, aviso al 80 %). MFA en root y usuario IAM: no disponibles en AWS Academy Learner Lab (la cuenta root la administra AWS Academy); quedan como control compensatorio documentado." },
        { id: "E-02", nombre: "Red: VPC y subredes", responsable: "Líder de migración", estado: "Completada", avance: 100, fecha: "2026-12-02", riesgos: ["R-G1-07", "R-G1-10"], depende: ["E-01"], descripcion: "VPC 10.1.0.0/16, subred pública 10.1.1.0/24 (web), subred privada 10.1.2.0/24 (BD), Internet Gateway y tablas de enrutamiento." },
        { id: "E-03", nombre: "Security Groups", responsable: "Líder de migración", estado: "Completada", avance: 100, fecha: "2026-12-02", riesgos: ["R-G1-07", "R-G1-09", "R-G1-18"], depende: ["E-02"], descripcion: "sg-web: 80/443 desde Internet y 22 solo desde la IP de administración. sg-db: 3306 solo desde sg-web. BD sin IP pública." },
        { id: "E-04", nombre: "Instancias EC2", responsable: "Equipo", estado: "Completada", avance: 100, fecha: "2026-12-02", riesgos: ["R-G1-08", "R-G1-09", "R-G1-15"], depende: ["E-02", "E-03"], descripcion: "Servidor web y servidor de BD en la capa gratuita, con volúmenes EBS cifrados." },
        { id: "E-05", nombre: "Base de datos darsr_g1", responsable: "Administrador de BD", estado: "Completada", avance: 100, fecha: "2026-12-03", riesgos: ["R-G1-02", "R-G1-17", "R-G1-19"], depende: ["E-04"], descripcion: "Restaurar darsr_tienda.sql como darsr_g1, sin el usuario ALL; crear usuario de aplicación con privilegios mínimos sobre darsr_g1." },
        { id: "E-06", nombre: "Despliegue de la tienda", responsable: "Administrador de la tienda", estado: "Completada", avance: 100, fecha: "2026-12-03", riesgos: ["R-G1-01", "R-G1-03", "R-G1-04", "R-G1-05", "R-G1-06", "R-G1-11", "R-G1-12"], depende: ["E-04", "E-05"], descripcion: "Desplegar desde el repositorio, credenciales fuera del código, eliminar backup/, proteger admin.php, corregir inyección SQL y habilitar HTTPS." },
        { id: "E-07", nombre: "Registro y monitoreo", responsable: "Equipo", estado: "Completada", avance: 100, fecha: "2026-12-03", riesgos: ["R-G1-13", "R-G1-20"], depende: ["E-01"], descripcion: "CloudTrail activo y verificación de eventos; revisión de reglas de red." },
        { id: "E-08", nombre: "Verificación y cierre", responsable: "Equipo", estado: "Completada", avance: 100, fecha: "2026-12-03", riesgos: ["R-G1-14", "R-G1-18", "R-G1-19"], depende: ["E-06", "E-07"], descripcion: "Pruebas extremo a extremo, escaneo de puertos, pruebas de aplicación y recálculo del riesgo residual contra el criterio de aceptación." }
      ],
      arq: { region: "us-east-1", vpc: "10.1.0.0/16", subredPublica: "10.1.1.0/24", subredPrivada: "10.1.2.0/24", descripcion: "VPC con dos subredes: la pública aloja el servidor web (Apache + PHP) con Internet Gateway y la privada aloja la base de datos sin IP pública. El tráfico a la BD sólo se permite desde el Security Group del servidor web. La subred privada no tiene salida a Internet: instala paquetes por un endpoint de S3 (sin NAT Gateway). Tienda migrada: https://darsr-g1.academiafightclub.cl (registro DNS A hacia la IP elástica 35.171.15.192; certificado de Let's Encrypt con renovación automática)." },
      componentes: [
        { id: "C-01", componente: "VPC 10.1.0.0/16", detalle: "Red virtual aislada del grupo (vpc-05fe1c385ec9411b8), Internet Gateway igw-0d0d87b2bae58b741 y endpoint S3 vpce-0ed902ae07b4336d3", ubicacion: "AWS · cuenta" },
        { id: "C-02", componente: "Subred pública 10.1.1.0/24", detalle: "subnet-0b9200cb8fd834259: servidor web, ruta 0.0.0.0/0 al Internet Gateway (rtb-00a61528638194881)", ubicacion: "AWS · subred pública" },
        { id: "C-03", componente: "Subred privada 10.1.2.0/24", detalle: "subnet-0d8ae047d1fb6a854: servidor de BD, sin ruta a Internet; solo ruta local y endpoint S3 (rtb-0c53dc0e039ee9f01)", ubicacion: "AWS · subred privada" },
        { id: "C-04", componente: "EC2 servidor web", detalle: "i-0fca9748a9e8dd0f5 · t3.micro · Amazon Linux 2023, Apache 2.4 + PHP 8.3 + HTTPS, 10.1.1.10 con IP elástica 35.171.15.192, EBS gp3 cifrado, IMDSv2", ubicacion: "AWS · subred pública" },
        { id: "C-05", componente: "EC2 servidor de BD", detalle: "i-050ca963ed675c9e5 · t3.micro · Amazon Linux 2023, MariaDB 10.11, base darsr_g1, 10.1.2.10 sin IP pública, EBS gp3 cifrado, IMDSv2", ubicacion: "AWS · subred privada" },
        { id: "C-06", componente: "Security Groups sg-web y sg-db", detalle: "sg-02ff0503906242b24 (80/443 Internet, 22 solo IP admin) y sg-05db269c77d166109 (3306 y 22 solo desde sg-web)", ubicacion: "AWS · cuenta" },
        { id: "C-07", componente: "CloudTrail y AWS Budgets", detalle: "Trail darsr-g1-trail multirregión con validación de integridad (bucket S3 privado y cifrado) y presupuesto darsr-g1-presupuesto con aviso al 80 %", ubicacion: "AWS · cuenta" }
      ],
      /* Diagrama de arquitectura: contenedores anidados (dentro), elementos y flujos permitidos por los Security Groups. */
      diagrama: {
        grupos: [
          { id: "G-01", tipo: "Nube AWS", nombre: "Cuenta AWS del grupo", detalle: "AWS Academy Learner Lab · acceso por rol federado con credenciales temporales", dentro: "" },
          { id: "G-02", tipo: "Región", nombre: "Región us-east-1", detalle: "", dentro: "G-01" },
          { id: "G-03", tipo: "VPC", nombre: "VPC 10.1.0.0/16", detalle: "darsr-g1-vpc · vpc-05fe1c385ec9411b8", dentro: "G-02" },
          { id: "G-04", tipo: "Subred pública", nombre: "Subred pública 10.1.1.0/24", detalle: "subnet-0b9200cb8fd834259 · us-east-1a · ruta a Internet por el Internet Gateway", dentro: "G-03" },
          { id: "G-05", tipo: "Subred privada", nombre: "Subred privada 10.1.2.0/24", detalle: "subnet-0d8ae047d1fb6a854 · us-east-1a · sin ruta a Internet", dentro: "G-03" }
        ],
        nodos: [
          { id: "N-01", tipo: "Usuarios / Internet", nombre: "Internet", detalle: "Clientes de la tienda · darsr-g1.academiafightclub.cl", dentro: "" },
          { id: "N-02", tipo: "Administrador", nombre: "Administración", detalle: "Solo desde la IP de administración /32 · SSH con clave ed25519", dentro: "" },
          { id: "N-03", tipo: "Internet Gateway", nombre: "Internet Gateway", detalle: "igw-0d0d87b2bae58b741", dentro: "G-03" },
          { id: "N-04", tipo: "Endpoint de VPC", nombre: "Endpoint S3 (gateway)", detalle: "vpce-0ed902ae07b4336d3 · paquetes sin salir a Internet", dentro: "G-03" },
          { id: "N-05", tipo: "Instancia EC2", nombre: "EC2 servidor web", detalle: "10.1.1.10 · IP elástica 35.171.15.192 · SG sg-web · EBS cifrado · Apache + PHP 8.3, HTTPS", dentro: "G-04" },
          { id: "N-06", tipo: "Base de datos", nombre: "EC2 servidor de BD", detalle: "10.1.2.10 · sin IP pública · SG sg-db · EBS cifrado · MariaDB 10.11, base darsr_g1", dentro: "G-05" },
          { id: "N-07", tipo: "CloudTrail", nombre: "CloudTrail darsr-g1-trail", detalle: "multirregión · validación de integridad", dentro: "G-01" },
          { id: "N-08", tipo: "Almacenamiento S3", nombre: "Bucket de registros", detalle: "S3 privado, cifrado y solo HTTPS", dentro: "G-01" },
          { id: "N-09", tipo: "AWS Budgets", nombre: "AWS Budgets", detalle: "darsr-g1-presupuesto · 10 USD/mes · aviso al 80 %", dentro: "G-01" }
        ],
        enlaces: [
          { id: "F-01", de: "N-01", a: "N-03", etiqueta: "80, 443", tipo: "Tráfico permitido" },
          { id: "F-02", de: "N-02", a: "N-03", etiqueta: "SSH 22", tipo: "Administración" },
          { id: "F-03", de: "N-03", a: "N-05", etiqueta: "80, 443", tipo: "Tráfico permitido" },
          { id: "F-04", de: "N-03", a: "N-05", etiqueta: "SSH 22", tipo: "Administración" },
          { id: "F-05", de: "N-05", a: "N-06", etiqueta: "MySQL 3306", tipo: "Tráfico permitido" },
          { id: "F-06", de: "N-05", a: "N-06", etiqueta: "SSH 22", tipo: "Administración" },
          { id: "F-07", de: "N-06", a: "N-04", etiqueta: "S3", tipo: "Registro y servicio" },
          { id: "F-08", de: "N-07", a: "N-08", etiqueta: "registros", tipo: "Registro y servicio" }
        ]
      },
      responsabilidad: [
        { id: "S-01", componente: "Infraestructura física, hipervisor y red global", aws: "Total: centros de datos, hardware, hipervisor y red global (seguridad de la nube)", grupo: "Ninguna (control heredado); solo elige la región y la zona (us-east-1a)" },
        { id: "S-02", componente: "VPC, subredes, rutas y Security Groups", aws: "Provee y aísla los servicios de red", grupo: "Diseña y configura: subred privada sin ruta a Internet y reglas de mínimo privilegio en sg-web y sg-db (V-06, V-12, V-19)" },
        { id: "S-03", componente: "Sistema operativo de las EC2 (parches, SSH, usuarios)", aws: "Publica las AMI y los repositorios de Amazon Linux 2023; no administra la instancia", grupo: "Total (modelo IaaS): parches, usuarios, clave SSH, IMDSv2 y endurecimiento de SSH (V-07)" },
        { id: "S-04", componente: "Aplicación web y base de datos", aws: "— (MariaDB corre en EC2, no en un servicio administrado como RDS)", grupo: "Total: código corregido, credenciales fuera del sitio, parches de Apache, PHP y MariaDB, y usuario de BD con mínimos privilegios (V-01, V-02, V-11)" },
        { id: "S-05", componente: "Cifrado de volúmenes EBS", aws: "Provee el cifrado; custodia y rota la clave administrada aws/ebs (KMS)", grupo: "Activarlo al crear cada volumen (infra/02-servidores.sh) y comprobarlo (V-10); los snapshots heredan el cifrado (V-16)" },
        { id: "S-06", componente: "Cuentas y accesos (IAM, MFA)", aws: "Provee IAM, STS y MFA; en Learner Lab, AWS Academy administra la cuenta root y los roles", grupo: "Usa solo el rol federado temporal, sin root ni claves permanentes, y protege sus sesiones (V-08). En una cuenta propia: MFA en root y usuarios IAM con MFA" },
        { id: "S-07", componente: "Registro de actividad de la cuenta (CloudTrail)", aws: "Provee CloudTrail, el historial de 90 días y el almacenamiento S3", grupo: "Activa el trail multirregión con validación de integridad, protege el bucket (privado, cifrado y solo HTTPS), define la retención y revisa los eventos (V-09)" },
        { id: "S-08", componente: "Datos personales de clientes", aws: "— (no decide sobre los datos alojados)", grupo: "Total: TecnoNorte responde por el tratamiento; clasificación, minimización, aviso de privacidad, control de acceso y cumplimiento de la Ley 21.719 (R-G1-08)" },
        { id: "S-09", componente: "Respaldos y snapshots", aws: "Provee los snapshots de EBS y su almacenamiento durable; no respalda por su cuenta los datos del grupo", grupo: "Programa el mysqldump diario (7 días de retención), toma snapshots cifrados del volumen de la BD y prueba la restauración (V-16, EV-18)" },
        { id: "S-10", componente: "Registros del sistema y de la aplicación", aws: "— (CloudTrail no registra lo que ocurre dentro de las instancias)", grupo: "Total: registros de Apache, PHP y SSH, su resguardo, retención y revisión (V-15)" },
        { id: "S-11", componente: "Presupuesto y costos (AWS Budgets)", aws: "Mide y factura el consumo y provee Budgets; la alerta avisa, no detiene los recursos por sí sola", grupo: "Define el presupuesto (10 USD al mes, aviso al 80 %), dimensiona y etiqueta los recursos, atiende el aviso y apaga lo que no se usa (V-08, V-17, R-G1-15)" },
        { id: "S-12", componente: "Cifrado en tránsito (HTTPS y TLS)", aws: "Cifra el acceso a sus API; en EC2 no instala ni renueva el certificado del servidor", grupo: "Total en la tienda: certificado, TLS 1.2 y 1.3, redirección a HTTPS y cabeceras (V-05), además del tramo entre la web y la BD" },
        { id: "S-13", componente: "Disponibilidad y continuidad", aws: "Mantiene la región, las zonas de disponibilidad y el servicio EC2", grupo: "Decide la redundancia (hoy una instancia por capa en una sola zona), mantiene el plan de retorno y levanta las instancias al iniciar el laboratorio (R-G1-14, R-G1-19)" },
        { id: "S-14", componente: "Detección y respuesta a incidentes", aws: "Responde por los incidentes de su infraestructura", grupo: "Detecta, contiene e investiga con los registros de CloudTrail, del sistema y de la aplicación, y notifica según las leyes 21.719 y 21.663 cuando corresponda (R-G1-13)" }
      ],
      evidencias: [
        { id: "EV-01", etapa: "E-01", tipo: "Comando y salida", descripcion: "Acceso a la cuenta por rol federado de AWS Academy (voclabs) con credenciales temporales de 4 h; root sin claves de acceso y sin uso por el grupo. El simulador de políticas de IAM muestra iam:CreateUser, iam:CreateVirtualMFADevice e iam:EnableMFADevice denegados para el rol: MFA en root y usuario IAM no son aplicables en Learner Lab (control compensatorio documentado).", referencia: "aws sts get-caller-identity · aws iam simulate-principal-policy · evidencias/verificacion.log (V-08)", fecha: "2026-12-03" },
        { id: "EV-02", etapa: "E-01", tipo: "Regla configurada", descripcion: "Presupuesto mensual de 10 USD en AWS Budgets con aviso por correo al superar el 80 % del gasto real.", referencia: "darsr-g1-presupuesto", fecha: "2026-12-03" },
        { id: "EV-03", etapa: "E-02", tipo: "Identificador de recurso", descripcion: "VPC 10.1.0.0/16 con resolución DNS habilitada.", referencia: "vpc-05fe1c385ec9411b8", fecha: "2026-12-02", captura: "evidencias/aws/01-vpc-mapa-de-recursos.png" },
        { id: "EV-04", etapa: "E-02", tipo: "Identificador de recurso", descripcion: "Subred pública 10.1.1.0/24 (sin IP pública automática) y subred privada 10.1.2.0/24 en us-east-1a.", referencia: "subnet-0b9200cb8fd834259 · subnet-0d8ae047d1fb6a854", fecha: "2026-12-02" },
        { id: "EV-05", etapa: "E-02", tipo: "Regla configurada", descripcion: "Tabla pública: local y 0.0.0.0/0 al Internet Gateway. Tabla privada: solo local y endpoint S3, sin salida a Internet.", referencia: "rtb-00a61528638194881 · rtb-0c53dc0e039ee9f01 · igw-0d0d87b2bae58b741 · vpce-0ed902ae07b4336d3", fecha: "2026-12-02" },
        { id: "EV-06", etapa: "E-03", tipo: "Regla configurada", descripcion: "sg-web: 80 y 443 desde 0.0.0.0/0; 22 solo desde la IP de administración /32.", referencia: "sg-02ff0503906242b24", fecha: "2026-12-02", captura: "evidencias/aws/03-sg-web-reglas.png" },
        { id: "EV-07", etapa: "E-03", tipo: "Regla configurada", descripcion: "sg-db: 3306 y 22 solo desde sg-web, sin rangos IP; la instancia de BD no tiene IP pública.", referencia: "sg-05db269c77d166109", fecha: "2026-12-02", captura: "evidencias/aws/02-sg-db-reglas.png" },
        { id: "EV-08", etapa: "E-04", tipo: "Identificador de recurso", descripcion: "EC2 web t3.micro (10.1.1.10, IP elástica 35.171.15.192) y EC2 BD t3.micro (10.1.2.10, sin IP pública); Amazon Linux 2023, IMDSv2 obligatorio, acceso SSH solo con clave ed25519.", referencia: "i-0fca9748a9e8dd0f5 · i-050ca963ed675c9e5 · eipalloc-0d1d2a158009d2dae", fecha: "2026-12-02", captura: "evidencias/aws/04-ec2-instancias.png" },
        { id: "EV-09", etapa: "E-04", tipo: "Identificador de recurso", descripcion: "Volúmenes EBS gp3 de 10 GB cifrados en ambas instancias.", referencia: "vol-04ab00fd019a4e351 · vol-0c60a271cbf5a631e", fecha: "2026-12-02", captura: "evidencias/aws/05-ebs-cifrado.png" },
        { id: "EV-10", etapa: "E-05", tipo: "Comando y salida", descripcion: "MariaDB 10.11 escucha solo en 10.1.2.10; darsr_tienda.sql restaurado como darsr_g1 (8 productos, 6 clientes, 4 pedidos); usuario tienda_app@10.1.1.% con SELECT e INSERT/UPDATE(stock) solo sobre darsr_g1; el usuario 'tienda'@'%' con ALL no existe.", referencia: "infra/tienda/bd/usuario-minimo.sql · evidencias/verificacion.log (V-02, V-20)", fecha: "2026-12-03" },
        { id: "EV-11", etapa: "E-06", tipo: "Captura de pantalla", descripcion: "Catálogo de la tienda migrada servido por HTTPS y leído desde la base de datos privada.", referencia: "evidencias/tienda-catalogo.png", fecha: "2026-12-03", captura: "evidencias/tienda-catalogo.png" },
        { id: "EV-12", etapa: "E-06", tipo: "Captura de pantalla", descripcion: "Panel de administración accesible solo con usuario y contraseña (Basic sobre HTTPS); sin credenciales responde 401.", referencia: "evidencias/tienda-admin-autenticado.png", fecha: "2026-12-03", captura: "evidencias/tienda-admin-autenticado.png" },
        { id: "EV-13", etapa: "E-06", tipo: "Captura de pantalla", descripcion: "El respaldo backup/config.php.bak ya no existe en el sitio: responde 404.", referencia: "evidencias/tienda-backup-404.png", fecha: "2026-12-03", captura: "evidencias/tienda-backup-404.png" },
        { id: "EV-14", etapa: "E-06", tipo: "Regla configurada", descripcion: "Apache: HTTP→HTTPS (301) hacia darsr-g1.academiafightclub.cl con certificado de Let's Encrypt (validación HTTP-01, renovación automática), TLS 1.2/1.3, HSTS, nosniff, X-Frame-Options DENY y CSP; bloqueo de .bak, .sql, .ini y .log. Credenciales de la BD en /etc/tienda/db.ini (640 root:apache), consultas preparadas y token CSRF.", referencia: "infra/tienda/tienda.conf · infra/tienda/web/config.php", fecha: "2026-12-03" },
        { id: "EV-15", etapa: "E-07", tipo: "Identificador de recurso", descripcion: "CloudTrail multirregión con validación de integridad de archivos; registros en bucket S3 privado, cifrado y solo HTTPS.", referencia: "darsr-g1-trail · bucket darsr-g1-cloudtrail-<cuenta>", fecha: "2026-12-03", captura: "evidencias/aws/06-cloudtrail-trail.png" },
        { id: "EV-16", etapa: "E-07", tipo: "Comando y salida", descripcion: "lookup-events muestra CreateSecurityGroup, AuthorizeSecurityGroupIngress, RunInstances y AssociateAddress hechos por el grupo, con fecha y usuario.", referencia: "evidencias/verificacion.log (V-09)", fecha: "2026-12-03", captura: "evidencias/aws/07-cloudtrail-eventos.png" },
        { id: "EV-17", etapa: "E-08", tipo: "Comando y salida", descripcion: "20 pruebas de verificación aprobadas (nmap, curl y AWS CLI) contra la tienda migrada; riesgo residual recalculado.", referencia: "evidencias/verificacion.log · infra/05-verificacion.sh", fecha: "2026-12-03" },
        { id: "EV-18", etapa: "E-08", tipo: "Identificador de recurso", descripcion: "Snapshot EBS cifrado del volumen de la BD y mysqldump restaurado en una base de prueba con los mismos recuentos.", referencia: "snap-0b5c245e8c950b5c0", fecha: "2026-12-03" }
      ]
    },
    verificacion: { pruebas: [
      { id: "V-01", riesgo: "R-G1-01", prueba: "Inyección SQL en el buscador (comilla simple, OR 1=1 y UNION SELECT)", esperado: "La entrada se trata como texto: la tienda no devuelve datos de otras tablas ni errores de SQL.", herramienta: "curl (payloads de inyección) / navegador", resultado: "Aprobada", evidencia: "Payloads ', ' OR 1=1 -- y UNION SELECT user() en ?q=: sin errores SQL, 0 productos devueltos (la tienda original devolvía los 8) y sin datos filtrados. index.php usa consultas preparadas.", pr: 1, ir: 5 },
      { id: "V-02", riesgo: "R-G1-02", prueba: "Conexión a MariaDB desde fuera del Security Group web y verificación de GRANT del usuario", esperado: "Conexión rechazada desde fuera del Security Group web y usuario de la aplicación con privilegios mínimos sobre darsr_g1.", herramienta: "mysql / SHOW GRANTS", resultado: "Aprobada", evidencia: "tienda_app@10.1.1.% solo tiene SELECT en darsr_g1 e INSERT/UPDATE(stock) en sus tablas; leer mysql.user, crear tablas y borrar clientes es denegado. No existe 'tienda'@'%' ni usuarios con host '%'. La BD no tiene IP pública (ver V-06).", pr: 1, ir: 3 },
      { id: "V-03", riesgo: "R-G1-03", prueba: "Acceso a /admin.php sin sesión", esperado: "Respuesta 401: el panel no muestra pedidos ni datos de clientes sin autenticación.", herramienta: "curl / navegador", resultado: "Aprobada", evidencia: "/admin.php responde 401 sin credenciales y con clave incorrecta, y 200 solo con el usuario admin (Basic sobre HTTPS, clave bcrypt). El listado de clientes ya no es público.", pr: 1, ir: 4 },
      { id: "V-04", riesgo: "R-G1-04", prueba: "Petición a /backup/config.php.bak (debe responder 404 o 403)", esperado: "Respuesta 404 o 403: el respaldo no se puede descargar.", herramienta: "curl -I", resultado: "Aprobada", evidencia: "/backup/config.php.bak → 404, /backup/ → 404, /config.php.bak → 403; config.php no muestra nada. El directorio backup/ no existe y Apache bloquea .bak, .sql, .ini y .log.", pr: 1, ir: 4 },
      { id: "V-05", riesgo: "R-G1-06", prueba: "Acceso por HTTPS con certificado válido, redirección desde HTTP y cabecera HSTS", esperado: "Certificado válido, redirección de HTTP a HTTPS y cabecera HSTS presente.", herramienta: "curl -I / openssl s_client / nmap", resultado: "Aprobada", evidencia: "HTTP 80 redirige con 301 a https://darsr-g1.academiafightclub.cl (registro DNS A hacia la IP elástica). Certificado de Let's Encrypt válido para el dominio (verificado sin ignorar errores; vence Mar  4 03:05:12 2027 GMT y se renueva solo con certbot-renew.timer). TLS 1.2/1.3 (TLS 1.1 rechazado) y HSTS de 1 año, que el navegador aplica por tratarse de un dominio con certificado confiable.", pr: 2, ir: 4 },
      { id: "V-06", riesgo: "R-G1-07", prueba: "Escaneo de puertos al servidor de BD desde Internet (3306 y 22 deben estar cerrados)", esperado: "3306 y 22 cerrados o filtrados desde Internet: la BD no tiene IP pública.", herramienta: "nmap", resultado: "Aprobada", evidencia: "La instancia de BD (10.1.2.10) no tiene IP pública y su subred privada no tiene ruta a Internet: no es alcanzable desde fuera. nmap a la IP pública del entorno: 3306 y 33060 no abiertos.", pr: 1, ir: 5 },
      { id: "V-07", riesgo: "R-G1-09", prueba: "Escaneo del servidor web: sólo 80/443 abiertos; SSH desde la IP de administración", esperado: "Solo 80 y 443 abiertos a Internet; 22 accesible únicamente desde la IP de administración y con clave.", herramienta: "nmap", resultado: "Aprobada", evidencia: "Desde Internet solo responden 80 y 443 (22 solo desde la IP de administración /32, por eso aparece en este escaneo). SSH solo con clave ed25519: PasswordAuthentication no, PermitRootLogin no y MaxAuthTries 3: las credenciales por defecto del laboratorio ya no permiten entrar.", pr: 1, ir: 4 },
      { id: "V-08", riesgo: "R-G1-16", prueba: "Verificar la seguridad de la cuenta: acceso sin root ni claves permanentes (MFA e IAM según el tipo de cuenta) y alerta de AWS Budgets", esperado: "Acceso por rol con credenciales temporales, root sin claves de acceso y alerta de presupuesto activa.", herramienta: "AWS CLI (sts, budgets)", resultado: "Aprobada", evidencia: "Cuenta AWS Academy Learner Lab: acceso por rol federado (voclabs) con credenciales temporales de 4 h; la cuenta root la administra AWS Academy, no tiene claves de acceso y el grupo no la usa. Presupuesto darsr-g1-presupuesto (10 USD/mes) con aviso por correo al 80 %. MFA en root y usuario IAM: no se pueden aplicar en Learner Lab; el simulador de políticas de IAM muestra que iam:CreateUser, iam:CreateVirtualMFADevice e iam:EnableMFADevice están denegados para el rol del laboratorio (3/3 denegadas). Control compensatorio: identidad federada nominativa (la sesión queda a nombre del integrante), credenciales que expiran, sin claves permanentes y CloudTrail registra cada acción con el usuario. En una cuenta propia se activaría MFA en root y un usuario IAM de administración con MFA.", pr: 1, ir: 5 },
      { id: "V-09", riesgo: "R-G1-20", prueba: "Verificar eventos recientes en CloudTrail", esperado: "CloudTrail muestra los eventos recientes de la cuenta con usuario y fecha.", herramienta: "Consola AWS / aws cloudtrail lookup-events", resultado: "Aprobada", evidencia: "Trail darsr-g1-trail activo (multirregión, validación de integridad de archivos, bucket S3 privado cifrado y solo HTTPS). lookup-events muestra las acciones de la migración con fecha, acción y usuario.", pr: 1, ir: 3 },
      { id: "V-10", riesgo: "R-G1-08", prueba: "Validar volúmenes EBS cifrados y operatividad extremo a extremo (catálogo, carrito, pedido)", esperado: "Todos los volúmenes cifrados y un pedido completo registrado en la base de datos.", herramienta: "Consola AWS / navegador", resultado: "Aprobada", evidencia: "Ambos volúmenes EBS gp3 cifrados. Prueba de punta a punta por HTTPS: catálogo con 8 productos, producto agregado al carrito, pedido N° 12 registrado en darsr_g1 con su cliente y detalle, stock descontado (23 → 22) y ese mismo pedido visible en el panel admin autenticado (se busca por su número, no por pedidos de pruebas anteriores).", pr: 2, ir: 4 },
      { id: "V-11", riesgo: "R-G1-05", prueba: "Buscar credenciales en el código publicado: config.php sin clave en texto plano y repositorio sin secretos", esperado: "Ninguna credencial en el código publicado ni en el repositorio.", herramienta: "grep -rn / git log -p / revisión de config.php", resultado: "Aprobada", evidencia: "config.php lee las credenciales de /etc/tienda/db.ini (fuera del sitio, 640 root:apache); ni el sitio ni el repositorio ni su historial contienen la clave de la BD, la del panel, claves privadas ni credenciales de AWS.", pr: 1, ir: 4 },
      { id: "V-12", riesgo: "R-G1-10", prueba: "Desde el servidor web, probar los puertos de la BD: sólo deben responder 3306 (aplicación) y 22 (administración por salto) desde sg-web, y MariaDB debe escuchar sólo en 10.1.2.10", esperado: "Desde el servidor web solo responden 3306 y 22; MariaDB escucha únicamente en la IP privada.", herramienta: "bash /dev/tcp / ss / AWS CLI", resultado: "Aprobada", evidencia: "Desde el servidor web la BD solo responde en 3306 (aplicación) y 22 (administración por salto); 21, 80, 443, 445 y 8080 filtrados. sg-db solo admite como origen sg-web (sin rangos IP) y MariaDB escucha únicamente en 10.1.2.10.", pr: 1, ir: 4 },
      { id: "V-13", riesgo: "R-G1-11", prueba: "Revisar cabeceras Set-Cookie (Secure, HttpOnly, SameSite), token CSRF en formularios y pedido con transacción", esperado: "Cookie con Secure, HttpOnly y SameSite; una petición sin token CSRF se rechaza y el pedido se registra completo o no se registra.", herramienta: "curl -I / navegador (DevTools)", resultado: "Aprobada", evidencia: "Cookie de sesión con Secure, HttpOnly y SameSite=Lax. Formularios con token CSRF: un POST al carrito sin token o con token falso responde 400. El pedido se registra en una transacción con errores de BD como excepción: una compra con datos inválidos (correo de 114 caracteres) se rechaza sin crear pedido ni descontar stock.", pr: 1, ir: 3 },
      { id: "V-14", riesgo: "R-G1-12", prueba: "Provocar un error (BD detenida o consulta inválida) y comprobar que el usuario sólo ve un mensaje genérico", esperado: "El usuario ve un mensaje genérico, sin datos técnicos; el detalle queda solo en el registro del servidor.", herramienta: "navegador / curl", resultado: "Aprobada", evidencia: "Con MariaDB detenida la tienda responde 503 «Servicio no disponible.» sin IP, motor ni detalle técnico (el error queda solo en el log del servidor). display_errors y expose_php desactivados.", pr: 1, ir: 2 },
      { id: "V-15", riesgo: "R-G1-13", prueba: "Verificar que Apache, auth.log y CloudTrail registran los accesos de la prueba y que hay retención", esperado: "Los accesos de la prueba aparecen en los registros de Apache, SSH y CloudTrail.", herramienta: "Consola AWS / tail de logs", resultado: "Aprobada", evidencia: "Apache registra cada petición (incluidos los 401 a admin.php), el journal registra los accesos SSH con su origen, PHP registra el error de BD de V-14 y CloudTrail guarda la actividad de la cuenta en S3 (más 90 días de historial).", pr: 2, ir: 3 },
      { id: "V-16", riesgo: "R-G1-14", prueba: "Crear un snapshot EBS y un dump de la BD, y restaurarlos en una instancia de prueba", esperado: "Snapshot y dump creados, y restaurados con los mismos datos.", herramienta: "Consola AWS / mysqldump", resultado: "Aprobada", evidencia: "Snapshot EBS snap-0b5c245e8c950b5c0 del volumen de la BD (cifrado) y mysqldump en /root/respaldos (700); el dump se restauró en una base de prueba con el mismo número de clientes y pedidos, y luego se eliminó.", pr: 2, ir: 3 },
      { id: "V-17", riesgo: "R-G1-15", prueba: "Verificar la alerta de AWS Budgets y que el uso está dentro de la capa gratuita", esperado: "Alerta de presupuesto configurada y uso dentro de la capa gratuita.", herramienta: "Consola AWS (Billing / Free Tier)", resultado: "Aprobada", evidencia: "Dos t3.micro y 20 GB de EBS gp3 (dentro de la capa gratuita); sin NAT Gateway (la BD instala paquetes por un endpoint S3 gratuito); presupuesto mensual de 10 USD en AWS Budgets con aviso por correo al 80 % y límite de créditos del Learner Lab.", pr: 2, ir: 2 },
      { id: "V-18", riesgo: "R-G1-17", prueba: "Confirmar que el traspaso se hizo por SSH/SCP con clave, sin claves en el código y sin copias temporales", esperado: "Traspaso solo por SSH con clave, sin claves en el código y sin copias temporales.", herramienta: "historial de comandos / revisión de archivos", resultado: "Aprobada", evidencia: "El código, el script SQL y las claves viajaron solo por SSH con clave ed25519 (entrada estándar, sin pasar por la línea de comandos); no quedan copias del SQL ni respaldos en /tmp, /home ni en el sitio, y el repositorio no contiene secretos (V-11).", pr: 1, ir: 4 },
      { id: "V-19", riesgo: "R-G1-18", prueba: "Revisar las reglas de sg-web y sg-db: sin 0.0.0.0/0 en 22 ni 3306, y escaneo externo coherente", esperado: "Ninguna regla abre 22 ni 3306 a 0.0.0.0/0 y el escaneo externo coincide con las reglas.", herramienta: "Consola AWS / nmap", resultado: "Aprobada", evidencia: "sg-web: 80 y 443 desde 0.0.0.0/0, 22 solo desde la IP de administración /32. sg-db: 3306 y 22 solo desde sg-web. Ninguna regla de 22 o 3306 abierta a 0.0.0.0/0, coherente con los escaneos de V-06, V-07 y V-12.", pr: 1, ir: 4 },
      { id: "V-20", riesgo: "R-G1-19", prueba: "Restaurar el respaldo previo y comprobar que el recuento de datos coincide (6 clientes, 4 pedidos) tras la migración", esperado: "El recuento de registros tras la migración coincide con el del script original.", herramienta: "mysql (SELECT COUNT)", resultado: "Aprobada", evidencia: "darsr_tienda.sql restaurado como darsr_g1: 8 productos, 6 clientes, 4 pedidos y 6 líneas de detalle, igual que el script original (recuento: 8 6 4 6).", pr: 1, ir: 4 }
    ] },
    politica: {
      general: {
        objetivo: "Resguardar la confidencialidad, integridad, disponibilidad y trazabilidad de los activos de información de TecnoNorte —con prioridad sobre los datos personales de sus clientes (nombre, RUT, correo, teléfono y dirección) y la continuidad operativa de su tienda electrónica— tanto en la infraestructura on premise como durante su migración y operación en Amazon Web Services (AWS). Establece el marco rector del SGSI para mantener los riesgos bajo el criterio de aceptación institucional (R ≤ 9, y R ≤ 6 para riesgos sobre datos personales) y asegurar el cumplimiento legal y normativo vigente.",
        alcance: "Aplica obligatoriamente a todo el personal interno, equipo de desarrollo, administradores de sistemas, proveedores y terceros que utilicen, desarrollen o administren la tienda web TecnoNorte, la base de datos MariaDB (darsr_tienda / darsr_g1), la infraestructura de red on premise (router de borde, switches, DMZ, LAN Usuarios VLAN 10 y LAN Servidores VLAN 20) y el entorno cloud en AWS (VPC 10.1.0.0/16, instancias EC2, Security Groups, respaldos EBS/S3 y registros de auditoría), cualquiera sea su ubicación. Quedan excluidas la red pública del ISP y los equipos personales sin acceso administrativo.",
        roles: "1. Dirección de TecnoNorte: aprueba la Política de Seguridad, asigna recursos, define el criterio de aceptación del riesgo y lidera la revisión anual del SGSI (ISO/IEC 27001 cl. 5.1–5.3; NIST CSF 2.0 GV.RR).\n2. Responsable de Seguridad de la Información (RSI) y Líder de Migración: coordina el SGSI, mantiene la matriz de riesgos y controles ISO/IEC 27001:2022, supervisa la gobernanza en AWS (presupuesto, CloudTrail y controles compensatorios) y gestiona la respuesta y notificación de incidentes (Ley 21.663).\n3. Administradores de Red, Servidores, Base de Datos y Tienda Web: implementan y operan el endurecimiento técnico (segmentación, Security Groups, mínimo privilegio en BD, HTTPS/TLS, secretos fuera del código y respaldos verificados) conforme al modelo de responsabilidad compartida.\n4. Equipo de Desarrollo: aplica codificación segura (consultas preparadas, protección CSRF, endurecimiento de sesiones y manejo seguro de errores) y resguarda el repositorio sin secretos ni respaldos expuestos.\n5. Personal TI y Usuarios: cumplen las directrices de uso aceptable, protegen sus credenciales individuales y reportan de inmediato cualquier evento o sospecha de incidente de seguridad.",
        marco: "1. ISO/IEC 27001:2022: requisitos del SGSI, gestión formal de riesgos (cl. 6.1), evaluación del desempeño (cl. 9) y controles de referencia del Anexo A.\n2. ISO/IEC 27002:2022: guía de implementación de controles organizacionales, de personas, físicos y tecnológicos (A.5.1 Políticas, A.5.15/A.8.2/A.8.5 Control de acceso y autenticación, A.5.23 Servicios en la nube, A.5.34 Privacidad de PII, A.8.13 Respaldos, A.8.15/A.8.16 Registro y monitoreo, A.8.20/A.8.22 Seguridad y segregación de redes, A.8.24 Criptografía y A.8.28 Codificación segura).\n3. NIST Cybersecurity Framework (CSF) 2.0: gestión integral del riesgo de ciberseguridad estructurada en las funciones Govern (GV), Identify (ID), Protect (PR), Detect (DE), Respond (RS) y Recover (RC).\n4. Ley N° 21.663 (Ley Marco de Ciberseguridad): deberes de gestión continua de riesgos, medidas técnicas y organizativas proporcionales, preservación de evidencia y reporte oportuno de incidentes significativos ante el CSIRT Nacional / ANCI.\n5. Ley N° 21.719 (Protección de Datos Personales): principios de licitud, finalidad, proporcionalidad/minimización, confidencialidad, seguridad técnica y responsabilidad proactiva sobre los datos personales de clientes.",
        lineamientos: "1. Mínimo privilegio e identidad nominal: todo acceso administrativo debe ser individual, trazable y limitado a las funciones estrictamente necesarias, exigiendo autenticación multifactor (MFA) o, cuando existan restricciones técnicas de plataforma gestionada, federación SSO con credenciales temporales de corta duración sin llaves permanentes (ISO A.5.15, A.8.2, A.8.5).\n2. Protección de datos personales y criptografía: los datos de clientes deben cifrarse en tránsito con TLS 1.2/1.3 (HTTPS y HSTS) y en reposo mediante volúmenes y respaldos cifrados, aplicando minimización en la captura y aviso de privacidad (Ley 21.719; ISO A.5.34, A.8.24).\n3. Segmentación por zonas de confianza: las bases de datos y servicios internos nunca deben tener IP pública ni compartir segmento sin filtrado con servidores expuestos a Internet (ISO A.8.20, A.8.22).\n4. Gestión segura de secretos: se prohíben las contraseñas por defecto o compartidas y el almacenamiento de claves, credenciales o respaldos (.bak, .sql, .ini) en el código fuente, directorios web públicos o repositorios Git (ISO A.5.17, A.8.4, A.8.9).\n5. Desarrollo y publicación web segura: toda aplicación debe emplear consultas preparadas, protección anti-CSRF, cookies de sesión seguras, autenticación robusta en paneles administrativos y mensajes de error genéricos al usuario (ISO A.8.26, A.8.28).\n6. Trazabilidad y monitoreo continuo: los accesos administrativos, eventos de aplicación y acciones API en la nube deben registrarse con validación de integridad y revisarse periódicamente para detección e investigación forense (Ley 21.663; ISO A.8.15, A.8.16, A.5.28).\n7. Continuidad y respaldos verificados: se deben mantener copias de seguridad periódicas y cifradas de bases de datos y configuraciones críticas, comprobando su restauración efectiva (ISO A.8.13, A.5.30; NIST RC).\n8. Gestión controlada de cambios y costos cloud: toda migración o cambio requiere evaluación previa de riesgos, ejecución por etapas con plan de retorno, pruebas de verificación y control presupuestario activo (ISO A.5.23, A.8.32).",
        sanciones: "El incumplimiento de esta política o de sus políticas específicas constituye una infracción laboral graduable en leve, grave o gravísima según la intencionalidad, reincidencia e impacto sobre los activos o datos personales, activando el proceso disciplinario formal (ISO/IEC 27001 A.6.4) conforme al Reglamento Interno de Orden, Higiene y Seguridad y al Código del Trabajo (amonestación verbal o escrita, revocación o suspensión de privilegios de acceso, o término de la relación laboral). Respecto de proveedores o terceros, conllevará el bloqueo inmediato de accesos y la aplicación de penalidades o término contractual. Lo anterior es sin perjuicio de las acciones civiles, administrativas o penales procedentes bajo la Ley N° 21.719, la Ley N° 21.663 y la Ley N° 21.459 sobre Delitos Informáticos. Todo incidente o infracción se registra formalmente para análisis de causa raíz y acciones correctivas.",
        revision: "El SGSI y el presente cuerpo normativo tienen un ciclo de revisión ordinario anual ejecutado por el Responsable de Seguridad de la Información y aprobado por la Dirección (ISO/IEC 27001 cl. 9.3). Adicionalmente, se efectuará una revisión extraordinaria inmediata ante: (a) incidentes de seguridad graves o vulneración de datos personales; (b) cambios arquitectónicos o de entorno, incluyendo el traspaso desde AWS Academy Learner Lab hacia una cuenta AWS corporativa definitiva; (c) incorporación de nuevos activos críticos; o (d) actualizaciones legales o regulatorias nacionales. El control de versiones, la trazabilidad de autoría y la publicación vigente se mantienen auditables en el repositorio oficial (darsr-grupo1)."
      },
      especificas: [
        { id: "P-01", ambito: "On premise", titulo: "Política de seguridad de la infraestructura y servicios on premise", texto: "1. Erradicación de credenciales por defecto (R-G1-09): todos los equipos de red (router y switches) y servidores deben reemplazar de inmediato cualquier usuario o clave de fábrica o compartida por cuentas nominales con contraseñas robustas y rotación periódica (ISO A.5.17, A.8.9).\n2. Acceso administrativo restringido por red y llave (R-G1-09): la administración por SSH (puerto 22) se autoriza únicamente desde la red o estación de administración/auditoría mediante llave criptográfica (ed25519/RSA), deshabilitando el inicio de sesión como root y la autenticación por contraseña (ISO A.8.2, A.8.5).\n3. Segmentación perimetral e interna (R-G1-07, R-G1-10): el enlace WAN no debe compartir conmutación sin aislamiento con servidores; la DMZ se limita a servicios frontales públicos, prohibiendo alojar motores de base de datos con IP pública y filtrando explícitamente el tráfico entre DMZ, VLAN 10 y VLAN 20 bajo mínimo privilegio (ISO A.8.20, A.8.22).\n4. Mínimo privilegio en base de datos y resguardo de secretos (R-G1-02, R-G1-04, R-G1-05): se prohíben usuarios de aplicación con privilegios globales (ALL PRIVILEGES) o acceso desde cualquier host ('%'); las credenciales deben residir fuera del directorio web público y se debe eliminar del sitio y del repositorio todo archivo de respaldo o configuración (.bak, .sql, .ini) (ISO A.5.15, A.5.18, A.8.3, A.8.4).\n5. Codificación segura y endurecimiento de la tienda web (R-G1-01, R-G1-03, R-G1-11, R-G1-12): la aplicación debe emplear consultas preparadas contra inyección SQL, transacciones con validación de stock en compras, tokens anti-CSRF, cookies Secure/HttpOnly/SameSite, autenticación con hash robusto en /admin.php y supresión de errores técnicos al usuario (display_errors=Off) (ISO A.8.26, A.8.28).\n6. Cifrado y privacidad de datos personales de clientes (R-G1-06, R-G1-08): toda captura o consulta de datos personales (RUT, contacto y dirección) debe transmitirse sobre HTTPS (TLS 1.2/1.3), aplicando minimización de campos en el checkout y aviso de privacidad conforme a la Ley N° 21.719 (ISO A.5.14, A.5.34, A.8.24).\n7. Seguridad en archivos compartidos, registros y respaldos locales (R-G1-13, R-G1-14): el servidor Samba (puerto 445) debe exigir control de acceso autenticado por rol; los servidores y equipos de red deben centralizar sus logs de eventos y ejecutar respaldos periódicos cifrados con pruebas de restauración documentadas (Ley 21.663; ISO A.5.30, A.8.13, A.8.15).", riesgos: ["R-G1-01", "R-G1-02", "R-G1-03", "R-G1-04", "R-G1-05", "R-G1-06", "R-G1-07", "R-G1-08", "R-G1-09", "R-G1-10", "R-G1-11", "R-G1-12", "R-G1-13", "R-G1-14"] },
        { id: "P-02", ambito: "On cloud", titulo: "Política de seguridad en la nube (AWS) y migración segura", texto: "1. Gobernanza de cuenta AWS y control compensatorio en Learner Lab (R-G1-16): se prohíbe operar con la cuenta root y emitir llaves de acceso permanentes. Dado que en AWS Academy Learner Lab la cuenta root es administrada por AWS Academy (sin claves activas) y la plataforma bloquea por política la creación de usuarios IAM y dispositivos MFA (iam:CreateUser, iam:CreateVirtualMFADevice e iam:EnableMFADevice denegados), se aplica como control compensatorio obligatorio el acceso mediante rol IAM federado nominal (voclabs) con credenciales temporales AWS STS (expiración ≤ 4 h), trazabilidad por usuario en CloudTrail y alertas de presupuesto; al migrar a una cuenta AWS corporativa propia será obligatorio activar MFA en root y en usuarios/roles IAM nominales antes del despliegue (ISO A.5.16, A.5.23, A.8.2, A.8.5).\n2. Control presupuestario y uso estricto de capa gratuita (R-G1-15): la cuenta debe mantener configurado un presupuesto mensual en AWS Budgets (10 USD/mes con alerta automática al 80 % del gasto real), emplear únicamente instancias t3.micro y volúmenes dentro de la capa gratuita con etiquetado de proyecto, y evitar servicios con cobro por hora como NAT Gateway mediante VPC Endpoints gratuitos hacia S3 (ISO A.5.23, A.8.6).\n3. Aislamiento de red en VPC y Security Groups de mínimo privilegio (R-G1-07, R-G1-09, R-G1-10, R-G1-18): la VPC 10.1.0.0/16 debe separar la subred pública 10.1.1.0/24 (servidor web) de la subred privada 10.1.2.0/24 (base de datos sin IP pública ni ruta a Internet); sg-web solo permite 80/443 desde Internet y 22 restringido /32 a la IP de administración con llave ed25519 (sin clave ni root), mientras que sg-db admite 3306 y salto administrativo exclusivamente desde sg-web, prohibiendo reglas 0.0.0.0/0 en puertos de gestión o datos e imponiendo IMDSv2 en las instancias EC2 (ISO A.8.9, A.8.20, A.8.21, A.8.22).\n4. Cifrado en tránsito y reposo, secretos y mínimo privilegio en BD cloud (R-G1-02, R-G1-05, R-G1-06, R-G1-08): todos los volúmenes EBS (gp3) y snapshots deben estar cifrados; el servidor web debe forzar redirección 301 a HTTPS (TLS 1.2/1.3, HSTS y cabeceras de seguridad), leer credenciales desde /etc/tienda/db.ini (permisos 640, fuera de /var/www) y operar sobre darsr_g1 con usuario restringido a la subred web (10.1.1.%) y permisos mínimos SELECT/INSERT/UPDATE, protegiendo los datos personales bajo la Ley N° 21.719 (ISO A.5.34, A.8.3, A.8.24).\n5. Auditoría continua en CloudTrail y retención de registros (R-G1-13, R-G1-20): debe mantenerse activo un trail multirregión en AWS CloudTrail con validación de integridad de archivos, depositando los eventos en un bucket S3 privado, cifrado (AES-256) y restringido a HTTPS, complementado con los registros de Apache, PHP y SSH para monitoreo e investigación de incidentes conforme a la Ley N° 21.663 (ISO A.5.28, A.8.15, A.8.16; NIST DE.CM).\n6. Migración por etapas, traspaso seguro y continuidad operativa (R-G1-14, R-G1-17, R-G1-19): la transferencia de código, scripts SQL y secretos hacia AWS debe efectuarse por canales cifrados (SSH con llave por entrada estándar) eliminando copias temporales; todo cambio o migración exige respaldo previo y diario automatizado (mysqldump + snapshots EBS cifrados), ejecución gradual con evidencias, verificación técnica (nmap, aplicación y AWS CLI) y plan de retorno probado (ISO A.5.14, A.5.30, A.8.10, A.8.13, A.8.32; NIST RC.RP).", riesgos: ["R-G1-15", "R-G1-16", "R-G1-17", "R-G1-18", "R-G1-19", "R-G1-20", "R-G1-02", "R-G1-05", "R-G1-06", "R-G1-07", "R-G1-08", "R-G1-09", "R-G1-10", "R-G1-13", "R-G1-14"] }
      ]
    }
  };
};

/* ===== Persistencia ===== */
var cache = null;
function esObjeto(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
function puntajeValido(v) {
  if (typeof v === "string") return /^[1-5]$/.test(v);
  return typeof v === "number" && isFinite(v) && Math.floor(v) === v && v >= 1 && v <= 5;
}
function normalizar(o) {
  var s = P.semilla();
  if (!esObjeto(o)) o = s;
  var dgPrevio = esObjeto(o.migracion) ? o.migracion.diagrama : undefined;  /* antes de completar con la semilla */
  ["meta", "alcance", "migracion", "verificacion", "politica"].forEach(function (k) { o[k] = Object.assign({}, s[k], esObjeto(o[k]) ? o[k] : {}); });
  ["activos", "hallazgos", "riesgos"].forEach(function (k) { if (!Array.isArray(o[k])) o[k] = s[k]; });
  ["etapas", "componentes", "responsabilidad", "evidencias"].forEach(function (k) { if (!Array.isArray(o.migracion[k])) o.migracion[k] = s.migracion[k]; });
  o.migracion.arq = Object.assign({}, s.migracion.arq, esObjeto(o.migracion.arq) ? o.migracion.arq : {});
  if (!Array.isArray(o.verificacion.pruebas)) o.verificacion.pruebas = s.verificacion.pruebas;
  o.politica.general = Object.assign({}, s.politica.general, esObjeto(o.politica.general) ? o.politica.general : {});
  if (!Array.isArray(o.politica.especificas)) o.politica.especificas = s.politica.especificas;
  var aplica = s.activos.filter(P.enDiagrama).every(function (a) { return o.activos.some(function (x) { return x.id === a.id && x.nombre === a.nombre; }); });
  if (!Array.isArray(o.zonas)) o.zonas = aplica ? s.zonas : [];
  if (!Array.isArray(o.enlaces)) o.enlaces = aplica ? s.enlaces : [];
  if (!esObjeto(o.posiciones)) o.posiciones = {};
  delete o.posiciones.onprem;
  if (!esObjeto(o.posiciones.topo)) o.posiciones.topo = aplica ? s.posiciones.topo : {};
  if (!esObjeto(o.posiciones.aws)) o.posiciones.aws = {};
  /* Proyectos anteriores al diagrama AWS editable: reciben el del caso, con la red que tengan configurada. */
  if (!esObjeto(dgPrevio) && !aplica) o.migracion.diagrama = { grupos: [], nodos: [], enlaces: [] };  /* otro caso o proyecto vacío: sin el diagrama de TecnoNorte */
  else if (!esObjeto(dgPrevio)) {
    var txt = JSON.stringify(s.migracion.diagrama);
    ["vpc", "subredPublica", "subredPrivada", "region"].forEach(function (k) { var v = o.migracion.arq[k]; if (typeof v === "string" && v && v !== s.migracion.arq[k]) txt = txt.split(s.migracion.arq[k]).join(v.replace(/["\\]/g, "")); });
    o.migracion.diagrama = JSON.parse(txt);
  }
  ["grupos", "nodos", "enlaces"].forEach(function (k) { if (!Array.isArray(o.migracion.diagrama[k])) o.migracion.diagrama[k] = []; });
  /* Proyectos anteriores a la trazabilidad de etapas y al resultado esperado: se completan desde el caso cuando el registro es el mismo. */
  o.migracion.etapas.forEach(function (e) {
    if (!esObjeto(e)) return;
    var b = s.migracion.etapas.filter(function (x) { return x.id === e.id && x.nombre === e.nombre; })[0];
    ["riesgos", "depende"].forEach(function (k) { if (!Array.isArray(e[k])) e[k] = b ? b[k].filter(function (id) { return k === "depende" || o.riesgos.some(function (r) { return r.id === id; }); }) : []; });
  });
  o.verificacion.pruebas.forEach(function (t) {
    if (!esObjeto(t) || typeof t.esperado === "string") return;
    var b = s.verificacion.pruebas.filter(function (x) { return x.id === t.id && x.prueba === t.prueba; })[0]; t.esperado = b ? b.esperado : "";
  });
  o.activos.forEach(function (a) { if (a.diagrama === undefined) { var b = s.activos.filter(function (x) { return x.id === a.id && x.nombre === a.nombre; })[0]; if (b) a.diagrama = b.diagrama; } });
  if (!Array.isArray(o.meta.integrantes)) o.meta.integrantes = String(o.meta.integrantes || "").split(/\s*,\s*/).filter(Boolean);
  return o;
}
P.d = function () {
  if (cache) return cache;
  var v = null;
  try { var s = localStorage.getItem(KEY); if (s) v = JSON.parse(s); }
  catch (e) {
    if (root.console && root.console.warn) root.console.warn("No se pudo leer el proyecto de localStorage; se usará la semilla.", e);
    v = null;
  }
  if (!esObjeto(v) || v.app !== "DARSR") v = P.semilla();
  cache = normalizar(v); return cache;
};
P.guardar = function () {
  try { localStorage.setItem(KEY, JSON.stringify(cache)); return true; }
  catch (e) {
    if (root.console && root.console.warn) root.console.warn("No se pudo guardar el proyecto en localStorage.", e);
    return false;
  }
};
P.exportar = function () { return JSON.parse(JSON.stringify(P.d())); };
/* Captura de una evidencia: solo imágenes dentro de evidencias/ del propio sitio (sin rutas externas ni «..»). */
P.captura = function (r) {
  var v = r && typeof r.captura === "string" ? r.captura.trim() : "";
  return /^evidencias\/[A-Za-z0-9._\/-]+\.(png|jpe?g|webp)$/i.test(v) && v.indexOf("..") < 0 ? v : "";
};
P.importar = function (o) {
  if (!esObjeto(o) || o.app !== "DARSR") throw new Error("El archivo no es un proyecto DARSR.");
  ["activos", "hallazgos", "riesgos"].forEach(function (k) { if (!Array.isArray(o[k])) throw new Error("Formato inválido en «" + k + "»."); });
  if (!esObjeto(o.verificacion) || !Array.isArray(o.verificacion.pruebas)) throw new Error("Formato inválido en «pruebas».");
  var listas = [
    ["activos", o.activos], ["hallazgos", o.hallazgos], ["riesgos", o.riesgos], ["pruebas", o.verificacion.pruebas]
  ], ids = Object.create(null), activos = Object.create(null), hallazgos = Object.create(null), riesgos = Object.create(null);
  if (esObjeto(o.migracion)) ["etapas", "componentes", "responsabilidad", "evidencias"].forEach(function (k) {
    if (o.migracion[k] !== undefined && !Array.isArray(o.migracion[k])) throw new Error("Formato inválido en «" + k + "».");
    if (Array.isArray(o.migracion[k])) listas.push([k, o.migracion[k]]);
  });
  var dg = esObjeto(o.migracion) ? o.migracion.diagrama : undefined;
  if (dg !== undefined) {
    if (!esObjeto(dg)) throw new Error("Formato inválido en «diagrama».");
    ["grupos", "nodos", "enlaces"].forEach(function (k) { if (dg[k] !== undefined && !Array.isArray(dg[k])) throw new Error("Formato inválido en «diagrama." + k + "»."); });
    listas.push(["contenedores del diagrama", dg.grupos || []], ["elementos del diagrama", dg.nodos || []], ["flujos del diagrama", dg.enlaces || []]);
  }
  if (esObjeto(o.politica) && o.politica.especificas !== undefined) {
    if (!Array.isArray(o.politica.especificas)) throw new Error("Formato inválido en «especificas».");
    listas.push(["especificas", o.politica.especificas]);
  }
  listas.forEach(function (x) {
    x[1].forEach(function (r) {
      if (!esObjeto(r) || typeof r.id !== "string" || !r.id.trim()) throw new Error("Registro sin ID válido en «" + x[0] + "».");
      if (ids[r.id]) throw new Error("ID duplicado: " + r.id + ".");
      ids[r.id] = true;
    });
  });
  o.activos.forEach(function (a) { activos[a.id] = true; });
  if (o.zonas !== undefined) {
    if (!Array.isArray(o.zonas)) throw new Error("Formato inválido en «zonas».");
    o.zonas.forEach(function (z) { if (!esObjeto(z) || typeof z.nombre !== "string" || !z.nombre.trim()) throw new Error("Zona sin nombre válido."); });
  }
  if (o.enlaces !== undefined) {
    if (!Array.isArray(o.enlaces)) throw new Error("Formato inválido en «enlaces».");
    var idsEnl = Object.create(null);
    o.enlaces.forEach(function (e) {
      if (!esObjeto(e) || typeof e.id !== "string" || !e.id.trim()) throw new Error("Enlace sin ID válido.");
      if (idsEnl[e.id]) throw new Error("ID de enlace duplicado: " + e.id + ".");
      idsEnl[e.id] = true;
      if (!activos[e.de] || !activos[e.a]) throw new Error("Enlace " + e.id + " referencia un activo inexistente.");
    });
  }
  if (dg) {
    var cont = Object.create(null), elem = Object.create(null);
    (dg.grupos || []).forEach(function (g) { cont[g.id] = true; });
    (dg.grupos || []).forEach(function (g) { if (g.dentro && (!cont[g.dentro] || g.dentro === g.id)) throw new Error("Contenedor " + g.id + " está dentro de uno inexistente."); });
    (dg.nodos || []).forEach(function (n) { if (n.dentro && !cont[n.dentro]) throw new Error("Elemento " + n.id + " está dentro de un contenedor inexistente."); elem[n.id] = true; });
    (dg.enlaces || []).forEach(function (e) { if (!elem[e.de] || !elem[e.a]) throw new Error("Flujo " + e.id + " referencia un elemento inexistente."); });
  }
  o.hallazgos.forEach(function (h) {
    if (!activos[h.activo]) throw new Error("Hallazgo " + h.id + " referencia un activo inexistente.");
    hallazgos[h.id] = true;
  });
  o.riesgos.forEach(function (r) {
    if (!puntajeValido(r.p) || !puntajeValido(r.i)) throw new Error("Riesgo " + r.id + " con probabilidad o impacto fuera de 1–5.");
    if (r.activo !== "MIG" && !activos[r.activo]) throw new Error("Riesgo " + r.id + " referencia un activo inexistente.");
    if (!Array.isArray(r.hallazgos) || r.hallazgos.some(function (id) { return !hallazgos[id]; })) throw new Error("Riesgo " + r.id + " referencia un hallazgo inexistente.");
    riesgos[r.id] = true;
  });
  o.verificacion.pruebas.forEach(function (t) {
    if (!riesgos[t.riesgo]) throw new Error("Prueba " + t.id + " referencia un riesgo inexistente.");
    if (P.RESULT.indexOf(t.resultado) < 0) throw new Error("Prueba " + t.id + " tiene un resultado inválido.");
    var sinP = t.pr === "" || t.pr == null, sinI = t.ir === "" || t.ir == null;
    if (sinP !== sinI || (!sinP && (!puntajeValido(t.pr) || !puntajeValido(t.ir))) || (t.resultado === "Aprobada" && sinP)) {
      throw new Error("Prueba " + t.id + " debe tener probabilidad e impacto residual entre 1 y 5.");
    }
  });
  if (esObjeto(o.politica) && Array.isArray(o.politica.especificas)) o.politica.especificas.forEach(function (p) {
    if (!Array.isArray(p.riesgos) || p.riesgos.some(function (id) { return !riesgos[id]; })) throw new Error("Política " + p.id + " referencia un riesgo inexistente.");
  });
  var anterior = cache || P.d();
  respaldar();
  cache = normalizar(o);
  if (!P.guardar()) {
    cache = anterior;
    throw new Error("No se pudo guardar el proyecto importado; comprueba el espacio disponible del navegador.");
  }
};
P.restablecer = function () { respaldar(); cache = normalizar(P.semilla()); P.guardar(); };
/* Respaldo automático: antes de importar un JSON o de restablecer el caso se guarda una copia del proyecto que había. */
function respaldar() {
  try { var a = cache ? JSON.stringify(cache) : localStorage.getItem(KEY); if (a) localStorage.setItem(KEY_RESP, JSON.stringify({ fecha: new Date().toISOString(), datos: JSON.parse(a) })); } catch (e) {}
}
P.respaldo = function () {
  try { var r = JSON.parse(localStorage.getItem(KEY_RESP) || "null"); return esObjeto(r) && esObjeto(r.datos) && r.datos.app === "DARSR" ? r : null; } catch (e) { return null; }
};
/* Vuelve al proyecto respaldado; el actual pasa a ser el respaldo, así que la restauración también se puede deshacer. */
P.restaurarRespaldo = function () {
  var r = P.respaldo(); if (!r) throw new Error("No hay un respaldo anterior en este navegador.");
  respaldar(); cache = normalizar(r.datos);
  if (!P.guardar()) throw new Error("No se pudo guardar el proyecto restaurado.");
};

/* Cambia el número de grupo en todo el proyecto (R-G1-XX, 10.1.0.0/16, darsr_g1, darsr-grupo1) */
P.setGrupo = function (n) {
  n = String(n).trim();
  if (!/^\d{1,3}$/.test(n) || +n < 1 || +n > 255) throw new Error("El número de grupo debe estar entre 1 y 255.");
  var d = P.d(), old = d.meta.grupo ? String(d.meta.grupo) : "N";
  if (old === n) return;
  var oldEsc = old.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function cambiar(v) {
    if (typeof v === "string") {
      return v.replace(new RegExp("(^|[^A-Za-z0-9_])R-G" + oldEsc + "-(0[1-9]|[1-9]\\d*)(?![A-Za-z0-9_])", "g"), "$1R-G" + n + "-$2")
        .replace(new RegExp("(^|[^A-Za-z0-9_])darsr_g" + oldEsc + "(?=$|[^A-Za-z0-9_])", "g"), "$1darsr_g" + n)
        .replace(new RegExp("(^|[^A-Za-z0-9_])darsr-grupo" + oldEsc + "(?=$|[^A-Za-z0-9_])", "g"), "$1darsr-grupo" + n)
        .replace(new RegExp("(^|[^A-Za-z0-9_])proyecto-grupo" + oldEsc + "(?=$|[^A-Za-z0-9_])", "g"), "$1proyecto-grupo" + n)
        .replace(new RegExp("(^|[^0-9.])10\\." + oldEsc + "\\.(?=\\d)", "g"), function (match, prefix) { return prefix + "10." + n + "."; });
    }
    if (Array.isArray(v)) { v.forEach(function (x, i) { v[i] = cambiar(x); }); return v; }
    if (esObjeto(v)) { Object.keys(v).forEach(function (k) { v[k] = cambiar(v[k]); }); }
    return v;
  }
  cache = normalizar(cambiar(P.exportar())); cache.meta.grupo = n; P.guardar();
};
P.g = function () { return P.d().meta.grupo || "N"; };

/* ===== Cálculos ===== */
P.inh = function (r) { r = esObjeto(r) ? r : {}; return RA.calc(puntajeValido(r.p) ? +r.p : 1, puntajeValido(r.i) ? +r.i : 1); };
P.pruebasDe = function (id) { return P.d().verificacion.pruebas.filter(function (t) { return esObjeto(t) && t.riesgo === id; }); };
P.resid = function (r) {
  r = esObjeto(r) ? r : {};
  var base = P.inh(r), bp = puntajeValido(r.p) ? +r.p : 1, bi = puntajeValido(r.i) ? +r.i : 1;
  var ok = P.pruebasDe(r.id).filter(function (t) { return t.resultado === "Aprobada" && puntajeValido(t.pr) && puntajeValido(t.ir); });
  if (!ok.length) return { p: bp, i: bi, r: base.r, n: base.n, verificado: false };
  var t = ok[ok.length - 1], p = +t.pr, i = +t.ir, c = RA.calc(p, i); return { p: p, i: i, r: c.r, n: c.n, verificado: true };
};
P.umbral = function () { var u = +P.d().alcance.umbral; return u >= 1 && u <= 25 ? u : 9; };
P.estadoRiesgo = function (r) {
  var s = P.resid(r); if (!s.verificado) return "Sin verificar";
  return s.r > P.umbral() ? "Sobre el criterio" : "Dentro del criterio";
};
P.activoNombre = function (id) {
  if (id === "MIG") return "Proceso de migración a AWS";
  var a = P.d().activos.filter(function (x) { return x.id === id; })[0]; return a ? a.id + " · " + a.nombre : id;
};
P.niveles = function (modo) {
  var c = { critico: 0, alto: 0, medio: 0, bajo: 0 };
  P.d().riesgos.forEach(function (r) { var n = (modo === "res" ? P.resid(r) : P.inh(r)).n; c[n.k]++; });
  return c;
};
P.avance = function () {
  var e = P.d().migracion.etapas; if (!e.length) return 0;
  return Math.round(e.reduce(function (a, x) {
    if (!esObjeto(x)) return a;
    var avance = Number(x.avance);
    if (!isFinite(avance)) avance = 0;
    return a + (x.estado === "Completada" ? 100 : Math.max(0, Math.min(100, avance)));
  }, 0) / e.length);
};
P.stats = function () {
  var d = P.d(), riesgos = d.riesgos.filter(esObjeto), pruebas = d.verificacion.pruebas.filter(esObjeto);
  var conCtrl = riesgos.filter(function (r) { return r.control; }), impl = riesgos.filter(function (r) { return r.estadoControl === "Implementado"; });
  var sobre = riesgos.filter(function (r) { return P.resid(r).r > P.umbral(); });
  var verif = riesgos.filter(function (r) { return P.resid(r).verificado; });
  return { activos: d.activos.length, riesgos: d.riesgos.length, inh: P.niveles("inh"), res: P.niveles("res"), controles: conCtrl.length, aplicados: impl.length,
    avance: P.avance(), sobre: sobre.length, verificados: verif.length, hallazgos: d.hallazgos.length, pruebas: d.verificacion.pruebas.length,
    pruebasOk: pruebas.filter(function (t) { return t.resultado === "Aprobada"; }).length };
};

/* ===== Interfaz común: cabecera con exportar/importar JSON ===== */
P.cabecera = function (activa, extra) {
  var $ = RA.$, el = RA.el;
  var inp = el("input"); inp.type = "file"; inp.accept = ".json,application/json"; inp.hidden = true; inp.id = "fImportJson"; document.body.appendChild(inp);
  inp.addEventListener("change", function () {
    var f = inp.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      try { P.importar(JSON.parse(rd.result)); location.reload(); }
      catch (e) { window.alert("No se pudo importar: " + e.message); }
    };
    rd.readAsText(f);
  });
  var acc = [{ label: "Exportar JSON", id: "btnExportar", aria: "Descargar los datos del proyecto en formato JSON", fn: function () { P.descargarJson(); } },
             { label: "Importar JSON", id: "btnImportar", aria: "Cargar los datos del proyecto desde un archivo JSON", fn: function () { inp.click(); } }];
  return RA.header(activa, (extra || []).concat(acc));
};
P.descargarJson = function () { RA.download("proyecto-grupo" + P.g() + ".json", JSON.stringify(P.exportar(), null, 2), "application/json"); };
P.opcionesRiesgos = function () { return P.d().riesgos.map(function (r) { return { v: r.id, l: r.id + " · " + r.amenaza.slice(0, 60) }; }); };
P.opcionesActivos = function (conMig) {
  var o = P.d().activos.map(function (a) { return { v: a.id, l: a.id + " · " + a.nombre }; });
  if (conMig) o.push({ v: "MIG", l: "Proceso de migración a AWS" });
  return o;
};
P.chipNivel = function (rc) { return RA.chip(rc.n, rc.r); };
P.kpi = function (valor, texto, k) { var d = RA.el("div", "kpi" + (k ? " " + k : "")); d.appendChild(RA.el("b", "", String(valor))); d.appendChild(RA.el("span", "", texto)); return d; };

/* Formulario de un único registro: o = {mount, fields:[{k,label,type,options,rows}], get()->obj, set(obj), guardar:"Guardar", alGuardar} */
P.form = function (o) {
  var el = RA.el, f = el("form", "crud-form"), grid = el("div", "crud-grid"), msg = el("div", "msg"), ins = {};
  f.noValidate = true;
  o.fields.forEach(function (x) {
    var box = el("div", "f-" + (x.type || "text")), lab = el("label", x.req ? "req" : "", x.label), c, uid = "p" + Math.random().toString(36).slice(2, 8);
    lab.setAttribute("for", uid);
    if (x.type === "textarea") { c = el("textarea"); c.rows = x.rows || 4; c.maxLength = x.maxlength || 3000; }
    else if (x.type === "select") { c = el("select"); (x.options || []).forEach(function (v) { var op = el("option", "", v.l || v); op.value = v.v !== undefined ? v.v : v; c.appendChild(op); }); }
    else { c = el("input"); c.type = x.type || "text"; if (x.type === "number") { c.min = x.min != null ? x.min : 0; if (x.max != null) c.max = x.max; } else c.maxLength = x.maxlength || 300; }
    if (x.placeholder) c.placeholder = x.placeholder;
    c.id = uid; ins[x.k] = c; box.appendChild(lab); box.appendChild(c); grid.appendChild(box);
  });
  function leer() { var v = o.get(); o.fields.forEach(function (x) { var val = v[x.k]; if (x.toForm) val = x.toForm(val); ins[x.k].value = val == null ? "" : val; }); }
  var b = el("button", "primary", o.guardar || "Guardar"); b.type = "submit";
  f.appendChild(grid); f.appendChild(msg); f.appendChild(b);
  f.addEventListener("submit", function (ev) {
    ev.preventDefault(); var v = Object.assign({}, o.get());
    for (var i = 0; i < o.fields.length; i++) {
      var x = o.fields[i], val = ins[x.k].value.trim();
      if (x.req && !val) { msg.className = "msg"; msg.textContent = "Completa el campo obligatorio: " + x.label + "."; return; }
      if (x.type === "number") val = val === "" ? "" : Number(val);
      v[x.k] = x.fromForm ? x.fromForm(val) : val;
    }
    try { if (o.validar) { var e = o.validar(v); if (e) { msg.className = "msg"; msg.textContent = e; return; } } o.set(v); }
    catch (err) { msg.className = "msg"; msg.textContent = err.message; return; }
    msg.className = "msg ok"; msg.textContent = "Guardado."; if (o.alGuardar) o.alGuardar();
  });
  leer(); o.mount.appendChild(f); return { leer: leer };
};

/* Reducción del riesgo: suma de R inherente frente a suma de R residual verificado. */
P.reduccion = function () {
  var a = 0, b = 0; P.d().riesgos.forEach(function (r) { a += P.inh(r).r; b += P.resid(r).r; });
  return { inh: a, res: b, pct: a ? Math.round((a - b) / a * 100) : 0 };
};
/* Distribución de los riesgos por nivel, inherente frente a residual: dos barras apiladas con la misma escala.
   Cada tramo lleva su cantidad y la leyenda nombra los niveles, así que no depende solo del color. */
P.distribucion = function (mount) {
  var el = RA.el, NIV = [["critico", "Crítico"], ["alto", "Alto"], ["medio", "Medio"], ["bajo", "Bajo"]], caja = el("div", "dist"), total = P.d().riesgos.length || 1;
  [["Inherente", P.niveles("inh")], ["Residual", P.niveles("res")]].forEach(function (f) {
    var fila = el("div", "dist-fila"), barra = el("div", "dist-barra"); fila.appendChild(el("span", "dist-rot", f[0]));
    barra.setAttribute("role", "img"); barra.setAttribute("aria-label", f[0] + ": " + NIV.map(function (n) { return f[1][n[0]] + " " + n[1].toLowerCase(); }).join(", "));
    NIV.forEach(function (n) {
      var c = f[1][n[0]]; if (!c) return;
      var seg = el("span", "dist-seg " + n[0], c / total >= 0.06 ? String(c) : ""); seg.style.flexGrow = c;
      seg.title = n[1] + ": " + c + " de " + total + " riesgos (" + Math.round(c / total * 100) + " %) · " + f[0].toLowerCase(); barra.appendChild(seg);
    });
    fila.appendChild(barra); caja.appendChild(fila);
  });
  var ley = el("div", "dist-ley"); NIV.forEach(function (n) { var i = el("span", "dist-item"); i.appendChild(el("span", "dist-muestra " + n[0])); i.appendChild(document.createTextNode(n[1])); ley.appendChild(i); });
  caja.appendChild(ley); mount.appendChild(caja);
};
/* Autoprueba del motor de cálculo: casos de borde de R = P × I y de la clasificación por nivel. */
P.autoprueba = function () {
  return [[1, 1, 1, "Bajo"], [1, 5, 5, "Bajo"], [2, 3, 6, "Medio"], [3, 3, 9, "Medio"], [2, 5, 10, "Alto"], [4, 4, 16, "Alto"], [5, 4, 20, "Crítico"], [5, 5, 25, "Crítico"]].map(function (c) {
    var r = RA.calc(c[0], c[1]); return { p: c[0], i: c[1], esperado: c[2] + " " + c[3], obtenido: r.r + " " + r.n.nombre, ok: r.r === c[2] && r.n.nombre === c[3] };
  });
};
/* Familia de un control del Anexo A según su código. */
P.isoFamilia = function (c) { return { "A.5": "Organizacionales", "A.6": "Personas", "A.7": "Físicos", "A.8": "Tecnológicos" }[String(c).split(".").slice(0, 2).join(".")] || "Otros"; };
/* Trazabilidad de una política específica: controles ISO de los riesgos que mitiga y pruebas que la verifican. */
P.trazaPolitica = function (p) {
  var d = P.d(), ids = Array.isArray(p.riesgos) ? p.riesgos : [], iso = [], pr = d.verificacion.pruebas.filter(function (t) { return ids.indexOf(t.riesgo) >= 0; });
  d.riesgos.forEach(function (r) { if (ids.indexOf(r.id) >= 0) (r.iso || []).forEach(function (c) { if (iso.indexOf(c) < 0) iso.push(c); }); });
  iso.sort(function (a, b) { var x = a.split("."), y = b.split("."); return x[1] - y[1] || x[2] - y[2]; });
  return { controles: iso, pruebas: pr.length, aprobadas: pr.filter(function (t) { return t.resultado === "Aprobada"; }).length };
};

/* Bloque de mapa de calor 5×5: modo "inh" (inherente) o "res" (residual verificado) */
P.mapaCalor = function (mount, modo) {
  var w = RA.el("div", "heatwrap"), ejeY = RA.el("div", "axisY", "Probabilidad (P) ↑"), h = RA.el("div", "heat");
  w.appendChild(ejeY); w.appendChild(h); mount.appendChild(w);
  var datos = P.d().riesgos.map(function (r) { var s = modo === "inh" ? { p: r.p, i: r.i } : P.resid(r); return { id: r.id.replace(/^R-/, ""), p: s.p, i: s.i, pr: s.p, ir: s.i }; });
  RA.heat(h, datos, modo || "inh");
};

/* ===== Diagramas SVG: topología on premise (la arquitectura AWS se dibuja en diagrama-aws.js) ===== */
function svgBase(vb, etiqueta) {
  var NS = "http://www.w3.org/2000/svg";
  function mk(t, at, tx) { var e = document.createElementNS(NS, t); Object.keys(at).forEach(function (k) { e.setAttribute(k, at[k]); }); if (tx) e.textContent = tx; return e; }
  var svg = mk("svg", { viewBox: vb, "class": "topo", role: "img", "aria-label": etiqueta });
  return {
    svg: svg, mk: mk,
    caja: function (x, y, w, h, cls, titulo, sub) {
      var g = mk("g", { "class": "tn " + cls }); g.appendChild(mk("rect", { x: x, y: y, width: w, height: h, rx: 8, "stroke-width": 1.6 }));
      g.appendChild(mk("text", { x: x + w / 2, y: y + (sub || h > 100 ? 20 : h / 2 + 4), "text-anchor": "middle", "font-size": 12 }, titulo));
      if (sub) g.appendChild(mk("text", { x: x + w / 2, y: y + 37, "text-anchor": "middle", "font-size": 10.5, "font-weight": 400 }, sub)); svg.appendChild(g);
    },
    linea: function (x1, y1, x2, y2, et) {
      svg.appendChild(mk("line", { x1: x1, y1: y1, x2: x2, y2: y2, "class": "tl", "stroke-width": 2 }));
      if (et) svg.appendChild(mk("text", { x: (x1 + x2) / 2, y: (y1 + y2) / 2 - 4, "text-anchor": "middle", "font-size": 10, "class": "tt" }, et));
    }
  };
}
/* Un activo aparece en el diagrama salvo que se marque «No»; por defecto se omiten aplicaciones y datos. */
P.enDiagrama = function (a) { if (a.diagrama === "No") return false; if (a.diagrama === "Sí") return true; return a.tipo !== "Aplicación" && a.tipo !== "Datos"; };
function ipCorta(ip) { var t = String(ip || "").split(/ \(|;/)[0].trim(); return t === "—" || t === "-" ? "" : t; }
function partirTexto(t, max) {
  var ps = String(t).split(/\s+/).filter(Boolean), ls = [], c = "";
  ps.forEach(function (w) { if (c && (c + " " + w).length > max) { ls.push(c); c = w; } else c = c ? c + " " + w : w; });
  if (c) ls.push(c);
  if (ls.length > 2) ls = [ls[0], ls.slice(1).join(" ")];
  if (ls[1] && ls[1].length > max + 2) ls[1] = ls[1].slice(0, max) + "…";
  return ls.length ? ls : [""];
}
/* Posiciones iniciales cuando no hay guardadas: una caja por zona, equipos en rejilla. */
function disponerNodos(nodos) {
  var grupos = [], porZona = {};
  nodos.forEach(function (n) { var z = n.zona; if (!porZona[z]) { porZona[z] = []; grupos.push(porZona[z]); } porZona[z].push(n); });
  var x = 20, y = 20, filaAlto = 0, MAX = 900;
  grupos.forEach(function (g) {
    var cols = Math.min(3, g.length), cw = 0, ch = 0;
    g.forEach(function (n) { cw = Math.max(cw, n.w); ch = Math.max(ch, n.h); }); cw += 16; ch += 14;
    var bw = cols * cw + 28, bh = Math.ceil(g.length / cols) * ch + 44;
    if (x > 20 && x + bw > MAX) { x = 20; y += filaAlto + 24; filaAlto = 0; }
    g.forEach(function (n, k) { n.x = x + 14 + (k % cols) * cw; n.y = y + 34 + Math.floor(k / cols) * ch; });
    x += bw + 24; filaAlto = Math.max(filaAlto, bh);
  });
}
P.topoOnPrem = function (mount, editable) {
  var d = P.d(), pos = (d.posiciones && d.posiciones.topo) || {};
  var nodos = d.activos.filter(P.enDiagrama).map(function (a) {
    var tl = partirTexto(a.nombre, 20), sub = ipCorta(a.ip), ancho = 0;
    tl.forEach(function (l) { ancho = Math.max(ancho, l.length * 6.9 + 22); }); if (sub) ancho = Math.max(ancho, sub.length * 6.1 + 22);
    return { id: a.id, zona: String(a.zona || "Sin zona"), tl: tl, sub: sub, w: Math.max(96, Math.min(200, Math.round(ancho))), h: Math.max(40, 14 + tl.length * 15 + (sub ? 15 : 0)), cls: "t-" + (a.tipo === "Servicio externo" ? "ext" : a.tipo === "Red" ? (/router|gateway|firewall|ngfw/i.test(a.nombre) ? "rt" : "sw") : a.tipo === "Servidor" && /base de datos|bd\b|archivos|backup|siem|logs/i.test(a.nombre) ? "fw" : "host"), x: 0, y: 0 };
  });
  mount.textContent = "";
  if (!nodos.length) { mount.appendChild(RA.el("p", "note", "No hay activos para dibujar. Agrega equipos de red o servidores en el inventario (o marca «Mostrar en el diagrama»).")); return; }
  var porId = {}; nodos.forEach(function (n) { porId[n.id] = n; });
  disponerNodos(nodos);
  nodos.forEach(function (n) { var q = pos[n.id]; if (Array.isArray(q) && isFinite(q[0]) && isFinite(q[1])) { n.x = +q[0]; n.y = +q[1]; } });
  var maxX = 0, maxY = 0; nodos.forEach(function (n) { maxX = Math.max(maxX, n.x + n.w); maxY = Math.max(maxY, n.y + n.h); });
  var hayCurva = (d.enlaces || []).some(function (e) { return e.curva === "Sí" && porId[e.de] && porId[e.a]; }), VW = Math.max(760, Math.ceil(maxX + 40)), VH = Math.max(300, Math.ceil(maxY + 50 + (hayCurva ? 70 : 0)));
  nodos.forEach(function (n) { n.x = Math.max(16, Math.min(VW - n.w, n.x)); n.y = Math.max(50, Math.min(VH - n.h, n.y)); });
  var b = svgBase("0 0 " + VW + " " + VH, "Topología on premise: " + nodos.length + " equipos agrupados por zona"), m = b.mk;

  /* zonas: un recuadro por zona, ajustado a sus equipos */
  var zonas = [], zPorNombre = {};
  nodos.forEach(function (n) { if (!zPorNombre[n.zona]) { var det = (d.zonas || []).filter(function (z) { return z.nombre === n.zona; })[0] || {}; zPorNombre[n.zona] = { nombre: n.zona, detalle: det.detalle || "", nota: det.nota || "", nodos: [] }; zonas.push(zPorNombre[n.zona]); } zPorNombre[n.zona].nodos.push(n); });
  zonas.forEach(function (z) {
    z.rect = m("rect", { rx: 10, "class": "zona" }); b.svg.appendChild(z.rect);
    z.tit = m("text", { "font-size": 10, "class": "zt" }, (z.nombre + (z.detalle ? " · " + z.detalle : "")).toUpperCase()); b.svg.appendChild(z.tit);
    if (z.nota) { z.nt = m("text", { "font-size": 10, "class": "tw" }, z.nota); b.svg.appendChild(z.nt); }
  });
  var capaEnlaces = m("g", {}); b.svg.appendChild(capaEnlaces);
  var enlaces = (d.enlaces || []).filter(function (e) { return porId[e.de] && porId[e.a]; }).map(function (e) {
    var curva = e.curva === "Sí", el = curva ? m("path", { fill: "none", "class": "tl", "stroke-width": 2 }) : m("line", { "class": "tl", "stroke-width": 2 });
    capaEnlaces.appendChild(el); var tx = null; if (e.etiqueta) { tx = m("text", { "text-anchor": "middle", "font-size": 10, "class": "tt" }, e.etiqueta); capaEnlaces.appendChild(tx); }
    return { a: porId[e.de], b: porId[e.a], curva: curva, el: el, tx: tx };
  });
  function borde(n, px, py) {
    var cx = n.x + n.w / 2, cy = n.y + n.h / 2, dx = px - cx, dy = py - cy; if (!dx && !dy) return [cx, cy];
    var k = Math.min(dx ? (n.w / 2) / Math.abs(dx) : Infinity, dy ? (n.h / 2) / Math.abs(dy) : Infinity); return [cx + dx * k, cy + dy * k];
  }
  function trazar() {
    zonas.forEach(function (z) {
      var x1 = Infinity, y1 = Infinity, x2 = 0, y2 = 0; z.nodos.forEach(function (n) { x1 = Math.min(x1, n.x); y1 = Math.min(y1, n.y); x2 = Math.max(x2, n.x + n.w); y2 = Math.max(y2, n.y + n.h); });
      var tope = z.nota ? 46 : 28, ancho = Math.max(x2 - x1 + 28, z.tit.textContent.length * 6.2 + 24, z.nt ? z.nt.textContent.length * 5.6 + 24 : 0);
      z.rect.setAttribute("x", x1 - 14); z.rect.setAttribute("y", y1 - tope); z.rect.setAttribute("width", ancho); z.rect.setAttribute("height", y2 - y1 + tope + 14);
      z.tit.setAttribute("x", x1 - 4); z.tit.setAttribute("y", y1 - tope + 16); if (z.nt) { z.nt.setAttribute("x", x1 - 4); z.nt.setAttribute("y", y1 - tope + 31); }
    });
    enlaces.forEach(function (e) {
      var A = e.a, B = e.b, x1, y1, x2, y2, mx, my;
      if (e.curva) {
        x1 = A.x + A.w / 2; y1 = A.y + A.h; x2 = B.x + B.w / 2; y2 = B.y + B.h; var fondo = Math.max(y1, y2) + 60, c = Math.max(40, (fondo - (y1 + y2) / 2) / 0.75);
        e.el.setAttribute("d", "M" + x1 + "," + y1 + " C" + x1 + "," + (y1 + c) + " " + x2 + "," + (y2 + c) + " " + x2 + "," + y2); mx = (x1 + x2) / 2; my = (y1 + y2) / 2 + c * 0.75 - 6;
      } else {
        var p1 = borde(A, B.x + B.w / 2, B.y + B.h / 2), p2 = borde(B, A.x + A.w / 2, A.y + A.h / 2); x1 = p1[0]; y1 = p1[1]; x2 = p2[0]; y2 = p2[1];
        e.el.setAttribute("x1", x1); e.el.setAttribute("y1", y1); e.el.setAttribute("x2", x2); e.el.setAttribute("y2", y2); mx = (x1 + x2) / 2; my = (y1 + y2) / 2 - 4;
      }
      if (e.tx) { e.tx.setAttribute("x", mx); e.tx.setAttribute("y", my); }
    });
  }
  function guardar() { var dd = P.d(); dd.posiciones = dd.posiciones || {}; dd.posiciones.topo = dd.posiciones.topo || {}; nodos.forEach(function (n) { dd.posiciones.topo[n.id] = [Math.round(n.x), Math.round(n.y)]; }); P.guardar(); }
  function punto(ev) { var pt = b.svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; return pt.matrixTransform(b.svg.getScreenCTM().inverse()); }
  function tamano() { var mx = 0, my = 0; nodos.forEach(function (n) { mx = Math.max(mx, n.x + n.w); my = Math.max(my, n.y + n.h); }); return [Math.max(760, Math.ceil(mx + 40)), Math.max(300, Math.ceil(my + 50 + (hayCurva ? 70 : 0)))]; }

  nodos.forEach(function (n) {
    var g = m("g", { "class": "tn " + n.cls, transform: "translate(" + n.x + "," + n.y + ")" });
    g.appendChild(m("rect", { x: 0, y: 0, width: n.w, height: n.h, rx: 8, "stroke-width": 1.6 }));
    n.tl.forEach(function (l, k) { g.appendChild(m("text", { x: n.w / 2, y: 19 + k * 15, "text-anchor": "middle", "font-size": 12 }, l)); });
    if (n.sub) g.appendChild(m("text", { x: n.w / 2, y: 19 + n.tl.length * 15, "text-anchor": "middle", "font-size": 10.5, "font-weight": 400 }, n.sub));
    function mover(x, y) { n.x = Math.max(16, Math.min(VW - n.w, x)); n.y = Math.max(50, Math.min(VH - n.h, y)); g.setAttribute("transform", "translate(" + n.x + "," + n.y + ")"); trazar(); }
    if (editable) {
      g.setAttribute("tabindex", "0"); g.setAttribute("role", "button"); g.setAttribute("aria-label", n.tl.join(" ") + ": arrastra o usa las flechas para moverlo"); g.style.touchAction = "none";
      var dx = 0, dy = 0, activo = false;
      g.addEventListener("pointerdown", function (ev) { var q = punto(ev); dx = q.x - n.x; dy = q.y - n.y; activo = true; g.setPointerCapture(ev.pointerId); g.classList.add("drag"); ev.preventDefault(); });
      g.addEventListener("pointermove", function (ev) { if (!activo) return; var q = punto(ev); mover(q.x - dx, q.y - dy); });
      var soltar = function () { if (!activo) return; activo = false; g.classList.remove("drag"); guardar(); var t = tamano(); if (t[0] !== VW || t[1] !== VH) P.topoOnPrem(mount, editable); };
      g.addEventListener("pointerup", soltar); g.addEventListener("pointercancel", soltar);
      g.addEventListener("keydown", function (ev) {
        var paso = ev.shiftKey ? 24 : 8, k = ev.key, mx = k === "ArrowLeft" ? -paso : k === "ArrowRight" ? paso : 0, my = k === "ArrowUp" ? -paso : k === "ArrowDown" ? paso : 0;
        if (mx || my) { ev.preventDefault(); mover(n.x + mx, n.y + my); guardar(); }
      });
    }
    b.svg.appendChild(g);
  });
  trazar();
  if (editable) { b.svg.classList.add("edit"); b.svg.setAttribute("role", "group"); }
  mount.appendChild(b.svg);
};
/* Vuelve a la distribución inicial (la del caso precargado si el inventario coincide, o la automática). */
P.topoRestablecer = function () {
  var s = P.semilla(), d = P.d(), aplica = s.activos.filter(P.enDiagrama).every(function (a) { return d.activos.some(function (x) { return x.id === a.id && x.nombre === a.nombre; }); });
  d.posiciones = d.posiciones || {}; d.posiciones.topo = aplica ? s.posiciones.topo : {}; P.guardar();
};

root.P = P;
})(typeof window !== "undefined" ? window : globalThis);
