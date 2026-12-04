#!/usr/bin/env bash
# Etapa 1 · Red: VPC 10.1.0.0/16, subred pública 10.1.1.0/24, subred privada 10.1.2.0/24,
# Internet Gateway, rutas, endpoint S3 (para que la subred privada pueda instalar paquetes sin NAT)
# y Security Groups de mínimo privilegio.
# Uso: ADMIN_IP=<ip pública del administrador> IDS=<archivo de salida> ./01-red.sh
# Requiere credenciales de AWS en el entorno. No contiene secretos.
set -euo pipefail
export MSYS_NO_PATHCONV=1
: "${ADMIN_IP:?Falta ADMIN_IP}"; : "${IDS:?Falta IDS}"
G=1; R=us-east-1; AZ=us-east-1a; TAG="Key=Proyecto,Value=darsr-grupo$G"
tag() { aws ec2 create-tags --resources "$1" --tags "Key=Name,Value=$2" "$TAG"; }
out() { echo "$1=$2" | tee -a "$IDS"; }
# Protección: si la red del grupo ya existe no se crea otra ni se vacía el archivo de IDs.
EXISTE=$(aws ec2 describe-vpcs --filters "Name=tag:Name,Values=darsr-g$G-vpc" --query 'Vpcs[0].VpcId' --output text)
if [ -n "$EXISTE" ] && [ "$EXISTE" != "None" ]; then
  echo "La red del grupo $G ya existe ($EXISTE): no se crea otra y $IDS no se modifica." >&2; exit 1
fi
: > "$IDS"

VPC=$(aws ec2 create-vpc --cidr-block 10.$G.0.0/16 --query Vpc.VpcId --output text); tag $VPC darsr-g$G-vpc; out VPC $VPC
aws ec2 modify-vpc-attribute --vpc-id $VPC --enable-dns-support
aws ec2 modify-vpc-attribute --vpc-id $VPC --enable-dns-hostnames

PUB=$(aws ec2 create-subnet --vpc-id $VPC --cidr-block 10.$G.1.0/24 --availability-zone $AZ --query Subnet.SubnetId --output text); tag $PUB darsr-g$G-publica; out PUB $PUB
PRV=$(aws ec2 create-subnet --vpc-id $VPC --cidr-block 10.$G.2.0/24 --availability-zone $AZ --query Subnet.SubnetId --output text); tag $PRV darsr-g$G-privada; out PRV $PRV
# La subred pública NO asigna IP pública por defecto: se asigna solo a la instancia web, de forma explícita.

IGW=$(aws ec2 create-internet-gateway --query InternetGateway.InternetGatewayId --output text); tag $IGW darsr-g$G-igw; out IGW $IGW
aws ec2 attach-internet-gateway --internet-gateway-id $IGW --vpc-id $VPC

RTB_PUB=$(aws ec2 create-route-table --vpc-id $VPC --query RouteTable.RouteTableId --output text); tag $RTB_PUB darsr-g$G-rt-publica; out RTB_PUB $RTB_PUB
aws ec2 create-route --route-table-id $RTB_PUB --destination-cidr-block 0.0.0.0/0 --gateway-id $IGW >/dev/null
aws ec2 associate-route-table --route-table-id $RTB_PUB --subnet-id $PUB >/dev/null
RTB_PRV=$(aws ec2 create-route-table --vpc-id $VPC --query RouteTable.RouteTableId --output text); tag $RTB_PRV darsr-g$G-rt-privada; out RTB_PRV $RTB_PRV
aws ec2 associate-route-table --route-table-id $RTB_PRV --subnet-id $PRV >/dev/null
# La tabla privada no tiene ruta 0.0.0.0/0: la BD no sale ni recibe tráfico desde Internet.

VPCE=$(aws ec2 create-vpc-endpoint --vpc-id $VPC --service-name com.amazonaws.$R.s3 --route-table-ids $RTB_PRV --query VpcEndpoint.VpcEndpointId --output text)
tag $VPCE darsr-g$G-s3; out VPCE $VPCE

SG_WEB=$(aws ec2 create-security-group --group-name darsr-g$G-sg-web --description "Web TecnoNorte: 80/443 publico, 22 solo admin" --vpc-id $VPC --query GroupId --output text); tag $SG_WEB darsr-g$G-sg-web; out SG_WEB $SG_WEB
SG_DB=$(aws ec2 create-security-group --group-name darsr-g$G-sg-db --description "BD MariaDB: 3306 y 22 solo desde sg-web" --vpc-id $VPC --query GroupId --output text); tag $SG_DB darsr-g$G-sg-db; out SG_DB $SG_DB

aws ec2 authorize-security-group-ingress --group-id $SG_WEB --ip-permissions \
  "IpProtocol=tcp,FromPort=80,ToPort=80,IpRanges=[{CidrIp=0.0.0.0/0,Description=HTTP (redirige a HTTPS)}]" \
  "IpProtocol=tcp,FromPort=443,ToPort=443,IpRanges=[{CidrIp=0.0.0.0/0,Description=HTTPS}]" \
  "IpProtocol=tcp,FromPort=22,ToPort=22,IpRanges=[{CidrIp=$ADMIN_IP/32,Description=SSH solo IP del administrador}]" >/dev/null
aws ec2 authorize-security-group-ingress --group-id $SG_DB --ip-permissions \
  "IpProtocol=tcp,FromPort=3306,ToPort=3306,UserIdGroupPairs=[{GroupId=$SG_WEB,Description=MariaDB solo desde sg-web}]" \
  "IpProtocol=tcp,FromPort=22,ToPort=22,UserIdGroupPairs=[{GroupId=$SG_WEB,Description=SSH solo desde el servidor web (salto)}]" >/dev/null
echo "Red creada."
