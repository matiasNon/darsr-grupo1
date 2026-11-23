/* DARSR · modelo de datos del proyecto, catálogo ISO/IEC 27001:2022, cálculos y caso precargado (TecnoNorte). Sin dependencias. */
(function (root) {
"use strict";
var RA = root.RA, P = {};
var KEY = "darsr.proyecto";

/* ===== Catálogo de controles del Anexo A de ISO/IEC 27001:2022 (93 controles) ===== */
var ISO = {
"A.5.1":"Políticas de seguridad de la información","A.5.2":"Roles y responsabilidades de seguridad de la información","A.5.3":"Segregación de funciones","A.5.4":"Responsabilidades de la dirección","A.5.5":"Contacto con las autoridades","A.5.6":"Contacto con grupos de interés especial","A.5.7":"Inteligencia de amenazas","A.5.8":"Seguridad de la información en la gestión de proyectos","A.5.9":"Inventario de información y otros activos asociados","A.5.10":"Uso aceptable de la información y otros activos","A.5.11":"Devolución de activos","A.5.12":"Clasificación de la información","A.5.13":"Etiquetado de la información","A.5.14":"Transferencia de información","A.5.15":"Control de acceso","A.5.16":"Gestión de identidad","A.5.17":"Información de autenticación","A.5.18":"Derechos de acceso","A.5.19":"Seguridad de la información en las relaciones con proveedores","A.5.20":"Abordar la seguridad en los acuerdos con proveedores","A.5.21":"Gestión de la seguridad en la cadena de suministro TIC","A.5.22":"Seguimiento, revisión y gestión de cambios de servicios de proveedores","A.5.23":"Seguridad de la información para el uso de servicios en la nube","A.5.24":"Planificación y preparación de la gestión de incidentes","A.5.25":"Evaluación y decisión sobre eventos de seguridad","A.5.26":"Respuesta a incidentes de seguridad","A.5.27":"Aprendizaje de los incidentes de seguridad","A.5.28":"Recopilación de evidencia","A.5.29":"Seguridad de la información durante una interrupción","A.5.30":"Preparación de las TIC para la continuidad del negocio","A.5.31":"Requisitos legales, estatutarios, reglamentarios y contractuales","A.5.32":"Derechos de propiedad intelectual","A.5.33":"Protección de registros","A.5.34":"Privacidad y protección de datos personales","A.5.35":"Revisión independiente de la seguridad de la información","A.5.36":"Cumplimiento de políticas, reglas y normas","A.5.37":"Procedimientos operativos documentados",
"A.6.1":"Selección del personal","A.6.2":"Términos y condiciones de empleo","A.6.3":"Concienciación, educación y capacitación","A.6.4":"Proceso disciplinario","A.6.5":"Responsabilidades tras la terminación o cambio de empleo","A.6.6":"Acuerdos de confidencialidad","A.6.7":"Trabajo remoto","A.6.8":"Reporte de eventos de seguridad de la información",
"A.7.1":"Perímetros de seguridad física","A.7.2":"Entrada física","A.7.3":"Seguridad de oficinas, salas e instalaciones","A.7.4":"Monitoreo de la seguridad física","A.7.5":"Protección contra amenazas físicas y ambientales","A.7.6":"Trabajo en áreas seguras","A.7.7":"Escritorio y pantalla limpios","A.7.8":"Emplazamiento y protección de equipos","A.7.9":"Seguridad de los activos fuera de las instalaciones","A.7.10":"Medios de almacenamiento","A.7.11":"Servicios de apoyo","A.7.12":"Seguridad del cableado","A.7.13":"Mantenimiento de equipos","A.7.14":"Eliminación o reutilización segura de equipos",
"A.8.1":"Dispositivos finales de usuario","A.8.2":"Derechos de acceso privilegiado","A.8.3":"Restricción de acceso a la información","A.8.4":"Acceso al código fuente","A.8.5":"Autenticación segura","A.8.6":"Gestión de la capacidad","A.8.7":"Protección contra malware","A.8.8":"Gestión de vulnerabilidades técnicas","A.8.9":"Gestión de la configuración","A.8.10":"Eliminación de información","A.8.11":"Enmascaramiento de datos","A.8.12":"Prevención de fuga de datos","A.8.13":"Respaldo de la información","A.8.14":"Redundancia de instalaciones de procesamiento","A.8.15":"Registro de actividad (logging)","A.8.16":"Actividades de monitoreo","A.8.17":"Sincronización de relojes","A.8.18":"Uso de programas de utilidad privilegiados","A.8.19":"Instalación de software en sistemas operativos","A.8.20":"Seguridad de redes","A.8.21":"Seguridad de los servicios de red","A.8.22":"Segregación de redes","A.8.23":"Filtrado web","A.8.24":"Uso de criptografía","A.8.25":"Ciclo de vida de desarrollo seguro","A.8.26":"Requisitos de seguridad de las aplicaciones","A.8.27":"Arquitectura de sistemas seguros y principios de ingeniería","A.8.28":"Codificación segura","A.8.29":"Pruebas de seguridad en el desarrollo y la aceptación","A.8.30":"Desarrollo externalizado","A.8.31":"Separación de entornos de desarrollo, prueba y producción","A.8.32":"Gestión de cambios","A.8.33":"Información de prueba","A.8.34":"Protección de los sistemas de información durante las pruebas de auditoría"
};
P.ISO = ISO; RA.ISO = ISO;
P.CLASIF = ["Pública", "Interna", "Confidencial", "Restringida"];
P.ZONAS = ["Internet / ISP", "DMZ", "LAN Usuarios", "LAN Servidores", "AWS · cuenta", "AWS · subred pública", "AWS · subred privada"];
P.TIPOS = ["Red", "Servidor", "Aplicación", "Datos", "Estación de trabajo", "Servicio externo"];
P.TRAT = ["Mitigar", "Evitar", "Transferir", "Aceptar"];
P.ESTADOS = ["Pendiente", "En curso", "Completada", "Bloqueada"];
P.CTRL = ["Pendiente", "En curso", "Implementado"];
P.RESULT = ["Pendiente", "Aprobada", "Fallida"];
P.PROB = ["1 · Muy improbable (sin antecedentes ni facilidad de explotación)", "2 · Improbable (requiere condiciones especiales)", "3 · Posible (vulnerabilidad conocida, sin intentos documentados)", "4 · Probable (vulnerabilidad expuesta y de explotación conocida)", "5 · Casi seguro (explotable sin autenticación con herramientas públicas)"];
P.IMP = ["1 · Insignificante (sin efecto en datos ni servicio)", "2 · Menor (efecto limitado y recuperable)", "3 · Moderado (interrupción parcial o exposición acotada)", "4 · Mayor (exposición de datos personales o pérdida de servicio)", "5 · Crítico (compromiso total de datos personales o del servicio, con consecuencias legales)"];

/* ===== Caso precargado: TecnoNorte. «N» se reemplaza por el número de grupo en Alcance. ===== */
function R(id, ambito, activo, amenaza, vuln, hall, p, i, fuente, trat, control, iso, resp) {
  return { id: id, ambito: ambito, activo: activo, amenaza: amenaza, vulnerabilidad: vuln, hallazgos: hall, p: p, i: i, fuente: fuente,
    tratamiento: trat, control: control, iso: iso, responsable: resp, estadoControl: "Pendiente", nuevoTratamiento: "" };
}
P.semilla = function () {
  var web = "Administrador de la tienda", bd = "Administrador de BD", red = "Administrador de red";
  return {
    app: "DARSR", version: 1,
    meta: { org: "TecnoNorte", titulo: "Migración segura de la infraestructura on premise a AWS", grupo: "", integrantes: ["Matias Nonque", "Diego Barraza"],
      docente: "Daniel Ruz Moreno", asignatura: "Diseño de Arquitectura de Redes Seguras", sede: "La Serena", urlSistema: "https://darsr-grupoN.pages.dev", urlRepo: "https://github.com/<usuario>/darsr-grupoN", fecha: "" },
    alcance: {
      alcance: "El SGSI cubre la tienda web TecnoNorte (aplicación PHP), su base de datos darsr_tienda (MariaDB) y la infraestructura de red on premise que los soporta (router de borde, switches, DMZ, LAN de usuarios y LAN de servidores), además de su migración a la VPC 10.N.0.0/16 en AWS (cuenta del grupo). Incluye los datos personales de clientes (nombre, RUT, correo, teléfono y dirección). Queda fuera la infraestructura del proveedor de Internet y los dispositivos personales del personal.",
      objetivos: "1. Migrar la tienda y la base de datos a AWS sin perder datos ni disponibilidad.\n2. Corregir las falencias de seguridad detectadas antes de exponer el servicio en la nube.\n3. Proteger los datos personales de los clientes (Ley 21.719) y mantener trazabilidad de la actividad.\n4. Mantener el costo dentro de la capa gratuita de AWS.\n5. Demostrar con pruebas que los riesgos quedan bajo el criterio de aceptación.",
      umbral: 9,
      criterio: "Se acepta un riesgo residual de nivel Medio o inferior (R ≤ 9, escala 1–25). Todo riesgo residual Alto (10–16) o Crítico (17–25) exige un nuevo tratamiento y su aprobación explícita. Los riesgos sobre datos personales no se aceptan por encima de R = 6."
    },
    activos: [
      { id: "A-01", nombre: "Router de borde", tipo: "Red", zona: "Internet / ISP", ip: "200.100.0.6/29 (G0/0.100); G0/0.99 con IP del proveedor", servicio: "Cisco IOS: NAT inside/outside, gateway de la DMZ", clasif: "Interna", responsable: red },
      { id: "A-02", nombre: "Switch DMZ", tipo: "Red", zona: "DMZ", ip: "—", servicio: "Cisco: VLAN 99 y 100, troncal hacia el router", clasif: "Interna", responsable: red },
      { id: "A-03", nombre: "Servidor web", tipo: "Servidor", zona: "DMZ", ip: "200.100.0.1/29", servicio: "Ubuntu Server 24.04: Apache 2.4 + PHP 8.3 (80), SSH (22)", clasif: "Confidencial", responsable: web },
      { id: "A-04", nombre: "Servidor de base de datos", tipo: "Servidor", zona: "DMZ", ip: "200.100.0.3/29", servicio: "Ubuntu Server 24.04: MariaDB 10.11 (3306), SSH (22)", clasif: "Restringida", responsable: bd },
      { id: "A-05", nombre: "Aplicación tienda web TecnoNorte", tipo: "Aplicación", zona: "DMZ", ip: "200.100.0.1/29", servicio: "index, carrito, checkout, admin, config, backup/ (HTTP 80)", clasif: "Confidencial", responsable: web },
      { id: "A-06", nombre: "Base de datos darsr_tienda", tipo: "Datos", zona: "DMZ", ip: "200.100.0.3/29", servicio: "Tablas productos, clientes (RUT y datos personales), pedidos, detalle_pedido", clasif: "Restringida", responsable: bd },
      { id: "A-07", nombre: "Router (gateways LAN)", tipo: "Red", zona: "LAN Usuarios", ip: "192.168.10.1/24 (G0/1, DHCP); 192.168.20.1/24 (G0/2)", servicio: "Gateway VLAN 10 y VLAN 20; servidor DHCP de usuarios", clasif: "Interna", responsable: red },
      { id: "A-08", nombre: "Switch de acceso VLAN 10", tipo: "Red", zona: "LAN Usuarios", ip: "—", servicio: "Cisco: puertos de acceso VLAN 10", clasif: "Interna", responsable: red },
      { id: "A-09", nombre: "Estación de trabajo / auditoría", tipo: "Estación de trabajo", zona: "LAN Usuarios", ip: "DHCP (192.168.10.0/24)", servicio: "Cliente de la LAN de usuarios y equipo de auditoría", clasif: "Interna", responsable: "Personal TI" },
      { id: "A-10", nombre: "Switch 2 de acceso VLAN 20", tipo: "Red", zona: "LAN Servidores", ip: "—", servicio: "Cisco: puertos de acceso VLAN 20", clasif: "Interna", responsable: red },
      { id: "A-11", nombre: "Servidor de archivos", tipo: "Servidor", zona: "LAN Servidores", ip: "192.168.20.10/24", servicio: "Ubuntu Server: Samba (445), carpetas compartidas, SSH (22)", clasif: "Confidencial", responsable: "Administrador de servidores" },
      { id: "A-12", nombre: "Enlace de Internet (ISP)", tipo: "Servicio externo", zona: "Internet / ISP", ip: "IP del proveedor", servicio: "Enlace WAN conectado al Switch DMZ (VLAN 99)", clasif: "Pública", responsable: "Proveedor de Internet" }
    ],
    hallazgos: [
      { id: "H-01", activo: "A-05", tipo: "Tienda web", falencia: "Inyección SQL en el buscador de productos", amenaza: "Un atacante sin cuenta manipula la consulta para leer o modificar la base de datos", evidencia: "web/index.php línea 3: $sql = \"SELECT * FROM productos WHERE nombre LIKE '%$q%'\" — el parámetro q se concatena sin sanear ni usar consultas preparadas." },
      { id: "H-02", activo: "A-06", tipo: "Base de datos", falencia: "Usuario de aplicación con todos los privilegios y acceso desde cualquier host", amenaza: "Con la credencial filtrada se controla todo el servidor de BD y se accede desde cualquier lugar", evidencia: "bd/darsr_tienda.sql líneas 67–68: CREATE USER 'tienda'@'%' … GRANT ALL PRIVILEGES ON *.* TO 'tienda'@'%'." },
      { id: "H-03", activo: "A-05", tipo: "Tienda web", falencia: "Panel de administración sin autenticación", amenaza: "Cualquier visitante lista pedidos con nombre, RUT, correo, teléfono y dirección de los clientes", evidencia: "web/admin.php no verifica sesión ni credenciales; el enlace «Admin» está en el menú público (web/header.php)." },
      { id: "H-04", activo: "A-05", tipo: "Tienda web", falencia: "Respaldo de configuración publicado en el sitio", amenaza: "Descarga directa de las credenciales de la base de datos", evidencia: "web/backup/config.php.bak es idéntico a config.php y queda servido por Apache en /backup/config.php.bak." },
      { id: "H-05", activo: "A-05", tipo: "Tienda web", falencia: "Credenciales de la BD escritas en el código y con clave débil", amenaza: "Filtración por el repositorio, el respaldo o el servidor; clave adivinable", evidencia: "web/config.php: $DB_USER y $DB_PASS definidos en texto plano (valor omitido en este documento: clave débil y predecible). La misma clave está en el script SQL (línea 67)." },
      { id: "H-06", activo: "A-03", tipo: "Arquitectura", falencia: "Tráfico en HTTP sin cifrado", amenaza: "Interceptación de datos personales del checkout y de la sesión del carrito", evidencia: "Especificación técnica: la tienda se sirve por HTTP (puerto 80) y no hay HTTPS (443)." },
      { id: "H-07", activo: "A-04", tipo: "Arquitectura", falencia: "Servidor de base de datos en la DMZ con dirección IP pública", amenaza: "MariaDB (3306) alcanzable desde Internet y desde el servidor web comprometido", evidencia: "Especificación: BD en 200.100.0.3/29 (segmento DMZ). README del repositorio indica abrir bind-address para conexiones remotas." },
      { id: "H-08", activo: "A-05", tipo: "Tienda web", falencia: "Sin protección CSRF y sesión sin endurecer", amenaza: "Acciones forzadas en nombre del usuario; robo o fijación de sesión", evidencia: "Los formularios de carrito.php y checkout.php no usan token; web/config.php llama session_start() sin cookies Secure/HttpOnly/SameSite." },
      { id: "H-09", activo: "A-05", tipo: "Tienda web", falencia: "Compra sin transacción ni verificación de stock", amenaza: "Pedidos parciales o stock negativo ante fallos o compras simultáneas", evidencia: "web/checkout.php líneas 11–14: inserta pedido y detalle y ejecuta UPDATE productos SET stock = stock - cantidad sin transacción ni comprobar existencias." },
      { id: "H-10", activo: "A-05", tipo: "Tienda web", falencia: "Mensajes de error técnicos mostrados al usuario", amenaza: "Divulgación de la IP interna y de detalles del motor de BD", evidencia: "web/config.php: die('Error de conexion a ' . $DB_HOST …); web/index.php muestra $db->error." },
      { id: "H-11", activo: "A-06", tipo: "Base de datos", falencia: "Datos personales sin cifrado ni minimización", amenaza: "Exposición de RUT, correo, teléfono y dirección ante cualquier acceso a la BD", evidencia: "bd/darsr_tienda.sql: tabla clientes guarda rut, email, telefono y direccion en texto plano; no hay aviso de privacidad en checkout.php." },
      { id: "H-12", activo: "A-01", tipo: "Arquitectura", falencia: "Credenciales por defecto en todos los equipos (usuario y clave iguales)", amenaza: "Acceso administrativo trivial por fuerza bruta o conocimiento público", evidencia: "Especificación del docente: todos los servidores y equipos usan las mismas credenciales de laboratorio (valor no se registra en este sistema)." },
      { id: "H-13", activo: "A-03", tipo: "Arquitectura", falencia: "SSH (22) publicado en servidores de la DMZ sin restricción de origen", amenaza: "Intentos de fuerza bruta y acceso remoto no autorizado", evidencia: "Especificación: servidor web y BD exponen SSH (22) en 200.100.0.0/29." },
      { id: "H-14", activo: "A-02", tipo: "Arquitectura", falencia: "Servidor web y BD en el mismo segmento, sin filtrado entre ambos", amenaza: "El compromiso de uno habilita el movimiento lateral hacia el otro", evidencia: "Especificación: ambos servidores comparten 200.100.0.0/29 (VLAN 100) sin firewall ni ACL intermedia." },
      { id: "H-15", activo: "A-11", tipo: "Arquitectura", falencia: "Servicio Samba con carpetas compartidas sin evidencia de control de acceso", amenaza: "Acceso no autorizado o cifrado malicioso de archivos compartidos", evidencia: "Especificación: Samba (445) con carpetas compartidas en 192.168.20.10; no se documentan permisos ni respaldos (a verificar)." },
      { id: "H-16", activo: "A-01", tipo: "Arquitectura", falencia: "Sin registro ni monitoreo centralizado de la actividad", amenaza: "Incidentes no detectados y sin evidencia forense", evidencia: "La especificación no describe servidor de logs, SIEM ni respaldos (ausencia de evidencia: a confirmar con el docente)." }
    ],
    riesgos: [
      R("R-GN-01", "On premise", "A-05", "Extracción o alteración de la base de datos mediante inyección SQL", "Consulta concatenada en el buscador", ["H-01"], 5, 5,
        "P=5: explotable sin autenticación con herramientas públicas (sqlmap); OWASP Top 10 2021 A03. I=5: da acceso a la tabla clientes (datos personales) y a modificar pedidos. Evidencia H-01 (index.php:3).", "Mitigar",
        "Consultas preparadas (mysqli prepare) y validación de entrada; usuario de BD sin FILE ni privilegios globales; WAF si hay presupuesto.", ["A.8.28", "A.8.26", "A.8.29"], "Equipo de desarrollo"),
      R("R-GN-02", "On premise", "A-06", "Control total del servidor de BD con la credencial de la aplicación", "Usuario 'tienda'@'%' con ALL PRIVILEGES sobre *.*", ["H-02", "H-05"], 4, 5,
        "P=4: credencial débil y repetida en tres archivos, usable desde cualquier host. I=5: acceso total a todos los datos y bases. Evidencia H-02 y H-05.", "Mitigar",
        "Usuario con SELECT/INSERT/UPDATE sobre darsr_gN únicamente, restringido al Security Group del servidor web; clave robusta y rotada.", ["A.8.2", "A.8.3", "A.5.15", "A.5.18"], bd),
      R("R-GN-03", "On premise", "A-05", "Lectura de pedidos y datos de clientes por cualquier visitante", "admin.php sin autenticación", ["H-03"], 5, 4,
        "P=5: la página es pública y está enlazada en el menú. I=4: expone RUT, correo, teléfono y dirección de clientes (Ley 21.719). Evidencia H-03.", "Mitigar",
        "Autenticación con usuario individual y contraseña con hash, o restricción por IP/VPN; sesión con cookies Secure/HttpOnly; registro de accesos.", ["A.5.15", "A.8.5", "A.8.3", "A.5.34"], web),
      R("R-GN-04", "On premise", "A-05", "Obtención de las credenciales de la BD descargando el respaldo", "backup/config.php.bak accesible por HTTP", ["H-04"], 5, 4,
        "P=5: basta una petición GET; los buscadores y escáneres revisan rutas de respaldos (.bak). I=4: entrega la clave de la BD. Evidencia H-04.", "Evitar",
        "Eliminar backup/ del sitio publicado, bloquear extensiones .bak/.old y guardar respaldos fuera del directorio web.", ["A.8.9", "A.5.17", "A.8.3"], web),
      R("R-GN-05", "On premise", "A-05", "Filtración de credenciales almacenadas en el código", "Clave débil escrita en texto plano en config.php, en el respaldo .bak y en el SQL", ["H-05"], 4, 4,
        "P=4: el código se comparte por repositorio y la clave es débil. I=4: permite conectar a la BD. Evidencia H-05.", "Mitigar",
        "Credenciales fuera del código y del repositorio (archivo fuera de /var/www o AWS Secrets Manager / Parameter Store), clave robusta y rotación.", ["A.5.17", "A.8.4", "A.8.9"], web),
      R("R-GN-06", "On premise", "A-03", "Interceptación de datos personales y de la sesión en tránsito", "Servicio sólo en HTTP (80)", ["H-06"], 4, 4,
        "P=4: tráfico en claro captable en cualquier punto de la ruta (Wi-Fi, ISP). I=4: datos personales del checkout. Evidencia H-06.", "Mitigar",
        "HTTPS con certificado válido, redirección 80→443, HSTS y cookies Secure.", ["A.8.24", "A.5.14", "A.8.20"], web),
      R("R-GN-07", "On premise", "A-04", "Acceso directo a MariaDB desde Internet o desde el servidor web comprometido", "BD en la DMZ con IP pública y bind-address abierto", ["H-07", "H-14"], 4, 5,
        "P=4: el puerto 3306 es objetivo habitual de escaneo y fuerza bruta. I=5: contiene todos los datos personales. Evidencia H-07 y H-14.", "Mitigar",
        "BD en subred privada sin IP pública; 3306 sólo desde el Security Group del servidor web.", ["A.8.20", "A.8.22", "A.8.21"], red),
      R("R-GN-08", "On premise", "A-06", "Divulgación y uso indebido de datos personales de clientes", "Datos personales sin cifrado, sin minimización ni aviso de privacidad", ["H-11"], 3, 5,
        "P=3: depende de que falle otro control (R-GN-01 a R-GN-04). I=5: infracción a la Ley 21.719 y daño a los titulares. Evidencia H-11.", "Mitigar",
        "Cifrado en reposo (volúmenes EBS cifrados), minimizar datos del checkout, aviso de privacidad y acceso por mínimo privilegio.", ["A.5.34", "A.8.24", "A.8.11", "A.5.31"], bd),
      R("R-GN-09", "On premise", "A-03", "Acceso remoto no autorizado a los servidores", "Credenciales por defecto y SSH publicado", ["H-12", "H-13"], 5, 4,
        "P=5: SSH expuesto con credenciales conocidas recibe ataques automatizados continuos. I=4: control del servidor. Evidencia H-12 y H-13.", "Mitigar",
        "SSH sólo desde la IP de administración, autenticación por clave, sin contraseña ni root; cambio de todas las credenciales por defecto.", ["A.5.17", "A.8.5", "A.8.20", "A.8.9"], red),
      R("R-GN-10", "On premise", "A-02", "Movimiento lateral entre servidores de la DMZ", "Sin segmentación ni filtrado entre web y BD", ["H-14"], 3, 4,
        "P=3: requiere comprometer primero un servidor. I=4: alcanza la base de datos. Evidencia H-14.", "Mitigar",
        "Segmentar web y BD en subredes distintas con reglas de mínimo privilegio entre ellas.", ["A.8.22", "A.8.20"], red),
      R("R-GN-11", "On premise", "A-05", "Acciones forzadas o secuestro de sesión del carrito", "Sin token CSRF y cookies de sesión sin endurecer", ["H-08", "H-09"], 3, 3,
        "P=3: técnicas conocidas, requieren interacción del usuario. I=3: afecta pedidos y sesión, sin acceso a la BD. Evidencia H-08 y H-09.", "Mitigar",
        "Token CSRF, cookies Secure/HttpOnly/SameSite, transacción y verificación de stock en el checkout.", ["A.8.26", "A.8.28"], "Equipo de desarrollo"),
      R("R-GN-12", "On premise", "A-05", "Reconocimiento del entorno por mensajes de error", "Errores técnicos con IP y detalle del motor", ["H-10"], 3, 2,
        "P=3: se provoca con peticiones simples. I=2: entrega información útil pero no datos. Evidencia H-10.", "Mitigar",
        "Mensajes genéricos al usuario, errores detallados sólo en el registro del servidor (display_errors=Off).", ["A.8.9", "A.8.28"], web),
      R("R-GN-13", "On premise", "A-01", "Incidentes no detectados y sin evidencia forense", "Sin registro ni monitoreo centralizado", ["H-16"], 3, 4,
        "P=3: no hay evidencia de monitoreo (a confirmar). I=4: sin trazabilidad no se acota un incidente. Evidencia H-16.", "Mitigar",
        "Registro de actividad en AWS (CloudTrail) y de los servicios; retención y revisión periódica.", ["A.8.15", "A.8.16", "A.5.28"], red),
      R("R-GN-14", "On premise", "A-11", "Pérdida o cifrado de datos sin posibilidad de recuperación", "Sin respaldos verificados documentados (BD y archivos)", ["H-15", "H-16"], 3, 4,
        "P=3: no hay evidencia de respaldos ni de pruebas de restauración. I=4: pérdida de pedidos y archivos. Evidencia H-15 y H-16.", "Mitigar",
        "Respaldo periódico de la BD y de los archivos con prueba de restauración (snapshots EBS y dump de la BD).", ["A.8.13", "A.5.30"], "Administrador de servidores"),
      R("R-GN-15", "Migración", "MIG", "Cobros fuera de la capa gratuita de AWS", "Recursos mal dimensionados o olvidados encendidos", [], 3, 3,
        "P=3: es un error frecuente en cuentas nuevas. I=3: costo económico sin pérdida de datos. Fuente: límites de la capa gratuita de AWS.", "Mitigar",
        "AWS Budgets con alerta, instancias de la capa gratuita, etiquetado y revisión semanal de la facturación.", ["A.8.6", "A.5.23"], "Líder de migración"),
      R("R-GN-16", "Migración", "MIG", "Toma de control de la cuenta AWS", "Cuenta root sin MFA y uso de credenciales de largo plazo", [], 3, 5,
        "P=3: cuenta nueva sin MFA, sin intentos documentados. I=5: la cuenta root controla todos los recursos y datos. Fuente: buenas prácticas de seguridad de AWS IAM.", "Mitigar",
        "MFA en root, usuario IAM de administración con MFA, no usar root, claves de acceso no necesarias.", ["A.5.16", "A.8.5", "A.8.2"], "Líder de migración"),
      R("R-GN-17", "Migración", "MIG", "Exposición de datos o credenciales durante el traspaso", "Transferencia del script SQL y del código por canales sin proteger", [], 3, 4,
        "P=3: el traspaso pasa por estaciones y enlaces no controlados. I=4: incluye datos personales y claves. Fuente: contenido de darsr_tienda.sql.", "Mitigar",
        "Transferir por SSH/SCP con clave, usar datos de prueba, borrar copias temporales y no incluir claves en el código.", ["A.5.14", "A.8.24", "A.8.10"], "Líder de migración"),
      R("R-GN-18", "Migración", "MIG", "Exposición accidental de servicios por Security Groups mal configurados", "Reglas abiertas a 0.0.0.0/0", [], 4, 4,
        "P=4: error común al crear grupos de seguridad por consola. I=4: expone SSH o MariaDB a Internet. Fuente: lista de falencias H-07 y H-13 que se repetirían en la nube.", "Mitigar",
        "Security Groups por mínimo privilegio, revisión de reglas antes de abrir y escaneo de puertos de verificación.", ["A.8.20", "A.8.9", "A.8.32"], "Líder de migración"),
      R("R-GN-19", "Migración", "MIG", "Pérdida de datos o indisponibilidad al migrar sin plan de retorno", "Cambio sin respaldo previo ni rollback", [], 3, 4,
        "P=3: la restauración del SQL puede fallar o quedar incompleta. I=4: pérdida de pedidos y servicio caído. Fuente: contenido de darsr_tienda.sql (4 pedidos y 6 clientes).", "Mitigar",
        "Respaldo previo de la BD, migración por etapas con verificación y plan de retorno al entorno on premise.", ["A.8.13", "A.5.30", "A.8.32"], "Líder de migración"),
      R("R-GN-20", "Migración", "MIG", "Falta de trazabilidad de las acciones en la cuenta AWS", "CloudTrail sin configurar", [], 3, 3,
        "P=3: no viene activo para eventos de datos ni con retención propia. I=3: dificulta investigar cambios de configuración. Fuente: configuración por defecto de AWS CloudTrail.", "Mitigar",
        "CloudTrail multi-región con registro en bucket S3 protegido y validación de integridad.", ["A.8.15", "A.8.16"], "Líder de migración")
    ],
    migracion: {
      etapas: [
        { id: "E-01", nombre: "Asegurar la cuenta AWS", responsable: "Líder de migración", estado: "Pendiente", avance: 0, fecha: "", descripcion: "MFA en la cuenta root, usuario IAM de administración con MFA y alerta de presupuesto (AWS Budgets) para evitar cobros fuera de la capa gratuita." },
        { id: "E-02", nombre: "Red: VPC y subredes", responsable: "Líder de migración", estado: "Pendiente", avance: 0, fecha: "", descripcion: "VPC 10.N.0.0/16, subred pública 10.N.1.0/24 (web), subred privada 10.N.2.0/24 (BD), Internet Gateway y tablas de enrutamiento." },
        { id: "E-03", nombre: "Security Groups", responsable: "Líder de migración", estado: "Pendiente", avance: 0, fecha: "", descripcion: "sg-web: 80/443 desde Internet y 22 solo desde la IP de administración. sg-db: 3306 solo desde sg-web. BD sin IP pública." },
        { id: "E-04", nombre: "Instancias EC2", responsable: "Equipo", estado: "Pendiente", avance: 0, fecha: "", descripcion: "Servidor web y servidor de BD en la capa gratuita, con volúmenes EBS cifrados." },
        { id: "E-05", nombre: "Base de datos darsr_gN", responsable: "Administrador de BD", estado: "Pendiente", avance: 0, fecha: "", descripcion: "Restaurar darsr_tienda.sql como darsr_gN, sin el usuario ALL; crear usuario de aplicación con privilegios mínimos sobre darsr_gN." },
        { id: "E-06", nombre: "Despliegue de la tienda", responsable: "Administrador de la tienda", estado: "Pendiente", avance: 0, fecha: "", descripcion: "Desplegar desde el repositorio, credenciales fuera del código, eliminar backup/, proteger admin.php, corregir inyección SQL y habilitar HTTPS." },
        { id: "E-07", nombre: "Registro y monitoreo", responsable: "Equipo", estado: "Pendiente", avance: 0, fecha: "", descripcion: "CloudTrail activo y verificación de eventos; revisión de reglas de red." },
        { id: "E-08", nombre: "Verificación y cierre", responsable: "Equipo", estado: "Pendiente", avance: 0, fecha: "", descripcion: "Pruebas extremo a extremo, escaneo de puertos, pruebas de aplicación y recálculo del riesgo residual contra el criterio de aceptación." }
      ],
      arq: { region: "us-east-1", vpc: "10.N.0.0/16", subredPublica: "10.N.1.0/24", subredPrivada: "10.N.2.0/24", descripcion: "VPC con dos subredes: la pública aloja el servidor web (Apache + PHP) con Internet Gateway y la privada aloja la base de datos sin IP pública. El tráfico a la BD sólo se permite desde el Security Group del servidor web." },
      componentes: [
        { id: "C-01", componente: "VPC 10.N.0.0/16", detalle: "Red virtual aislada del grupo", ubicacion: "AWS · cuenta" },
        { id: "C-02", componente: "Subred pública 10.N.1.0/24", detalle: "Servidor web, ruta 0.0.0.0/0 al Internet Gateway", ubicacion: "AWS · subred pública" },
        { id: "C-03", componente: "Subred privada 10.N.2.0/24", detalle: "Servidor de BD, sin ruta directa a Internet", ubicacion: "AWS · subred privada" },
        { id: "C-04", componente: "EC2 servidor web", detalle: "Ubuntu 24.04, Apache + PHP, volumen EBS cifrado", ubicacion: "AWS · subred pública" },
        { id: "C-05", componente: "EC2 servidor de BD", detalle: "Ubuntu 24.04, MariaDB, base darsr_gN, volumen EBS cifrado", ubicacion: "AWS · subred privada" },
        { id: "C-06", componente: "Security Groups sg-web y sg-db", detalle: "Filtrado de mínimo privilegio entre capas", ubicacion: "AWS · cuenta" },
        { id: "C-07", componente: "CloudTrail y AWS Budgets", detalle: "Registro de actividad y alerta de costos", ubicacion: "AWS · cuenta" }
      ],
      responsabilidad: [
        { id: "S-01", componente: "Infraestructura física, hipervisor y red global", aws: "Seguridad de la nube", grupo: "—" },
        { id: "S-02", componente: "VPC, subredes, rutas y Security Groups", aws: "Provee los servicios", grupo: "Diseña y configura las reglas (mínimo privilegio)" },
        { id: "S-03", componente: "Sistema operativo de las EC2 (parches, SSH, usuarios)", aws: "—", grupo: "Total (modelo IaaS)" },
        { id: "S-04", componente: "Aplicación web y base de datos", aws: "—", grupo: "Total: código, credenciales, usuario de BD, copias" },
        { id: "S-05", componente: "Cifrado de volúmenes EBS", aws: "Provee el mecanismo (KMS)", grupo: "Activarlo y gestionar las claves" },
        { id: "S-06", componente: "Cuentas y accesos (IAM, MFA)", aws: "Provee IAM y MFA", grupo: "Configurar usuarios, MFA y permisos" },
        { id: "S-07", componente: "Registro de actividad", aws: "Provee CloudTrail", grupo: "Activarlo, conservarlo y revisarlo" },
        { id: "S-08", componente: "Datos personales de clientes", aws: "—", grupo: "Total: clasificación, minimización y cumplimiento legal" }
      ],
      evidencias: []
    },
    verificacion: { pruebas: [
      { id: "V-01", riesgo: "R-GN-01", prueba: "Inyección SQL en el buscador (comilla simple y payload con sqlmap)", herramienta: "sqlmap / navegador", resultado: "Pendiente", evidencia: "", pr: "", ir: "" },
      { id: "V-02", riesgo: "R-GN-02", prueba: "Conexión a MariaDB desde fuera del Security Group web y verificación de GRANT del usuario", herramienta: "mysql / SHOW GRANTS", resultado: "Pendiente", evidencia: "", pr: "", ir: "" },
      { id: "V-03", riesgo: "R-GN-03", prueba: "Acceso a /admin.php sin sesión", herramienta: "curl / navegador", resultado: "Pendiente", evidencia: "", pr: "", ir: "" },
      { id: "V-04", riesgo: "R-GN-04", prueba: "Petición a /backup/config.php.bak (debe responder 404 o 403)", herramienta: "curl -I", resultado: "Pendiente", evidencia: "", pr: "", ir: "" },
      { id: "V-05", riesgo: "R-GN-06", prueba: "Acceso por HTTPS, redirección desde HTTP y cabecera HSTS", herramienta: "curl -I / SSL Labs", resultado: "Pendiente", evidencia: "", pr: "", ir: "" },
      { id: "V-06", riesgo: "R-GN-07", prueba: "Escaneo de puertos al servidor de BD desde Internet (3306 y 22 deben estar cerrados)", herramienta: "nmap", resultado: "Pendiente", evidencia: "", pr: "", ir: "" },
      { id: "V-07", riesgo: "R-GN-09", prueba: "Escaneo del servidor web: sólo 80/443 abiertos; SSH desde la IP de administración", herramienta: "nmap", resultado: "Pendiente", evidencia: "", pr: "", ir: "" },
      { id: "V-08", riesgo: "R-GN-16", prueba: "Verificar MFA en root, usuario IAM de administración y alerta de AWS Budgets", herramienta: "Consola AWS (IAM Credential Report)", resultado: "Pendiente", evidencia: "", pr: "", ir: "" },
      { id: "V-09", riesgo: "R-GN-20", prueba: "Verificar eventos recientes en CloudTrail", herramienta: "Consola AWS / aws cloudtrail lookup-events", resultado: "Pendiente", evidencia: "", pr: "", ir: "" },
      { id: "V-10", riesgo: "R-GN-08", prueba: "Validar volúmenes EBS cifrados y operatividad extremo a extremo (catálogo, carrito, pedido)", herramienta: "Consola AWS / navegador", resultado: "Pendiente", evidencia: "", pr: "", ir: "" }
    ] },
    politica: {
      general: {
        objetivo: "Proteger la confidencialidad, integridad y disponibilidad de la información de TecnoNorte, en especial los datos personales de sus clientes, tanto en su infraestructura on premise como en AWS, y asegurar el cumplimiento de la normativa aplicable.",
        alcance: "Aplica a todo el personal, proveedores y terceros que usen o administren la tienda web, la base de datos, la red y la cuenta AWS de TecnoNorte, y a la información que éstos procesan, cualquiera sea su ubicación.",
        roles: "Dirección: aprueba la política y asigna recursos. Responsable de seguridad de la información: mantiene el SGSI y evalúa riesgos. Administradores de red, servidores, BD y tienda: implementan y operan los controles. Todo el personal: cumple la política y reporta incidentes.",
        marco: "ISO/IEC 27001:2022 y 27002:2022 (controles del Anexo A), NIST Cybersecurity Framework 2.0, Ley 21.663 Marco de Ciberseguridad y Ley 21.719 de Protección de Datos Personales.",
        lineamientos: "1. Mínimo privilegio y acceso con identidad individual y MFA para administración.\n2. Cifrado de los datos personales en tránsito y en reposo.\n3. Segmentación de la red: la base de datos nunca es pública.\n4. Credenciales fuera del código y rotadas; prohibido usar credenciales por defecto.\n5. Registro de actividad y revisión periódica.\n6. Respaldos verificados y plan de retorno en todo cambio.\n7. Todo cambio (incluida la migración) se evalúa en riesgo antes de ejecutarse.",
        sanciones: "El incumplimiento se trata según el reglamento interno y la normativa vigente, sin perjuicio de las acciones civiles o penales que correspondan. Los incidentes se registran y se analizan sus causas.",
        revision: "Revisión al menos una vez al año, tras un incidente grave o ante cambios relevantes en la infraestructura o la normativa. El registro de versiones queda en el repositorio del proyecto."
      },
      especificas: [
        { id: "P-01", ambito: "On premise", titulo: "Política de seguridad de la infraestructura on premise", texto: "1. Los equipos de red y servidores usan credenciales únicas, robustas y rotadas; se prohíben las credenciales por defecto.\n2. El acceso administrativo (SSH) se permite sólo desde la red de administración y con clave.\n3. La red se segmenta: el servidor de BD no se publica y el tráfico entre zonas se filtra por reglas explícitas.\n4. Toda aplicación web debe usar consultas preparadas, autenticar sus paneles administrativos y no publicar respaldos ni archivos de configuración.\n5. Se mantiene registro y respaldo verificado de servidores y archivos compartidos.", riesgos: ["R-GN-01", "R-GN-02", "R-GN-03", "R-GN-04", "R-GN-05", "R-GN-06", "R-GN-07", "R-GN-08", "R-GN-09", "R-GN-10", "R-GN-11", "R-GN-12", "R-GN-13", "R-GN-14"] },
        { id: "P-02", ambito: "On cloud", titulo: "Política de seguridad en la nube (AWS)", texto: "1. La cuenta root tiene MFA y no se usa en la operación diaria; la administración se hace con usuarios IAM nominales con MFA.\n2. Se define un presupuesto con alerta (AWS Budgets) y sólo se usan recursos de la capa gratuita autorizados.\n3. Los Security Groups aplican mínimo privilegio; ninguna base de datos tiene IP pública.\n4. Los volúmenes EBS y los datos personales se cifran en reposo; el tráfico público usa HTTPS.\n5. CloudTrail permanece activo y sus registros se conservan y revisan.\n6. Toda migración o cambio se ejecuta por etapas, con respaldo previo, evidencias y plan de retorno.", riesgos: ["R-GN-15", "R-GN-16", "R-GN-17", "R-GN-18", "R-GN-19", "R-GN-20", "R-GN-06", "R-GN-07", "R-GN-08"] }
      ]
    }
  };
};

/* ===== Persistencia ===== */
var cache = null;
function normalizar(o) {
  var s = P.semilla();
  ["meta", "alcance", "migracion", "verificacion", "politica"].forEach(function (k) { o[k] = Object.assign({}, s[k], o[k] || {}); });
  ["activos", "hallazgos", "riesgos"].forEach(function (k) { if (!Array.isArray(o[k])) o[k] = s[k]; });
  o.migracion.etapas = o.migracion.etapas || []; o.migracion.componentes = o.migracion.componentes || [];
  o.migracion.responsabilidad = o.migracion.responsabilidad || []; o.migracion.evidencias = o.migracion.evidencias || [];
  o.migracion.arq = Object.assign({}, s.migracion.arq, o.migracion.arq || {});
  o.verificacion.pruebas = o.verificacion.pruebas || [];
  o.politica.general = Object.assign({}, s.politica.general, o.politica.general || {}); o.politica.especificas = o.politica.especificas || [];
  if (!Array.isArray(o.meta.integrantes)) o.meta.integrantes = String(o.meta.integrantes || "").split(/\s*,\s*/).filter(Boolean);
  return o;
}
P.d = function () {
  if (cache) return cache;
  var v = null;
  try { var s = localStorage.getItem(KEY); if (s) v = JSON.parse(s); } catch (e) { v = null; }
  if (!v || v.app !== "DARSR") v = P.semilla();
  cache = normalizar(v); return cache;
};
P.guardar = function () { try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch (e) {} };
P.exportar = function () { return JSON.parse(JSON.stringify(P.d())); };
P.importar = function (o) {
  if (!o || o.app !== "DARSR" || typeof o !== "object") throw new Error("El archivo no es un proyecto DARSR.");
  ["activos", "hallazgos", "riesgos"].forEach(function (k) { if (!Array.isArray(o[k])) throw new Error("Formato inválido en «" + k + "»."); });
  o.riesgos.forEach(function (r) { if (!(r.p >= 1 && r.p <= 5 && r.i >= 1 && r.i <= 5)) throw new Error("Riesgo " + r.id + " con probabilidad o impacto fuera de 1–5."); });
  cache = normalizar(o); P.guardar();
};
P.restablecer = function () { cache = normalizar(P.semilla()); P.guardar(); };

/* Cambia el número de grupo en todo el proyecto (R-GN-XX, 10.N.0.0/16, darsr_gN, darsr-grupoN) */
P.setGrupo = function (n) {
  n = String(n).trim();
  if (!/^\d{1,3}$/.test(n) || +n < 1 || +n > 255) throw new Error("El número de grupo debe estar entre 1 y 255.");
  var d = P.d(), old = d.meta.grupo ? String(d.meta.grupo) : "N";
  if (old === n) return;
  var s = JSON.stringify(d);
  s = s.split("R-G" + old + "-").join("R-G" + n + "-")
       .split("darsr_g" + old).join("darsr_g" + n)
       .split("darsr-grupo" + old).join("darsr-grupo" + n)
       .split("proyecto-grupo" + old).join("proyecto-grupo" + n)
       .replace(new RegExp("(?<![\\d.])10\\." + old + "\\.", "g"), "10." + n + ".");
  cache = normalizar(JSON.parse(s)); cache.meta.grupo = n; P.guardar();
};
P.g = function () { return P.d().meta.grupo || "N"; };

/* ===== Cálculos ===== */
P.inh = function (r) { return RA.calc(r.p, r.i); };
P.pruebasDe = function (id) { return P.d().verificacion.pruebas.filter(function (t) { return t.riesgo === id; }); };
P.resid = function (r) {
  var ok = P.pruebasDe(r.id).filter(function (t) { return t.resultado === "Aprobada" && t.pr >= 1 && t.ir >= 1; });
  if (!ok.length) { var c0 = RA.calc(r.p, r.i); return { p: r.p, i: r.i, r: c0.r, n: c0.n, verificado: false }; }
  var t = ok[ok.length - 1], c = RA.calc(+t.pr, +t.ir); return { p: +t.pr, i: +t.ir, r: c.r, n: c.n, verificado: true };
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
  return Math.round(e.reduce(function (a, x) { return a + (x.estado === "Completada" ? 100 : Math.max(0, Math.min(100, +x.avance || 0))); }, 0) / e.length);
};
P.stats = function () {
  var d = P.d(), conCtrl = d.riesgos.filter(function (r) { return r.control; }), impl = d.riesgos.filter(function (r) { return r.estadoControl === "Implementado"; });
  var sobre = d.riesgos.filter(function (r) { return P.resid(r).r > P.umbral(); });
  var verif = d.riesgos.filter(function (r) { return P.resid(r).verificado; });
  return { activos: d.activos.length, riesgos: d.riesgos.length, inh: P.niveles("inh"), res: P.niveles("res"), controles: conCtrl.length, aplicados: impl.length,
    avance: P.avance(), sobre: sobre.length, verificados: verif.length, hallazgos: d.hallazgos.length, pruebas: d.verificacion.pruebas.length,
    pruebasOk: d.verificacion.pruebas.filter(function (t) { return t.resultado === "Aprobada"; }).length };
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

/* Bloque de mapa de calor 5×5: modo "inh" (inherente) o "res" (residual verificado) */
P.mapaCalor = function (mount, modo) {
  var w = RA.el("div", "heatwrap"), ejeY = RA.el("div", "axisY", "Probabilidad →"), h = RA.el("div", "heat");
  w.appendChild(ejeY); w.appendChild(h); mount.appendChild(w);
  var datos = P.d().riesgos.map(function (r) { var s = modo === "inh" ? { p: r.p, i: r.i } : P.resid(r); return { id: r.id.replace(/^R-/, ""), p: s.p, i: s.i, pr: s.p, ir: s.i }; });
  RA.heat(h, datos, "inh");
};

root.P = P;
})(typeof window !== "undefined" ? window : globalThis);
