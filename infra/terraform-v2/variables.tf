variable "project_name" {
  type    = string
  default = "govolo"
}

variable "aws_region" {
  type    = string
  default = "ap-south-1"
}

variable "vpc_cidr" {
  type    = string
  default = "10.20.0.0/16"
}

variable "public_subnet_cidrs" {
  type    = list(string)
  default = ["10.20.1.0/24", "10.20.2.0/24"]
}

variable "private_subnet_cidrs" {
  type    = list(string)
  default = ["10.20.11.0/24", "10.20.12.0/24"]
}

variable "domain_name" {
  type        = string
  description = "Root domain in Route53, e.g. govolotours.com"
}

variable "frontend_subdomain" {
  type    = string
  default = "www"
}

variable "api_subdomain" {
  type    = string
  default = "api"
}

variable "db_name" {
  type    = string
  default = "govolo"
}

variable "db_username" {
  type    = string
  default = "govolo"
}

variable "db_instance_class" {
  type    = string
  default = "db.t4g.micro"
}

variable "db_allocated_storage" {
  type    = number
  default = 20
}

variable "db_multi_az" {
  type    = bool
  default = false
}

variable "frontend_desired_count" {
  type    = number
  default = 2
}

variable "backend_desired_count" {
  type    = number
  default = 2
}

variable "backend_cpu" {
  type    = number
  default = 512
}

variable "backend_memory" {
  type    = number
  default = 1024
}

variable "frontend_cpu" {
  type    = number
  default = 512
}

variable "frontend_memory" {
  type    = number
  default = 1024
}

variable "certificate_arn" {
  type        = string
  default     = ""
  description = "Optional existing ACM certificate ARN. Leave empty to create one with DNS validation."
}

variable "admin_notification_email" {
  type    = string
  default = "hello@govolotours.com"
}
