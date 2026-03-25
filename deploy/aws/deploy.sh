#!/usr/bin/env bash
set -euo pipefail

: "${AWS_REGION:?missing AWS_REGION}"
: "${AWS_ACCOUNT_ID:?missing AWS_ACCOUNT_ID}"
: "${BACKEND_CLUSTER:?missing BACKEND_CLUSTER}"
: "${BACKEND_SERVICE:?missing BACKEND_SERVICE}"
: "${FRONTEND_CLUSTER:?missing FRONTEND_CLUSTER}"
: "${FRONTEND_SERVICE:?missing FRONTEND_SERVICE}"
: "${BACKEND_TASKDEF_FILE:?missing BACKEND_TASKDEF_FILE}"
: "${FRONTEND_TASKDEF_FILE:?missing FRONTEND_TASKDEF_FILE}"

backend_task_arn=$(aws ecs register-task-definition --cli-input-json "file://${BACKEND_TASKDEF_FILE}" --query 'taskDefinition.taskDefinitionArn' --output text)
frontend_task_arn=$(aws ecs register-task-definition --cli-input-json "file://${FRONTEND_TASKDEF_FILE}" --query 'taskDefinition.taskDefinitionArn' --output text)

aws ecs update-service --cluster "$BACKEND_CLUSTER" --service "$BACKEND_SERVICE" --task-definition "$backend_task_arn" --force-new-deployment >/dev/null
aws ecs update-service --cluster "$FRONTEND_CLUSTER" --service "$FRONTEND_SERVICE" --task-definition "$frontend_task_arn" --force-new-deployment >/dev/null

echo "Deployment triggered"
