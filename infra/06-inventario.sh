#!/usr/bin/env bash
# Inventario de la arquitectura AWS para el diagrama del sistema DARSR (módulo Migración → «Cargar inventario de AWS»).
# Solo lectura (describe-*): VPC, subredes, tablas de rutas, Internet Gateway, NAT, endpoints, instancias, Security Groups,
# volúmenes, IP elásticas, balanceadores, CloudTrail y presupuestos. No modifica nada en la cuenta.
# El archivo no lleva claves, ni el n.º de cuenta, ni las IP /32 de las reglas (quedan como IP-ADMIN/32).
# Uso: OUT=<archivo.json> ./06-inventario.sh                       (VPC del grupo, por la etiqueta Name=darsr-gN-vpc)
#      OUT=<archivo.json> VPCS="vpc-… vpc-…" ./06-inventario.sh    (otras VPC; VPCS=todas para la cuenta completa)
# Requiere credenciales de AWS en el entorno.
set -euo pipefail
export MSYS_NO_PATHCONV=1 AWS_PAGER=
: "${OUT:?Falta OUT}"
G=1; R="${AWS_DEFAULT_REGION:-us-east-1}"; export AWS_DEFAULT_REGION="$R"
ACCT=$(aws sts get-caller-identity --query Account --output text) || { echo "Sin credenciales válidas de AWS en el entorno." >&2; exit 1; }

VPCS="${VPCS:-}"
if [ -z "$VPCS" ]; then
  VPCS=$(aws ec2 describe-vpcs --filters "Name=tag:Name,Values=darsr-g$G-vpc" --query 'Vpcs[].VpcId' --output text)
  [ -n "$VPCS" ] && [ "$VPCS" != "None" ] || { echo "No existe la VPC darsr-g$G-vpc en $R: indica VPCS=\"vpc-…\" o VPCS=todas." >&2; exit 1; }
fi
# Filtros por VPC (vacíos si se pide la cuenta completa)
FV=(); FA=(); FVOL=(--filters "Name=status,Values=in-use"); FEIP=(); EN_VPC=""
FI=(--filters "Name=instance-state-name,Values=pending,running,stopping,stopped")
if [ "$VPCS" != "todas" ]; then
  L=$(echo $VPCS | tr ' ' ',')
  FV=(--filters "Name=vpc-id,Values=$L"); FI+=("Name=vpc-id,Values=$L"); FA=(--filters "Name=attachment.vpc-id,Values=$L")
  EN_VPC="contains(\`[\"$(echo $VPCS | sed 's/ /\",\"/g')\"]\`, VpcId)"
  # volúmenes e IP elásticas: solo los de las instancias de esas VPC
  II=$(aws ec2 describe-instances "${FI[@]}" --query 'Reservations[].Instances[].InstanceId' --output text | tr -s '[:space:]' ',' | sed 's/,$//')
  [ -n "$II" ] && [ "$II" != "None" ] || II="i-ninguna"
  FVOL=(--filters "Name=attachment.instance-id,Values=$II"); FEIP=(--filters "Name=instance-id,Values=$II")
fi
NOMBRE='Tags[?Key==`Name`]|[0].Value'
# Ejecuta una consulta y devuelve su JSON; si el laboratorio no permite el servicio, deja la lista vacía y avisa.
q() { local salida; if salida=$("$@" --output json 2>/dev/null) && [ -n "$salida" ] && [ "$salida" != "null" ]; then printf '%s' "$salida"; else echo "Aviso: sin datos de «$1 $2 $3»." >&2; printf '[]'; fi; }
# Quita lo que no debe publicarse: n.º de cuenta e IP /32 de las reglas (la IP de administración).
limpiar() { sed -E -e "s/$ACCT/<cuenta>/g" -e 's#"[0-9]{1,3}(\.[0-9]{1,3}){3}/32"#"IP-ADMIN/32"#g'; }

