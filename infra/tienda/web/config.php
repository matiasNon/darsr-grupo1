<?php
// Configuración corregida: las credenciales ya no están en el código ni en el directorio web.
// Se leen de /etc/tienda/db.ini (fuera de /var/www, permisos 640 root:apache).
mysqli_report(MYSQLI_REPORT_OFF);
ini_set('display_errors', '0');
$cfg = @parse_ini_file('/etc/tienda/db.ini');
if (!$cfg) { error_log('tienda: falta /etc/tienda/db.ini'); http_response_code(503); die('Servicio no disponible.'); }
$db = @new mysqli($cfg['host'], $cfg['user'], $cfg['pass'], $cfg['name']);
if ($db->connect_error) {
    error_log('tienda: error de conexion a la BD: ' . $db->connect_error); // detalle solo en el log del servidor
    http_response_code(503); die('Servicio no disponible.');
}
$db->set_charset('utf8mb4');
session_set_cookie_params(['httponly' => true, 'secure' => true, 'samesite' => 'Lax']);
session_start();
if (!isset($_SESSION['carrito'])) { $_SESSION['carrito'] = []; }
if (!isset($_SESSION['csrf'])) { $_SESSION['csrf'] = bin2hex(random_bytes(32)); }

function clp($n) { return '$' . number_format($n, 0, ',', '.'); }
function h($s) { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }
