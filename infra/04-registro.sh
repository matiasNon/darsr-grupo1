#!/usr/bin/env bash
# Etapa 7 · Registro y monitoreo: CloudTrail multirregión con validación de integridad, registros en un
# bucket S3 privado y cifrado; alerta de presupuesto en AWS Budgets si la cuenta lo permite.
# Uso: IDS=<ids.env> [BUDGET_EMAIL=<correo para la alerta>] ./04-registro.sh
set -euo pipefail
export MSYS_NO_PATHCONV=1
: "${IDS:?Falta IDS}"
G=1; R=us-east-1; TRAIL=darsr-g$G-trail
out() { echo "$1=$2" | tee -a "$IDS"; }
ACCT=$(aws sts get-caller-identity --query Account --output text)
B=darsr-g$G-cloudtrail-$ACCT

echo "== Bucket S3 privado para los registros: $B"
aws s3api head-bucket --bucket "$B" 2>/dev/null || aws s3api create-bucket --bucket "$B" --region $R >/dev/null
aws s3api put-public-access-block --bucket "$B" --public-access-block-configuration \
  BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true
aws s3api put-bucket-encryption --bucket "$B" --server-side-encryption-configuration \
  '{"Rules":[{"ApplyServerSideEncryptionByDefault":{"SSEAlgorithm":"AES256"}}]}'
aws s3api put-bucket-tagging --bucket "$B" --tagging "TagSet=[{Key=Proyecto,Value=darsr-grupo$G}]"
SRC="arn:aws:cloudtrail:$R:$ACCT:trail/$TRAIL"
aws s3api put-bucket-policy --bucket "$B" --policy "{
  \"Version\":\"2012-10-17\",
  \"Statement\":[
    {\"Sid\":\"AclCheck\",\"Effect\":\"Allow\",\"Principal\":{\"Service\":\"cloudtrail.amazonaws.com\"},\"Action\":\"s3:GetBucketAcl\",
     \"Resource\":\"arn:aws:s3:::$B\",\"Condition\":{\"StringEquals\":{\"aws:SourceArn\":\"$SRC\"}}},
    {\"Sid\":\"Write\",\"Effect\":\"Allow\",\"Principal\":{\"Service\":\"cloudtrail.amazonaws.com\"},\"Action\":\"s3:PutObject\",
     \"Resource\":\"arn:aws:s3:::$B/AWSLogs/$ACCT/*\",
     \"Condition\":{\"StringEquals\":{\"s3:x-amz-acl\":\"bucket-owner-full-control\",\"aws:SourceArn\":\"$SRC\"}}},
    {\"Sid\":\"SoloHTTPS\",\"Effect\":\"Deny\",\"Principal\":\"*\",\"Action\":\"s3:*\",
     \"Resource\":[\"arn:aws:s3:::$B\",\"arn:aws:s3:::$B/*\"],\"Condition\":{\"Bool\":{\"aws:SecureTransport\":\"false\"}}}
  ]}"
out TRAIL_BUCKET "$B"

echo "== CloudTrail: $TRAIL"
aws cloudtrail get-trail --name $TRAIL >/dev/null 2>&1 || aws cloudtrail create-trail --name $TRAIL --s3-bucket-name "$B" \
  --is-multi-region-trail --enable-log-file-validation --tags-list Key=Proyecto,Value=darsr-grupo$G >/dev/null
aws cloudtrail start-logging --name $TRAIL
out TRAIL "$TRAIL"
aws cloudtrail get-trail-status --name $TRAIL --query '{registrando:IsLogging}' --output text

echo "== AWS Budgets (10 USD mensuales, aviso por correo al 80 %)"
if ! aws budgets describe-budget --account-id "$ACCT" --budget-name darsr-g$G-presupuesto >/dev/null 2>&1; then
  if ERR=$(aws budgets create-budget --account-id "$ACCT" --budget \
      '{"BudgetName":"darsr-g1-presupuesto","BudgetLimit":{"Amount":"10","Unit":"USD"},"TimeUnit":"MONTHLY","BudgetType":"COST"}' 2>&1 >/dev/null); then
    echo "Presupuesto creado."
  else
    echo "AWS Budgets no disponible con este rol: ${ERR:0:200}"; exit 0
  fi
fi
if [ -n "${BUDGET_EMAIL:-}" ]; then
  aws budgets create-notification --account-id "$ACCT" --budget-name darsr-g$G-presupuesto \
    --notification NotificationType=ACTUAL,ComparisonOperator=GREATER_THAN,Threshold=80,ThresholdType=PERCENTAGE \
    --subscribers SubscriptionType=EMAIL,Address="$BUDGET_EMAIL" 2>/dev/null && echo "Aviso por correo configurado." || echo "El aviso ya existía."
else
  echo "Sin BUDGET_EMAIL: el presupuesto queda sin aviso por correo."
fi
