#!/usr/bin/env bash
# Etapa 2 · Servidores: EC2 web (subred pública, IP elástica) y EC2 de base de datos (subred privada, sin IP pública).
# Discos EBS gp3 cifrados, IMDSv2 obligatorio, par de claves propio.
# Uso: IDS=<archivo con los IDs de la etapa 1> KEYDIR=<carpeta para la clave privada> ./02-servidores.sh
set -euo pipefail
export MSYS_NO_PATHCONV=1
: "${IDS:?Falta IDS}"; : "${KEYDIR:?Falta KEYDIR}"
. "$IDS"
G=1; TAG="{Key=Proyecto,Value=darsr-grupo$G}"
out() { echo "$1=$2" | tee -a "$IDS"; }
# Protección: si los servidores del grupo ya existen no se crean otros ni se sobrescribe la llave SSH.
EXISTE=$(aws ec2 describe-instances --filters "Name=tag:Name,Values=darsr-g$G-web,darsr-g$G-db" "Name=instance-state-name,Values=pending,running,stopping,stopped" --query 'Reservations[].Instances[].InstanceId' --output text)
if [ -n "$EXISTE" ] || [ -s "$KEYDIR/darsr-g$G-key.pem" ]; then
  echo "Los servidores o la llave del grupo $G ya existen (${EXISTE:-llave en $KEYDIR}): no se crean otros." >&2; exit 1
fi
AMI=$(aws ssm get-parameter --name /aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64 --query Parameter.Value --output text)

aws ec2 create-key-pair --key-name darsr-g$G-key --key-type ed25519 --query KeyMaterial --output text > "$KEYDIR/darsr-g$G-key.pem"
chmod 600 "$KEYDIR/darsr-g$G-key.pem"

lanzar() { # nombre subred sg ip-privada
  aws ec2 run-instances --image-id $AMI --instance-type t3.micro --key-name darsr-g$G-key \
    --subnet-id "$2" --security-group-ids "$3" --private-ip-address "$4" --no-associate-public-ip-address \
    --block-device-mappings 'DeviceName=/dev/xvda,Ebs={VolumeSize=10,VolumeType=gp3,Encrypted=true,DeleteOnTermination=true}' \
    --metadata-options 'HttpTokens=required,HttpEndpoint=enabled,HttpPutResponseHopLimit=1' \
    --tag-specifications "ResourceType=instance,Tags=[{Key=Name,Value=$1},$TAG]" "ResourceType=volume,Tags=[{Key=Name,Value=$1-ebs},$TAG]" \
    --query 'Instances[0].InstanceId' --output text
}
WEB=$(lanzar darsr-g$G-web $PUB $SG_WEB 10.$G.1.10); out WEB $WEB
DB=$(lanzar darsr-g$G-db $PRV $SG_DB 10.$G.2.10);   out DB $DB

EIPALLOC=$(aws ec2 allocate-address --domain vpc --tag-specifications "ResourceType=elastic-ip,Tags=[{Key=Name,Value=darsr-g$G-eip},$TAG]" --query AllocationId --output text); out EIPALLOC $EIPALLOC
aws ec2 wait instance-running --instance-ids $WEB $DB
aws ec2 associate-address --instance-id $WEB --allocation-id $EIPALLOC >/dev/null
out EIP $(aws ec2 describe-addresses --allocation-ids $EIPALLOC --query 'Addresses[0].PublicIp' --output text)
echo "Servidores creados."
