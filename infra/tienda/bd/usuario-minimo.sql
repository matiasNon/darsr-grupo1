-- Usuario de la aplicación con mínimos privilegios (reemplaza al 'tienda'@'%' con ALL PRIVILEGES ON *.*).
-- Solo se conecta desde la subred pública de la VPC (10.1.1.0/24) y solo ve la base darsr_g1.
-- @CLAVE@ se reemplaza al desplegar por un valor aleatorio que nunca se guarda en el repositorio.
CREATE USER IF NOT EXISTS 'tienda_app'@'10.1.1.%' IDENTIFIED BY '@CLAVE@';
ALTER USER 'tienda_app'@'10.1.1.%' IDENTIFIED BY '@CLAVE@';
-- El usuario inseguro del script original nunca se crea; si existiera, se elimina.
DROP USER IF EXISTS 'tienda'@'%';
GRANT SELECT ON darsr_g1.* TO 'tienda_app'@'10.1.1.%';
GRANT INSERT ON darsr_g1.clientes TO 'tienda_app'@'10.1.1.%';
GRANT INSERT ON darsr_g1.pedidos TO 'tienda_app'@'10.1.1.%';
GRANT INSERT ON darsr_g1.detalle_pedido TO 'tienda_app'@'10.1.1.%';
GRANT UPDATE (stock) ON darsr_g1.productos TO 'tienda_app'@'10.1.1.%';

-- Endurecimiento básico (equivalente a mysql_secure_installation)
DELETE FROM mysql.global_priv WHERE User='';
DROP DATABASE IF EXISTS test;
FLUSH PRIVILEGES;