TMP=$(mktemp); trap 'rm -f "$TMP"' EXIT
{
  printf '{\n"app": "DARSR-AWS", "version": 1, "grupo": "%s", "region": "%s", "fecha": "%s",\n' "$G" "$R" "$(date +%F)"
  printf '"vpc": %s,\n' "$(q aws ec2 describe-vpcs ${FV[@]+"${FV[@]}"} --query "Vpcs[].{id:VpcId,cidr:CidrBlock,nombre:$NOMBRE,predeterminada:IsDefault}")"
  printf '"subredes": %s,\n' "$(q aws ec2 describe-subnets ${FV[@]+"${FV[@]}"} --query "Subnets[].{id:SubnetId,vpc:VpcId,cidr:CidrBlock,az:AvailabilityZone,nombre:$NOMBRE}")"
  printf '"rutas": %s,\n' "$(q aws ec2 describe-route-tables ${FV[@]+"${FV[@]}"} --query 'RouteTables[].{id:RouteTableId,vpc:VpcId,principal:length(Associations[?Main])>`0`,subredes:Associations[].SubnetId,destinos:Routes[].{destino:DestinationCidrBlock||DestinationPrefixListId||DestinationIpv6CidrBlock,via:GatewayId||NatGatewayId||InstanceId||TransitGatewayId||VpcPeeringConnectionId||NetworkInterfaceId}}')"
  printf '"igw": %s,\n' "$(q aws ec2 describe-internet-gateways ${FA[@]+"${FA[@]}"} --query "InternetGateways[].{id:InternetGatewayId,vpc:Attachments[0].VpcId,nombre:$NOMBRE}")"
  printf '"nat": %s,\n' "$(q aws ec2 describe-nat-gateways --query "NatGateways[?(State==\`available\`||State==\`pending\`)${EN_VPC:+&&$EN_VPC}].{id:NatGatewayId,vpc:VpcId,subred:SubnetId}")"
  printf '"endpoints": %s,\n' "$(q aws ec2 describe-vpc-endpoints ${FV[@]+"${FV[@]}"} --query 'VpcEndpoints[].{id:VpcEndpointId,vpc:VpcId,servicio:ServiceName,tipo:VpcEndpointType,rutas:RouteTableIds,subredes:SubnetIds}')"
  printf '"instancias": %s,\n' "$(q aws ec2 describe-instances "${FI[@]}" --query "Reservations[].Instances[].{id:InstanceId,nombre:$NOMBRE,tipo:InstanceType,estado:State.Name,subred:SubnetId,vpc:VpcId,ipPrivada:PrivateIpAddress,ipPublica:PublicIpAddress,sg:SecurityGroups[].GroupId,imds:MetadataOptions.HttpTokens,volumenes:BlockDeviceMappings[].Ebs.VolumeId}")"
  printf '"sg": %s,\n' "$(q aws ec2 describe-security-groups ${FV[@]+"${FV[@]}"} --query 'SecurityGroups[].{id:GroupId,nombre:GroupName,vpc:VpcId,entradas:IpPermissions[].{proto:IpProtocol,desde:FromPort,hasta:ToPort,cidrs:IpRanges[].CidrIp,grupos:UserIdGroupPairs[].GroupId}}')"
  printf '"volumenes": %s,\n' "$(q aws ec2 describe-volumes "${FVOL[@]}" --query 'Volumes[].{id:VolumeId,gb:Size,tipo:VolumeType,cifrado:Encrypted,instancia:Attachments[0].InstanceId}')"
  printf '"eip": %s,\n' "$(q aws ec2 describe-addresses ${FEIP[@]+"${FEIP[@]}"} --query 'Addresses[?InstanceId!=`null`].{ip:PublicIp,instancia:InstanceId}')"
  printf '"balanceadores": %s,\n' "$(q aws elbv2 describe-load-balancers --query "LoadBalancers[${EN_VPC:+?$EN_VPC}].{nombre:LoadBalancerName,tipo:Type,esquema:Scheme,vpc:VpcId,subredes:AvailabilityZones[].SubnetId,sg:SecurityGroups}")"
  printf '"trails": %s,\n' "$(q aws cloudtrail describe-trails --query 'trailList[].{nombre:Name,bucket:S3BucketName,multirregion:IsMultiRegionTrail,validacion:LogFileValidationEnabled}')"
  printf '"presupuestos": %s\n}\n' "$(q aws budgets describe-budgets --account-id "$ACCT" --query 'Budgets[].{nombre:BudgetName,limite:BudgetLimit.Amount,unidad:BudgetLimit.Unit,periodo:TimeUnit}')"
} | limpiar > "$TMP"
mv "$TMP" "$OUT"; trap - EXIT
echo "Inventario de $R guardado en $OUT (VPC: $VPCS). Cárgalo en Migración → «Cargar inventario de AWS (JSON)»."
