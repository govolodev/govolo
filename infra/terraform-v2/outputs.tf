output "alb_dns_name" {
  value = aws_lb.main.dns_name
}

output "frontend_url" {
  value = "https://${var.frontend_subdomain}.${var.domain_name}"
}

output "api_url" {
  value = "https://${var.api_subdomain}.${var.domain_name}"
}

output "ecs_cluster_name" {
  value = aws_ecs_cluster.main.name
}

output "backend_service_name" {
  value = aws_ecs_service.backend.name
}

output "frontend_service_name" {
  value = aws_ecs_service.frontend.name
}

output "ecr_backend_repo" {
  value = aws_ecr_repository.backend.repository_url
}

output "ecr_frontend_repo" {
  value = aws_ecr_repository.frontend.repository_url
}

output "ecs_execution_role_arn" {
  value = aws_iam_role.ecs_execution.arn
}

output "ecs_task_role_arn" {
  value = aws_iam_role.ecs_task.arn
}

output "secret_arns" {
  value = {
    django_secret = aws_secretsmanager_secret.django_secret.arn
    db_password   = aws_secretsmanager_secret.db_password.arn
    smtp_username = aws_secretsmanager_secret.smtp_username.arn
    smtp_password = aws_secretsmanager_secret.smtp_password.arn
  }
}
