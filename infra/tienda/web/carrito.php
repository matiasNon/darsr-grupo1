<?php require_once 'config.php';
function csrf_ok() { return isset($_POST['csrf']) && hash_equals($_SESSION['csrf'], (string)$_POST['csrf']); }
if (isset($_POST['agregar'])) {
  if (!csrf_ok()) { http_response_code(400); exit('Solicitud inválida.'); }
  $id = (int)$_POST['agregar']; $_SESSION['carrito'][$id] = min(10, ($_SESSION['carrito'][$id] ?? 0) + 1); header('Location: carrito.php'); exit;
}
if (isset($_POST['quitar'])) {
  if (!csrf_ok()) { http_response_code(400); exit('Solicitud inválida.'); }
  unset($_SESSION['carrito'][(int)$_POST['quitar']]); header('Location: carrito.php'); exit;
}
include 'header.php'; $total = 0; ?>
<h2>Carrito de compras</h2>
<?php if (!$_SESSION['carrito']): ?><p>El carrito esta vacio.</p><?php else: ?>
<table><tr><th>Producto</th><th>Cantidad</th><th>Subtotal</th><th></th></tr>
<?php foreach ($_SESSION['carrito'] as $id => $cant):
  $st = $db->prepare('SELECT nombre, precio FROM productos WHERE id = ?'); $st->bind_param('i', $id); $st->execute();
  $p = $st->get_result()->fetch_assoc(); if (!$p) continue; $sub = $p['precio'] * $cant; $total += $sub; ?>
  <tr><td><?= h($p['nombre']) ?></td><td><?= (int)$cant ?></td><td><?= clp($sub) ?></td>
  <td><form method="post"><input type="hidden" name="csrf" value="<?= h($_SESSION['csrf']) ?>"><input type="hidden" name="quitar" value="<?= (int)$id ?>"><button>Quitar</button></form></td></tr>
<?php endforeach; ?>
<tr><th colspan="2">Total</th><th><?= clp($total) ?></th><th></th></tr></table>
<p><a class="btn" href="checkout.php">Finalizar compra</a></p>
<?php endif; include 'footer.php'; ?>
