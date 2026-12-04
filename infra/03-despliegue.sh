#!/usr/bin/env bash
# Etapas 5 y 6 · Base de datos darsr_g1 y tienda TecnoNorte.
#  - BD (subred privada, sin Internet): MariaDB 10.11 desde el repositorio de Amazon Linux vía endpoint S3,
#    escucha solo en 10.1.2.10, restaura darsr_g1 y crea un usuario de aplicación con privilegios mínimos.
#  - Web (subred pública): Apache 2.4 + PHP 8.3 + mod_ssl, HTTPS con redirección desde HTTP, cabeceras de
#    seguridad, panel admin con usuario y clave, credenciales de la BD fuera del código y sin backup/.
#  - Certificado: si DOMINIO (en ids.env) tiene un registro DNS A hacia la IP elástica, se emite uno de
#    Let's Encrypt (validación HTTP-01, cuenta sin correo, renovación automática); si no, autofirmado para la IP.
# Las claves se generan aquí, viajan solo por SSH (entrada estándar, nunca en la línea de comandos)
# y se guardan únicamente en $SECRETOS, fuera del repositorio.
# Uso: IDS=<ids.env> SECRETOS=<archivo privado> SSHCFG=<config ssh con los hosts «web» y «bd»> ./03-despliegue.sh
set -euo pipefail
: "${IDS:?Falta IDS}"; : "${SECRETOS:?Falta SECRETOS}"; : "${SSHCFG:?Falta SSHCFG}"
. "$IDS"
G=1
DOMINIO="${DOMINIO:-$EIP}"
D="$(cd "$(dirname "$0")" && pwd)/tienda"
S() { ssh -F "$SSHCFG" "$@"; }

# Claves en hexadecimal (no requieren escape). Si ya existen se reutilizan: el script se puede re-ejecutar.
if [ -f "$SECRETOS" ]; then . "$SECRETOS"; fi
DB_PASS="${DB_PASS:-$(openssl rand -hex 24)}"; ADMIN_PASS="${ADMIN_PASS:-$(openssl rand -hex 12)}"
( umask 077; printf 'DB_PASS=%s\nADMIN_USER=admin\nADMIN_PASS=%s\n' "$DB_PASS" "$ADMIN_PASS" > "$SECRETOS" )

echo "== BD: MariaDB 10.11 en 10.$G.2.10"
S bd "sudo dnf -y -q install mariadb1011-server >/dev/null
sudo tee /etc/my.cnf.d/zz-tienda.cnf >/dev/null <<'EOF'
[mysqld]
bind-address=10.$G.2.10
skip-name-resolve
local-infile=0
EOF
sudo systemctl enable -q mariadb && sudo systemctl restart mariadb"

if [ "$(S bd "sudo mysql -N -e \"SELECT COUNT(*) FROM information_schema.schemata WHERE schema_name='darsr_g$G'\"")" = "0" ]; then
  echo "== BD: restaurando darsr_g$G"
  S bd 'sudo mysql' < "$D/bd/darsr_g$G.sql"
fi
echo "== BD: usuario de aplicación con privilegios mínimos"
sed "s/@CLAVE@/$DB_PASS/g" "$D/bd/usuario-minimo.sql" | S bd 'sudo mysql'

echo "== BD: respaldo diario (mysqldump, 7 días de retención en /root/respaldos)"
S bd "sudo tee /etc/systemd/system/respaldo-darsr.service >/dev/null <<'EOF'
[Unit]
Description=Respaldo diario de darsr_g$G
[Service]
Type=oneshot
UMask=0077
ExecStart=/bin/sh -c 'install -d -m 700 /root/respaldos && mysqldump --single-transaction darsr_g$G > /root/respaldos/darsr_g$G-\$(date +%%F).sql && find /root/respaldos -name \"darsr_g$G-*.sql\" -mtime +7 -delete'
EOF
sudo tee /etc/systemd/system/respaldo-darsr.timer >/dev/null <<'EOF'
[Unit]
Description=Respaldo diario de darsr_g$G
[Timer]
OnCalendar=*-*-* 03:30:00
Persistent=true
[Install]
WantedBy=timers.target
EOF
sudo systemctl daemon-reload && sudo systemctl enable -q --now respaldo-darsr.timer"

echo "== Web: Apache 2.4 + PHP 8.3 + mod_ssl"
S web 'sudo dnf -y -q install httpd mod_ssl httpd-tools php8.3 php8.3-mysqlnd php8.3-fpm mariadb1011 >/dev/null'

