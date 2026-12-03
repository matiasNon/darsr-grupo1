<?php include 'header.php';
$q = (string)($_GET['q'] ?? '');
// Corregido: consulta preparada (antes se concatenaba $q en el SQL: inyección SQL).
$st = $db->prepare('SELECT id, nombre, descripcion, precio, stock FROM productos WHERE nombre LIKE ? ORDER BY id');
$like = '%' . $q . '%';
$st->bind_param('s', $like);
$st->execute();
$res = $st->get_result();
?>
<form method="get"><input name="q" placeholder="Buscar producto..." value="<?= h($q) ?>" maxlength="60"></form>
<div class="grid">
<?php if ($res) while ($p = $res->fetch_assoc()): ?>
  <div class="card">
    <h3><?= h($p['nombre']) ?></h3>
    <p><?= h($p['descripcion']) ?></p>
    <p class="precio"><?= clp($p['precio']) ?></p>
    <p>Stock: <?= (int)$p['stock'] ?></p>
    <form method="post" action="carrito.php">
      <input type="hidden" name="csrf" value="<?= h($_SESSION['csrf']) ?>">
      <input type="hidden" name="agregar" value="<?= (int)$p['id'] ?>">
      <button>Agregar al carrito</button>
    </form>
  </div>
<?php endwhile; else echo '<p>No se pudo consultar el catálogo.</p>'; ?>
</div>
<?php include 'footer.php'; ?>
