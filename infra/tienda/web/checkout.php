<?php require_once 'config.php';
$ok = null; $err = null;
if ($_SERVER['REQUEST_METHOD'] === 'POST' && $_SESSION['carrito']) {
  if (!isset($_POST['csrf']) || !hash_equals($_SESSION['csrf'], (string)$_POST['csrf'])) { http_response_code(400); exit('Solicitud inválida.'); }
  $nombre = trim((string)($_POST['nombre'] ?? '')); $rut = trim((string)($_POST['rut'] ?? ''));
  $email = trim((string)($_POST['email'] ?? '')); $tel = trim((string)($_POST['telefono'] ?? '')); $dir = trim((string)($_POST['direccion'] ?? ''));
  if ($nombre === '' || $rut === '' || $dir === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 100 || strlen($nombre) > 100 || strlen($rut) > 12 || strlen($dir) > 150 || strlen($tel) > 20) {
    $err = 'Revise los datos ingresados.';
  } else {
    // Corregido: todo con consultas preparadas y en una transacción (antes había SQL concatenado).
    $db->begin_transaction();
    try {
      $st = $db->prepare('INSERT INTO clientes (nombre, rut, email, telefono, direccion) VALUES (?,?,?,?,?)');
      $st->bind_param('sssss', $nombre, $rut, $email, $tel, $dir); $st->execute(); $cid = $db->insert_id;
      $items = []; $total = 0;
      $sp = $db->prepare('SELECT precio FROM productos WHERE id = ?');
      foreach ($_SESSION['carrito'] as $id => $cant) {
        $id = (int)$id; $cant = (int)$cant; $sp->bind_param('i', $id); $sp->execute();
        $r = $sp->get_result()->fetch_assoc();
        if ($r && $cant > 0) { $items[] = [$id, $cant, (int)$r['precio']]; $total += $r['precio'] * $cant; }
      }
      if (!$items) throw new Exception('carrito sin productos validos');
      $sped = $db->prepare('INSERT INTO pedidos (cliente_id, total) VALUES (?, ?)'); $sped->bind_param('ii', $cid, $total); $sped->execute(); $pid = $db->insert_id;
      $sd = $db->prepare('INSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, precio) VALUES (?,?,?,?)');
      $ss = $db->prepare('UPDATE productos SET stock = stock - ? WHERE id = ? AND stock >= ?');
      foreach ($items as [$id, $cant, $precio]) {
        $sd->bind_param('iiii', $pid, $id, $cant, $precio); $sd->execute();
        $ss->bind_param('iii', $cant, $id, $cant); $ss->execute();
        if ($ss->affected_rows !== 1) throw new Exception('stock insuficiente');
      }
      $db->commit(); $_SESSION['carrito'] = []; $ok = $pid;
    } catch (Throwable $e) { $db->rollback(); error_log('tienda: checkout fallido: ' . $e->getMessage()); $err = 'No se pudo registrar el pedido (revise el stock).'; }
  }
}
include 'header.php'; ?>
<h2>Finalizar compra</h2>
<?php if ($ok): ?><p>Pedido N&deg; <?= (int)$ok ?> registrado. Gracias por su compra.</p>
<?php elseif (!$_SESSION['carrito']): ?><p>El carrito esta vacio.</p>
<?php else: ?>
<?php if ($err) echo '<p><b>' . h($err) . '</b></p>'; ?>
<form method="post" class="card">
  <input type="hidden" name="csrf" value="<?= h($_SESSION['csrf']) ?>">
  Nombre<input name="nombre" required maxlength="100">
  RUT<input name="rut" required maxlength="12">
  Correo<input name="email" type="email" required maxlength="100">
  Telefono<input name="telefono" maxlength="20">
  Direccion de despacho<input name="direccion" required maxlength="150">
  <button>Confirmar pedido</button>
</form>
<?php endif; include 'footer.php'; ?>