echo "== Web: código de la tienda corregida"
tar -C "$D/web" -cf - . | S web 'sudo rm -rf /var/www/html/* && sudo tar -C /var/www/html -xf - --no-same-owner --no-same-permissions \
  && sudo chown -R root:apache /var/www/html && sudo find /var/www/html -type d -exec chmod 755 {} + && sudo find /var/www/html -type f -exec chmod 644 {} +'

echo "== Web: credenciales de la BD en /etc/tienda/db.ini (fuera del sitio, 640 root:apache)"
printf '[db]\nhost=10.%s.2.10\nuser=tienda_app\npass=%s\nname=darsr_g%s\n' "$G" "$DB_PASS" "$G" \
  | S web 'sudo install -d -m 750 -o root -g apache /etc/tienda && sudo tee /etc/tienda/db.ini >/dev/null && sudo chown root:apache /etc/tienda/db.ini && sudo chmod 640 /etc/tienda/db.ini'

echo "== Web: usuario del panel admin (bcrypt)"
printf '%s' "$ADMIN_PASS" | S web 'sudo htpasswd -B -i -c /etc/httpd/.htpasswd-tienda admin 2>/dev/null && sudo chown root:apache /etc/httpd/.htpasswd-tienda && sudo chmod 640 /etc/httpd/.htpasswd-tienda'

echo "== Web: PHP endurecido"
S web "sudo tee /etc/php.d/99-tienda.ini >/dev/null <<'EOF'
expose_php=Off
display_errors=Off
log_errors=On
allow_url_fopen=Off
session.cookie_httponly=1
session.cookie_secure=1
session.cookie_samesite=Lax
session.use_strict_mode=1
EOF"

echo "== Web: certificado TLS y Apache"
S web "sudo test -f /etc/pki/tls/private/tienda.key || sudo openssl req -x509 -newkey rsa:2048 -nodes -days 365 \
  -subj '/O=TecnoNorte/CN=$EIP' -addext 'subjectAltName=IP:$EIP' \
  -keyout /etc/pki/tls/private/tienda.key -out /etc/pki/tls/certs/tienda.crt 2>/dev/null; sudo chmod 600 /etc/pki/tls/private/tienda.key"
sed -e "s/@IP@/$EIP/g" -e "s/@DOMINIO@/$DOMINIO/g" "$D/tienda.conf" | S web 'sudo tee /etc/httpd/conf.d/tienda.conf >/dev/null'
S web "sudo install -d -m 755 /var/www/acme
sudo sed -i '/<VirtualHost _default_:443>/,/<\/VirtualHost>/d' /etc/httpd/conf.d/ssl.conf
sudo rm -f /etc/httpd/conf.d/welcome.conf /etc/httpd/conf.d/autoindex.conf
sudo apachectl configtest 2>&1 | tail -1
sudo systemctl enable -q php-fpm httpd && sudo systemctl restart php-fpm httpd"

if [ "$DOMINIO" != "$EIP" ]; then
  echo "== Web: certificado de Let's Encrypt para $DOMINIO"
  S web "sudo dnf -q -y install certbot
sudo certbot certonly --webroot -w /var/www/acme -d $DOMINIO --non-interactive --agree-tos   --register-unsafely-without-email --keep-until-expiring --deploy-hook 'systemctl reload httpd'
sudo ln -sfn /etc/letsencrypt/live/$DOMINIO/fullchain.pem /etc/pki/tls/certs/tienda.crt
sudo ln -sfn /etc/letsencrypt/live/$DOMINIO/privkey.pem /etc/pki/tls/private/tienda.key
sudo systemctl enable -q --now certbot-renew.timer
sudo apachectl configtest 2>&1 | tail -1 && sudo systemctl reload httpd"
fi

echo "== SSH endurecido en ambos servidores (solo clave, sin root)"
for h in web bd; do
  S "$h" "sudo tee /etc/ssh/sshd_config.d/10-darsr.conf >/dev/null <<'EOF'
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
MaxAuthTries 3
X11Forwarding no
EOF
sudo sshd -t && sudo systemctl reload sshd"
done

echo "== Prueba rápida desde el propio servidor web"
S web "curl -sk https://localhost/ | grep -o 'Router WiFi 6' | head -1"
echo "Despliegue terminado: https://$DOMINIO/  (usuario y clave del panel en $SECRETOS)"
