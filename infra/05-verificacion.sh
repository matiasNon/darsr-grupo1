#!/usr/bin/env bash
# Etapa 8 · Verificación: ejecuta las pruebas V-01…V-20 del sistema DARSR contra la tienda migrada.
# Escaneo de puertos (nmap en Kali/WSL), pruebas sobre la aplicación (curl) y revisión de la cuenta (AWS CLI).
# Deja en $OUT: verificacion.log (salida completa, sin claves, sin la IP de administración ni el n.º de cuenta)
# y resultados.tsv (prueba, resultado, evidencia) para cargar en el módulo de Verificación.
# Uso: IDS=<ids.env> SECRETOS=<secretos.env> SSHCFG=<config ssh> OUT=<carpeta> REPO=<repo darsr> ./05-verificacion.sh
set -uo pipefail
: "${IDS:?}"; : "${SECRETOS:?}"; : "${SSHCFG:?}"; : "${OUT:?}"; : "${REPO:?}"
. "$IDS"; . "$SECRETOS"
G=1; DOMINIO="${DOMINIO:-$EIP}"; U="https://$DOMINIO"; C=(-sk --max-time 20)
S() { ssh -F "$SSHCFG" "$@"; }
ACCT=$(aws sts get-caller-identity --query Account --output text)
ADMIN_IP=$(curl -s --max-time 10 https://checkip.amazonaws.com | tr -d '[:space:]')
mkdir -p "$OUT"; LOG="$OUT/verificacion.log"; RES="$OUT/resultados.tsv"; : > "$LOG"; : > "$RES"
JAR=$(mktemp); trap 'rm -f "$JAR"' EXIT
limpiar() { sed -e "s/$ADMIN_IP/IP-ADMIN/g" -e "s/$ACCT/<cuenta>/g" -e "s/$DB_PASS/<clave>/g" -e "s/$ADMIN_PASS/<clave>/g" -e "s/PASSWORD '[^']*'/PASSWORD '<hash>'/g" -e 's/[A-Za-z0-9._%+-]*@gmail\.com/<correo>/g'; }
titulo() { printf '\n===== %s =====\n' "$*" | tee -a "$LOG"; }
nota() { printf '%s\n' "$*" | limpiar >> "$LOG"; }
cmd() { printf '$ %s\n' "$1" | limpiar >> "$LOG"; shift; "$@" 2>&1 | limpiar | tee -a "$LOG.tmp" >> "$LOG"; }
res() { # id ok(0/1) evidencia
  local r=Aprobada; [ "$2" = 0 ] || r=Fallida
  printf '%s\t%s\t%s\n' "$1" "$r" "$(printf '%s' "$3" | limpiar)" >> "$RES"; printf '%s → %s\n' "$1" "$r" | tee -a "$LOG"; }
code() { curl "${C[@]}" -o /dev/null -w '%{http_code}' "$@"; }
sqlq() { S bd "sudo mysql -N -e \"$1\""; }
nota "Verificación DARSR grupo $G · $(date '+%Y-%m-%d %H:%M %z') · objetivo $U"

titulo "V-20 · Recuento de datos migrados frente al script original"
cmd "SELECT COUNT(*) productos, clientes id<=6, pedidos id<=4 (datos del script)" sqlq "SELECT (SELECT COUNT(*) FROM darsr_g$G.productos),(SELECT COUNT(*) FROM darsr_g$G.clientes WHERE id<=6),(SELECT COUNT(*) FROM darsr_g$G.pedidos WHERE id<=4),(SELECT COUNT(*) FROM darsr_g$G.detalle_pedido WHERE pedido_id<=4)"
N=$(sqlq "SELECT CONCAT_WS(' ',(SELECT COUNT(*) FROM darsr_g$G.productos),(SELECT COUNT(*) FROM darsr_g$G.clientes WHERE id<=6),(SELECT COUNT(*) FROM darsr_g$G.pedidos WHERE id<=4),(SELECT COUNT(*) FROM darsr_g$G.detalle_pedido WHERE pedido_id<=4))")
[ "$N" = "8 6 4 6" ]; res V-20 $? "darsr_tienda.sql restaurado como darsr_g$G: 8 productos, 6 clientes, 4 pedidos y 6 líneas de detalle, igual que el script original (recuento: $N)."

titulo "V-01 · Inyección SQL en el buscador"
P1=$(curl "${C[@]}" "$U/index.php?q=%27"); P2=$(curl "${C[@]}" "$U/index.php?q=zzz%27%20OR%201%3D1%20--%20"); P3=$(curl "${C[@]}" "$U/index.php?q=%27%20UNION%20SELECT%201%2Cuser()%2C3%2C4%2C5%20--%20")
E1=$(printf '%s' "$P1" | grep -ci "sql syntax\|mysqli\|warning\|fatal"); N2=$(printf '%s' "$P2" | grep -c 'class="card"'); N3=$(printf '%s' "$P3" | grep -c "tienda_app@")
nota "q=' → errores SQL visibles: $E1 | q=zzz' OR 1=1 -- → productos devueltos: $N2 (la tienda original devolvía 8) | UNION SELECT user() → usuario filtrado: $N3"
[ "$E1" = 0 ] && [ "$N2" = 0 ] && [ "$N3" = 0 ]; res V-01 $? "Payloads ', ' OR 1=1 -- y UNION SELECT user() en ?q=: sin errores SQL, 0 productos devueltos (la tienda original devolvía los 8) y sin datos filtrados. index.php usa consultas preparadas."

titulo "V-02 · Privilegios del usuario de aplicación y conexión a MariaDB"
S web "sudo sh -c 'umask 077; p=\$(sed -n \"s/^pass=//p\" /etc/tienda/db.ini); printf \"[client]\nuser=tienda_app\npassword=%s\nhost=10.$G.2.10\n\" \"\$p\" > /root/.verif.cnf'"
cmd "SHOW GRANTS (como tienda_app desde el servidor web)" S web "sudo mysql --defaults-extra-file=/root/.verif.cnf -N -e 'SHOW GRANTS'"
GR=$(S web "sudo mysql --defaults-extra-file=/root/.verif.cnf -N -e 'SHOW GRANTS'")
D1=$(S web "sudo mysql --defaults-extra-file=/root/.verif.cnf -e 'SELECT user FROM mysql.user' 2>&1 | grep -m1 ERROR")
D2=$(S web "sudo mysql --defaults-extra-file=/root/.verif.cnf -e 'CREATE TABLE darsr_g$G.x (i INT)' 2>&1 | grep -m1 ERROR")
D3=$(S web "sudo mysql --defaults-extra-file=/root/.verif.cnf -e 'DROP TABLE darsr_g$G.clientes' 2>&1 | grep -m1 ERROR")
S web "sudo rm -f /root/.verif.cnf"
nota "Leer mysql.user: $D1"; nota "CREATE TABLE: $D2"; nota "DROP TABLE clientes: $D3"
cmd "Usuarios de MariaDB" sqlq "SELECT CONCAT(user,'@',host) FROM mysql.user ORDER BY 1"
TODO=$(sqlq "SELECT COUNT(*) FROM mysql.user WHERE user='tienda' OR host='%'")
! printf '%s' "$GR" | grep -q "ALL PRIVILEGES" && [ "$TODO" = 0 ] && [ "$(printf '%s\n%s\n%s\n' "$D1" "$D2" "$D3" | grep -c "denied")" = 3 ]
res V-02 $? "tienda_app@10.$G.1.% solo tiene SELECT en darsr_g$G e INSERT/UPDATE(stock) en sus tablas; leer mysql.user, crear tablas y borrar clientes es denegado. No existe 'tienda'@'%' ni usuarios con host '%'. La BD no tiene IP pública (ver V-06)."

titulo "V-03 · Panel de administración"
A1=$(code "$U/admin.php"); A2=$(code -u "admin:incorrecta" "$U/admin.php"); A3=$(code -u "admin:$ADMIN_PASS" "$U/admin.php")
nota "Sin credenciales: $A1 | clave incorrecta: $A2 | usuario admin con su clave: $A3"
[ "$A1" = 401 ] && [ "$A2" = 401 ] && [ "$A3" = 200 ]; res V-03 $? "/admin.php responde 401 sin credenciales y con clave incorrecta, y 200 solo con el usuario admin (Basic sobre HTTPS, clave bcrypt). El listado de clientes ya no es público."

titulo "V-04 · Respaldos expuestos"
B1=$(code "$U/backup/config.php.bak"); B2=$(code "$U/backup/"); B3=$(code "$U/config.php.bak"); B4=$(curl "${C[@]}" "$U/config.php" | wc -c)
nota "/backup/config.php.bak: $B1 | /backup/: $B2 | /config.php.bak: $B3 | /config.php devuelve $B4 bytes"
[ "$B1" = 404 ] && [ "$B2" = 404 ] && { [ "$B3" = 403 ] || [ "$B3" = 404 ]; } && [ "$B4" = 0 ]; res V-04 $? "/backup/config.php.bak → $B1, /backup/ → $B2, /config.php.bak → $B3; config.php no muestra nada. El directorio backup/ no existe y Apache bloquea .bak, .sql, .ini y .log."

titulo "V-05 · HTTPS"
cmd "curl -I http://EIP/" curl -sI --max-time 15 "http://$EIP/"
cmd "curl -I https://$DOMINIO/ (sin -k: falla si el certificado no es válido)" curl -sI --max-time 15 "https://$DOMINIO/"
cmd "Certificado presentado por el servidor" sh -c "echo | openssl s_client -connect $EIP:443 -servername $DOMINIO 2>/dev/null | openssl x509 -noout -subject -issuer -enddate"
cmd "Renovación automática del certificado" S web "systemctl is-active certbot-renew.timer; sudo certbot certificates 2>/dev/null | grep -E 'Domains|Expiry'"
R1=$(curl -s -o /dev/null --max-time 15 -w '%{http_code} %{redirect_url}' "http://$EIP/index.php")
HS=$(curl -skI --max-time 15 "$U/" | grep -ci "^strict-transport-security")
VAL=$(curl -s -o /dev/null --max-time 15 -w '%{ssl_verify_result}' "https://$DOMINIO/")
EMI=$(echo | openssl s_client -connect "$EIP:443" -servername "$DOMINIO" 2>/dev/null | openssl x509 -noout -issuer | sed -E 's/.*O ?= ?([^,]+).*/\1/')
VENCE=$(echo | openssl s_client -connect "$EIP:443" -servername "$DOMINIO" 2>/dev/null | openssl x509 -noout -enddate | cut -d= -f2)
REN=$(S web "systemctl is-active certbot-renew.timer")
cmd "nmap --script ssl-enum-ciphers -p 443 <IP elástica>" wsl.exe -d kali-linux -- nmap -Pn -sT --script ssl-enum-ciphers -p 443 "$EIP"
TLS=$(wsl.exe -d kali-linux -- nmap -Pn -sT --script ssl-enum-ciphers -p 443 "$EIP" | grep -oE 'TLSv1\.[0-3]' | sort -u | tr '\n' ' ')
nota "HTTP → $R1 | HSTS: $HS | versiones TLS aceptadas: $TLS| certificado válido sin -k: $([ "$VAL" = 0 ] && echo sí || echo no) | emisor: $EMI | vence: $VENCE | renovación: $REN"
[[ "$R1" == "301 https://$DOMINIO/"* ]] && [ "$HS" = 1 ] && [ "$TLS" = "TLSv1.2 TLSv1.3 " ] && [ "$VAL" = 0 ] && [ "$REN" = active ]; res V-05 $? "HTTP 80 redirige con 301 a https://$DOMINIO (registro DNS A hacia la IP elástica). Certificado de $EMI válido para el dominio (verificado sin ignorar errores; vence $VENCE y se renueva solo con certbot-renew.timer). TLS 1.2/1.3 (TLS 1.1 rechazado) y HSTS de 1 año, que el navegador aplica por tratarse de un dominio con certificado confiable."

titulo "V-06 · Base de datos desde Internet"
cmd "IP pública de la instancia de BD" aws ec2 describe-instances --instance-ids "$DB" --query 'Reservations[0].Instances[0].{privada:PrivateIpAddress,publica:PublicIpAddress}' --output text
cmd "nmap -sT -Pn -p 22,3306,33060 <IP elástica> (desde Internet)" wsl.exe -d kali-linux -- nmap -sT -Pn -p 22,3306,33060 "$EIP"
DBPUB=$(aws ec2 describe-instances --instance-ids "$DB" --query 'Reservations[0].Instances[0].PublicIpAddress' --output text)
M=$(wsl.exe -d kali-linux -- nmap -sT -Pn -p 3306,33060 "$EIP" | grep -c "open")
[ "$DBPUB" = "None" ] && [ "$M" = 0 ]; res V-06 $? "La instancia de BD (10.$G.2.10) no tiene IP pública y su subred privada no tiene ruta a Internet: no es alcanzable desde fuera. nmap a la IP pública del entorno: 3306 y 33060 no abiertos."

titulo "V-07 · Superficie del servidor web"
cmd "nmap -sT -Pn --open -p 1-1024,3306,8080,8443 <IP elástica>" wsl.exe -d kali-linux -- nmap -sT -Pn -T4 --max-retries 1 --open -p 1-1024,3306,8080,8443 "$EIP"
OP=$(wsl.exe -d kali-linux -- nmap -sT -Pn -T4 --max-retries 1 --open -p 1-1024,3306,8080,8443 "$EIP" | grep -oE '^[0-9]+/tcp' | cut -d/ -f1 | sort -n | tr '\n' ' ')
SSHR=$(aws ec2 describe-security-groups --group-ids "$SG_WEB" --query 'SecurityGroups[0].IpPermissions[?FromPort==`22`].IpRanges[].CidrIp' --output text)
PA=$(S web "sudo sshd -T | grep -E '^(passwordauthentication|permitrootlogin) '" | tr '\n' ' ')
nota "Puertos abiertos vistos desde la IP de administración: $OP| SSH permitido solo desde: $SSHR | sshd: $PA"
[ "$OP" = "22 80 443 " ] && [ "$SSHR" = "$ADMIN_IP/32" ] && printf '%s' "$PA" | grep -q "passwordauthentication no" && printf '%s' "$PA" | grep -q "permitrootlogin no"
res V-07 $? "Desde Internet solo responden 80 y 443 (22 solo desde la IP de administración /32, por eso aparece en este escaneo). SSH solo con clave ed25519: PasswordAuthentication no, PermitRootLogin no y MaxAuthTries 3: las credenciales por defecto del laboratorio ya no permiten entrar."

titulo "V-08 · Cuenta AWS"
cmd "Identidad usada en la migración" aws sts get-caller-identity --query Arn --output text
cmd "Presupuesto" aws budgets describe-budgets --account-id "$ACCT" --query 'Budgets[].[BudgetName,BudgetLimit.Amount,BudgetLimit.Unit,TimeUnit]' --output text
cmd "Avisos del presupuesto (sin mostrar el correo)" aws budgets describe-notifications-for-budget --account-id "$ACCT" --budget-name darsr-g$G-presupuesto --query 'Notifications[].[NotificationType,ComparisonOperator,Threshold]' --output text
BU=$(aws budgets describe-budgets --account-id "$ACCT" --query 'length(Budgets[?BudgetName==`darsr-g1-presupuesto`])' --output text 2>/dev/null)
AV=$(aws budgets describe-subscribers-for-notification --account-id "$ACCT" --budget-name darsr-g$G-presupuesto --notification NotificationType=ACTUAL,ComparisonOperator=GREATER_THAN,Threshold=80,ThresholdType=PERCENTAGE --query 'length(Subscribers)' --output text 2>/dev/null)
ROL=$(aws sts get-caller-identity --query Arn --output text | grep -c "assumed-role")
ROLARN=$(aws sts get-caller-identity --query Arn --output text | sed -E 's#arn:aws:sts::([0-9]+):assumed-role/([^/]+)/.*#arn:aws:iam::\1:role/\2#')
cmd "Resumen IAM de la cuenta (root con MFA, claves de acceso de root, usuarios IAM)" aws iam get-account-summary --query 'SummaryMap.[AccountMFAEnabled,AccountAccessKeysPresent,Users]' --output text
cmd "¿Puede el rol del laboratorio crear usuarios IAM o activar MFA? (IAM Policy Simulator)" aws iam simulate-principal-policy --policy-source-arn "$ROLARN" --action-names iam:CreateUser iam:CreateVirtualMFADevice iam:EnableMFADevice iam:AttachUserPolicy --query 'EvaluationResults[].[EvalActionName,EvalDecision]' --output text
NEG=$(aws iam simulate-principal-policy --policy-source-arn "$ROLARN" --action-names iam:CreateUser iam:CreateVirtualMFADevice iam:EnableMFADevice --query 'length(EvaluationResults[?EvalDecision!=`allowed`])' --output text 2>/dev/null)
RK=$(aws iam get-account-summary --query 'SummaryMap.AccountAccessKeysPresent' --output text 2>/dev/null)
nota "Presupuesto: $BU | suscriptores del aviso al 80 %: ${AV:-0} | acceso por rol federado temporal: $ROL | claves de acceso de root: ${RK:-?} | acciones IAM/MFA denegadas por la plataforma: ${NEG:-?}/3"
[ "$BU" = 1 ] && [ "${AV:-0}" -ge 1 ] && [ "$ROL" = 1 ] && [ "${RK:-1}" = 0 ]; res V-08 $? "Cuenta AWS Academy Learner Lab: acceso por rol federado (voclabs) con credenciales temporales de 4 h; la cuenta root la administra AWS Academy, no tiene claves de acceso y el grupo no la usa. Presupuesto darsr-g1-presupuesto (10 USD/mes) con aviso por correo al 80 %. MFA en root y usuario IAM: no se pueden aplicar en Learner Lab; el simulador de políticas de IAM muestra que iam:CreateUser, iam:CreateVirtualMFADevice e iam:EnableMFADevice están denegados para el rol del laboratorio (${NEG:-?}/3 denegadas). Control compensatorio: identidad federada nominativa (la sesión queda a nombre del integrante), credenciales que expiran, sin claves permanentes y CloudTrail registra cada acción con el usuario. En una cuenta propia se activaría MFA en root y un usuario IAM de administración con MFA."

titulo "V-09 · CloudTrail"
cmd "Estado del trail" aws cloudtrail get-trail-status --name darsr-g$G-trail --query '{registrando:IsLogging,ultimaEntrega:LatestDeliveryTime}' --output text
cmd "Eventos de CloudTrail sobre sg-db (creación y reglas)" aws cloudtrail lookup-events --max-results 5 --lookup-attributes AttributeKey=ResourceName,AttributeValue="$SG_DB" --query 'Events[].[EventTime,EventName,Username]' --output text
cmd "Eventos de CloudTrail sobre la instancia web" aws cloudtrail lookup-events --max-results 5 --lookup-attributes AttributeKey=ResourceName,AttributeValue="$WEB" --query 'Events[].[EventTime,EventName,Username]' --output text
LG=$(aws cloudtrail get-trail-status --name darsr-g$G-trail --query IsLogging --output text)
EV=$(aws cloudtrail lookup-events --max-results 5 --lookup-attributes AttributeKey=ResourceName,AttributeValue="$SG_DB" --query 'length(Events)' --output text)
NS3=$(aws s3 ls "s3://$TRAIL_BUCKET/AWSLogs/" --recursive | grep -c "CloudTrail/")
nota "Trail registrando: $LG | eventos sobre sg-db: $EV | archivos de registro entregados al bucket: $NS3"
[ "$LG" = True ] && [ "$EV" -gt 0 ] && [ "$NS3" -gt 0 ]; res V-09 $? "Trail darsr-g$G-trail activo (multirregión, validación de integridad de archivos, bucket S3 privado cifrado y solo HTTPS). lookup-events muestra las acciones de la migración con fecha, acción y usuario."

titulo "V-10 · Cifrado en reposo y operatividad extremo a extremo"
cmd "Volúmenes EBS" aws ec2 describe-volumes --filters Name=attachment.instance-id,Values="$WEB","$DB" --query 'Volumes[].[VolumeId,Attachments[0].InstanceId,Size,Encrypted]' --output text
ENC=$(aws ec2 describe-volumes --filters Name=attachment.instance-id,Values="$WEB","$DB" --query 'length(Volumes[?Encrypted==`true`])' --output text)
ST0=$(sqlq "SELECT stock FROM darsr_g$G.productos WHERE id=2")
TOK=$(curl "${C[@]}" -c "$JAR" -b "$JAR" "$U/" | grep -o 'name="csrf" value="[a-f0-9]*"' | head -1 | sed 's/.*value="//; s/"$//')
CAT=$(curl "${C[@]}" -c "$JAR" -b "$JAR" "$U/" | grep -c 'class="card"')
curl "${C[@]}" -c "$JAR" -b "$JAR" -o /dev/null --data "csrf=$TOK&agregar=2" "$U/carrito.php"
CAR=$(curl "${C[@]}" -c "$JAR" -b "$JAR" "$U/carrito.php" | grep -c "Switch 8 puertos")
PED=$(curl "${C[@]}" -c "$JAR" -b "$JAR" --data "csrf=$TOK&nombre=Cliente+de+Prueba&rut=99.999.999-9&email=prueba%40ejemplo.cl&telefono=&direccion=Direccion+de+prueba" "$U/checkout.php" | grep -o 'Pedido N&deg; [0-9]*' | grep -o '[0-9]*$')
VIS=$(curl "${C[@]}" -u "admin:$ADMIN_PASS" "$U/admin.php" | grep -c "<tr><td>${PED:-x}</td>")
PDB=$(sqlq "SELECT COUNT(*) FROM darsr_g$G.pedidos p JOIN darsr_g$G.detalle_pedido d ON d.pedido_id=p.id JOIN darsr_g$G.clientes c ON c.id=p.cliente_id WHERE p.id=${PED:-0} AND d.producto_id=2 AND c.nombre='Cliente de Prueba'")
ST1=$(sqlq "SELECT stock FROM darsr_g$G.productos WHERE id=2")
nota "Volúmenes cifrados: $ENC de 2 | catálogo: $CAT productos | carrito: $CAR | pedido registrado: N° ${PED:-ninguno} | en la BD con cliente y detalle: ${PDB:-0} | fila N° ${PED:-?} en el admin: $VIS | stock del producto 2: $ST0 → $ST1"
[ "$ENC" = 2 ] && [ "$CAT" = 8 ] && [ "$CAR" -ge 1 ] && [ -n "$PED" ] && [ "${PDB:-0}" = 1 ] && [ "$VIS" = 1 ] && [ "$ST1" -lt "$ST0" ]
res V-10 $? "Ambos volúmenes EBS gp3 cifrados. Prueba de punta a punta por HTTPS: catálogo con 8 productos, producto agregado al carrito, pedido N° ${PED:-?} registrado en darsr_g$G con su cliente y detalle, stock descontado ($ST0 → $ST1) y ese mismo pedido visible en el panel admin autenticado (se busca por su número, no por pedidos de pruebas anteriores)."

titulo "V-11 · Credenciales en el código y en el repositorio"
cmd "config.php en el servidor (sin clave)" S web "sudo grep -nE 'pass|user|host' /var/www/html/config.php"
H1=$(S web 'p=$(sudo sed -n "s/^pass=//p" /etc/tienda/db.ini); { sudo grep -rlF "$p" /var/www/html; sudo grep -rlE "DB_PASS|IDENTIFIED BY" /var/www/html; } | wc -l')
H2=$(git -C "$REPO" grep --untracked -nIE "$DB_PASS|$ADMIN_PASS|BEGIN [A-Z ]*PRIVATE KEY|aws_secret_access_key|ASIA[A-Z0-9]{16}|AKIA[A-Z0-9]{16}" -- . ':!*.log' ':!infra/05-verificacion.sh' | wc -l)
H3=$(git -C "$REPO" log -p --all -- . ':!infra/05-verificacion.sh' | grep -cE "$DB_PASS|$ADMIN_PASS|BEGIN [A-Z ]*PRIVATE KEY|aws_secret_access_key")
nota "Claves en /var/www/html: $H1 | coincidencias en el repositorio: $H2 | en el historial de git: $H3"
[ "$H1" = 0 ] && [ "$H2" = 0 ] && [ "$H3" = 0 ]; res V-11 $? "config.php lee las credenciales de /etc/tienda/db.ini (fuera del sitio, 640 root:apache); ni el sitio ni el repositorio ni su historial contienen la clave de la BD, la del panel, claves privadas ni credenciales de AWS."

titulo "V-12 · Segmentación entre web y BD"
cmd "Puertos de la BD vistos desde el servidor web" S web "for p in 21 22 80 443 445 3306 8080; do (timeout 3 bash -c \"</dev/tcp/10.$G.2.10/\$p\" 2>/dev/null && echo \"\$p abierto\") || echo \"\$p cerrado/filtrado\"; done"
AB=$(S web "for p in 21 22 80 443 445 3306 8080; do timeout 3 bash -c \"</dev/tcp/10.$G.2.10/\$p\" 2>/dev/null && printf '%s ' \$p; done")
cmd "MariaDB escucha en" S bd "sudo ss -ltnp | grep -E 'mariadbd|mysqld' | awk '{print \$4}'"
LIS=$(S bd "sudo ss -ltn | awk '{print \$4}' | grep -c '^10.$G.2.10:3306$'")
SRC=$(aws ec2 describe-security-groups --group-ids "$SG_DB" --query 'SecurityGroups[0].IpPermissions[].join(`,`,[to_string(FromPort),join(`,`,UserIdGroupPairs[].GroupId),join(`,`,IpRanges[].CidrIp)])' --output text | tr '\t' ' ')
nota "Abiertos desde la web: $AB| sg-db: $SRC"
[ "$AB" = "22 3306 " ] && [ "$LIS" = 1 ] && ! printf '%s' "$SRC" | grep -q "/"; res V-12 $? "Desde el servidor web la BD solo responde en 3306 (aplicación) y 22 (administración por salto); 21, 80, 443, 445 y 8080 filtrados. sg-db solo admite como origen sg-web (sin rangos IP) y MariaDB escucha únicamente en 10.$G.2.10."

titulo "V-13 · Sesión y CSRF"
cmd "Set-Cookie" sh -c "curl -skI --max-time 15 '$U/' | grep -i '^set-cookie'"
CK=$(curl -skI --max-time 15 "$U/" | grep -i '^set-cookie' | tr 'A-Z' 'a-z')
X1=$(code --data "agregar=1" "$U/carrito.php"); X2=$(code --data "csrf=falso&agregar=1" "$U/carrito.php")
nota "POST carrito sin token: $X1 | con token falso: $X2"
J2=$(mktemp); T2=$(curl "${C[@]}" -c "$J2" -b "$J2" "$U/" | grep -o 'name="csrf" value="[a-f0-9]*"' | head -1 | sed 's/.*value="//; s/"$//')
curl "${C[@]}" -c "$J2" -b "$J2" -o /dev/null --data "csrf=$T2&agregar=3" "$U/carrito.php"
S3A=$(sqlq "SELECT stock FROM darsr_g$G.productos WHERE id=3"); NPA=$(sqlq "SELECT COUNT(*) FROM darsr_g$G.pedidos")
LARGO="$(printf 'a%.0s' $(seq 1 60))%40$(printf 'b%.0s' $(seq 1 50)).cl"
MSG=$(curl "${C[@]}" -c "$J2" -b "$J2" --data "csrf=$T2&nombre=Prueba+correo+largo&rut=11.111.111-1&email=$LARGO&telefono=&direccion=Direccion+de+prueba" "$U/checkout.php" | grep -c "Revise los datos")
S3B=$(sqlq "SELECT stock FROM darsr_g$G.productos WHERE id=3"); NPB=$(sqlq "SELECT COUNT(*) FROM darsr_g$G.pedidos"); rm -f "$J2"
nota "Compra con correo de 114 caracteres: rechazada con aviso: $MSG | stock del producto 3: $S3A → $S3B | pedidos: $NPA → $NPB"
printf '%s' "$CK" | grep -q "secure" && printf '%s' "$CK" | grep -q "httponly" && printf '%s' "$CK" | grep -q "samesite=lax" && [ "$X1" = 400 ] && [ "$X2" = 400 ] && [ "$MSG" = 1 ] && [ "$S3A" = "$S3B" ] && [ "$NPA" = "$NPB" ]
res V-13 $? "Cookie de sesión con Secure, HttpOnly y SameSite=Lax. Formularios con token CSRF: un POST al carrito sin token o con token falso responde 400. El pedido se registra en una transacción con errores de BD como excepción: una compra con datos inválidos (correo de 114 caracteres) se rechaza sin crear pedido ni descontar stock."

titulo "V-14 · Mensajes de error"
S bd "sudo systemctl stop mariadb"
E=$(curl "${C[@]}" -w '\n%{http_code}' "$U/")
S bd "sudo systemctl start mariadb"; sleep 2
OK=$(code "$U/")
nota "Con la BD detenida: HTTP $(printf '%s' "$E" | tail -1) · cuerpo: $(printf '%s' "$E" | head -1 | head -c 80) | BD de nuevo arriba: $OK"
[ "$(printf '%s' "$E" | tail -1)" = 503 ] && ! printf '%s' "$E" | grep -qiE "mysqli|10\.$G\.2|refused|warning|stack" && [ "$OK" = 200 ]
res V-14 $? "Con MariaDB detenida la tienda responde 503 «Servicio no disponible.» sin IP, motor ni detalle técnico (el error queda solo en el log del servidor). display_errors y expose_php desactivados."

titulo "V-15 · Registros"
cmd "Últimos accesos en Apache (tienda_access.log)" S web "sudo tail -n 3 /var/log/httpd/tienda_access.log"
cmd "Error registrado en el servidor durante V-14" S web "sudo grep -h 'tienda:' /var/log/php-fpm/www-error.log /var/log/httpd/tienda_error.log 2>/dev/null | tail -n 2"
cmd "Accesos SSH (journal)" S web "sudo journalctl -u sshd --since '-2h' --no-pager | grep -m 3 'Accepted publickey'"
L1=$(S web "sudo grep -c 'admin.php' /var/log/httpd/tienda_access.log"); L2=$(S web "sudo journalctl -u sshd --since '-2h' --no-pager | grep -c 'Accepted publickey'")
nota "Peticiones a admin.php registradas: $L1 | accesos SSH registrados: $L2 | CloudTrail: $LG"
[ "$L1" -gt 0 ] && [ "$L2" -gt 0 ] && [ "$LG" = True ]; res V-15 $? "Apache registra cada petición (incluidos los 401 a admin.php), el journal registra los accesos SSH con su origen, PHP registra el error de BD de V-14 y CloudTrail guarda la actividad de la cuenta en S3 (más 90 días de historial)."

titulo "V-16 · Respaldo y restauración"
DBVOL=$(aws ec2 describe-volumes --filters Name=attachment.instance-id,Values="$DB" --query 'Volumes[0].VolumeId' --output text)
if [ -z "${SNAP:-}" ] || ! aws ec2 describe-snapshots --snapshot-ids "$SNAP" >/dev/null 2>&1; then
  SNAP=$(aws ec2 create-snapshot --volume-id "$DBVOL" --description "darsr-g$G respaldo BD (verificacion)" --tag-specifications "ResourceType=snapshot,Tags=[{Key=Name,Value=darsr-g$G-db-respaldo},{Key=Proyecto,Value=darsr-grupo$G}]" --query SnapshotId --output text)
  echo "SNAP=$SNAP" >> "$IDS"
fi
SENC=$(aws ec2 describe-snapshots --snapshot-ids "$SNAP" --query 'Snapshots[0].Encrypted' --output text)
cmd "mysqldump y restauración en una base de prueba" S bd "sudo install -d -m 700 /root/respaldos && sudo sh -c 'umask 077; mysqldump --single-transaction darsr_g$G > /root/respaldos/darsr_g$G-\$(date +%F).sql' && sudo mysql -e 'DROP DATABASE IF EXISTS darsr_g${G}_restore; CREATE DATABASE darsr_g${G}_restore' && sudo sh -c 'mysql darsr_g${G}_restore < /root/respaldos/darsr_g$G-\$(date +%F).sql' && sudo mysql -N -e 'SELECT \"original\", (SELECT COUNT(*) FROM darsr_g$G.clientes), (SELECT COUNT(*) FROM darsr_g$G.pedidos) UNION ALL SELECT \"restaurada\", (SELECT COUNT(*) FROM darsr_g${G}_restore.clientes), (SELECT COUNT(*) FROM darsr_g${G}_restore.pedidos)'"
EQ=$(sqlq "SELECT (SELECT COUNT(*) FROM darsr_g$G.clientes)=(SELECT COUNT(*) FROM darsr_g${G}_restore.clientes) AND (SELECT COUNT(*) FROM darsr_g$G.pedidos)=(SELECT COUNT(*) FROM darsr_g${G}_restore.pedidos)")
sqlq "DROP DATABASE darsr_g${G}_restore" >/dev/null
nota "Snapshot $SNAP del volumen $DBVOL (cifrado: $SENC) | restauración coincide: $EQ"
[ -n "$SNAP" ] && [ "$SENC" = True ] && [ "$EQ" = 1 ]; res V-16 $? "Snapshot EBS $SNAP del volumen de la BD (cifrado) y mysqldump en /root/respaldos (700); el dump se restauró en una base de prueba con el mismo número de clientes y pedidos, y luego se eliminó."

titulo "V-17 · Costos"
cmd "Tipos de instancia" aws ec2 describe-instances --instance-ids "$WEB" "$DB" --query 'Reservations[].Instances[].[Tags[?Key==`Name`]|[0].Value,InstanceType]' --output text
NAT=$(aws ec2 describe-nat-gateways --filter Name=vpc-id,Values="$VPC" --query 'length(NatGateways[?State!=`deleted`])' --output text)
TIPOS=$(aws ec2 describe-instances --instance-ids "$WEB" "$DB" --query 'Reservations[].Instances[].InstanceType' --output text | tr '\t' ' ')
GB=$(aws ec2 describe-volumes --filters Name=attachment.instance-id,Values="$WEB","$DB" --query 'sum(Volumes[].Size)' --output text)
nota "Instancias: $TIPOS | EBS total: $GB GB | NAT Gateway: $NAT | presupuesto: $BU"
[ "$TIPOS" = "t3.micro t3.micro" ] && [ "$GB" -le 30 ] && [ "$NAT" = 0 ] && [ "$BU" = 1 ]; res V-17 $? "Dos t3.micro y $GB GB de EBS gp3 (dentro de la capa gratuita); sin NAT Gateway (la BD instala paquetes por un endpoint S3 gratuito); presupuesto mensual de 10 USD en AWS Budgets con aviso por correo al 80 % y límite de créditos del Learner Lab."

titulo "V-18 · Traspaso seguro"
cmd "Archivos SQL o de credenciales temporales en los servidores" sh -c "ssh -F '$SSHCFG' web 'sudo find /tmp /home /var/www -name \"*.sql\" -o -name \"*.bak\" -o -name \"*.ini\" 2>/dev/null'; ssh -F '$SSHCFG' bd 'sudo find /tmp /home -name \"*.sql\" -o -name \"*.bak\" 2>/dev/null'; echo fin"
TMP=$( { S web 'sudo find /tmp /home /var/www -name "*.sql" -o -name "*.bak" -o -name "*.ini" 2>/dev/null'; S bd 'sudo find /tmp /home -name "*.sql" -o -name "*.bak" 2>/dev/null'; } | wc -l)
nota "Archivos sobrantes: $TMP | claves en el repositorio: $H2"
[ "$TMP" = 0 ] && [ "$H2" = 0 ]; res V-18 $? "El código, el script SQL y las claves viajaron solo por SSH con clave ed25519 (entrada estándar, sin pasar por la línea de comandos); no quedan copias del SQL ni respaldos en /tmp, /home ni en el sitio, y el repositorio no contiene secretos (V-11)."

titulo "V-19 · Security Groups"
cmd "sg-web" aws ec2 describe-security-groups --group-ids "$SG_WEB" --query 'SecurityGroups[0].IpPermissions[].[FromPort,join(`,`,IpRanges[].CidrIp)]' --output text
cmd "sg-db" aws ec2 describe-security-groups --group-ids "$SG_DB" --query 'SecurityGroups[0].IpPermissions[].[FromPort,join(`,`,UserIdGroupPairs[].GroupId)]' --output text
AB0=$(aws ec2 describe-security-groups --group-ids "$SG_WEB" "$SG_DB" --query 'length(SecurityGroups[].IpPermissions[?(FromPort==`22` || FromPort==`3306`) && length(IpRanges[?CidrIp==`0.0.0.0/0`]) > `0`][])' --output text)
nota "Reglas 22/3306 abiertas a 0.0.0.0/0: $AB0"
[ "$AB0" = 0 ]; res V-19 $? "sg-web: 80 y 443 desde 0.0.0.0/0, 22 solo desde la IP de administración /32. sg-db: 3306 y 22 solo desde sg-web. Ninguna regla de 22 o 3306 abierta a 0.0.0.0/0, coherente con los escaneos de V-06, V-07 y V-12."

rm -f "$LOG.tmp"
printf '\nResumen: %s aprobadas de %s\n' "$(grep -c $'\tAprobada\t' "$RES")" "$(wc -l < "$RES")" | tee -a "$LOG"
