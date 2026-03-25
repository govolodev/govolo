# GoVolo Tours - Travel Agency Platform

Full-stack travel agency website starter for **GoVolo Tours**.

## Stack
- Frontend: Next.js (App Router)
- Backend: Django + Django REST Framework + GraphQL
- Database: PostgreSQL
- Cache: Redis

## Included Features
- Premium homepage with featured packages and enquiry CTA
- About page and contact page
- Dynamic package listing and package detail page
- Itinerary/inclusions/exclusions structure
- Destination pages
- Testimonials and gallery page
- Enquiry form storing submissions in backend
- Django admin for dynamic content management
- REST APIs + GraphQL endpoint
- SEO-friendly route structure
- Responsive UI starter and optimized image loading behavior
- JWT authentication endpoints for protected admin API writes
- Email notifications to admin on new enquiry submissions
- Dynamic SEO metadata fields on destination/package entities
- Premium UI polish with motion and interactive micro-animations

## Project Structure
- `frontend/` - Next.js website
- `backend/` - Django API and admin panel
- `docker-compose.yml` - Local infra and app orchestration

## Local Setup (without Docker)
### Backend
1. `cd backend`
2. `python -m venv venv && source venv/bin/activate`
3. `pip install -r requirements.txt`
4. Ensure PostgreSQL and Redis are running.
5. `python manage.py migrate`
6. `python manage.py loaddata apps/core/fixtures/sample_data.json`
7. `python manage.py createsuperuser`
8. `python manage.py runserver`

### API Authentication and Roles
- Obtain JWT access token: `POST /api/auth/token/` with username/password
- Refresh token: `POST /api/auth/token/refresh/`
- Public users: can read packages/destinations/testimonials and submit enquiries
- Staff/admin users: can create/update/delete packages, destinations, testimonials, CMS sections, and view all enquiries
- Frontend admin login route: `/admin/login`
- Frontend admin dashboard route: `/admin`

### Enquiry Email Notifications
- Configure SMTP-related environment variables in `.env`
- By default, email backend is console for local development
- Set `ADMIN_NOTIFICATION_EMAIL` to receive enquiry alerts

### Frontend
1. `cd frontend`
2. `npm install`
3. Set `NEXT_PUBLIC_API_BASE=http://localhost:8000/api`
4. `npm run dev`

## Docker Setup
1. `cp .env.example .env`
2. `docker compose up --build`
3. Open:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000/api/
   - Django Admin: http://localhost:8000/admin/
   - GraphQL: http://localhost:8000/graphql/

## AWS Deploy Assets (ECS Fargate)
- Production Dockerfiles:
  - `backend/Dockerfile.prod`
  - `frontend/Dockerfile.prod`
- Backend production entrypoint:
  - `backend/entrypoint.prod.sh`
- ECS task definition templates:
  - `deploy/aws/backend-taskdef.template.json`
  - `deploy/aws/frontend-taskdef.template.json`
- ECS deploy script:
  - `deploy/aws/deploy.sh`
- GitHub Actions pipeline:
  - `.github/workflows/deploy-aws-ecs.yml`

### Required GitHub Secrets
- `AWS_REGION`
- `AWS_ACCOUNT_ID`
- `AWS_GITHUB_ROLE_ARN`
- `ECS_EXECUTION_ROLE_ARN`
- `ECS_TASK_ROLE_ARN`
- `BACKEND_CLUSTER`, `BACKEND_SERVICE`
- `FRONTEND_CLUSTER`, `FRONTEND_SERVICE`
- `POSTGRES_HOST`, `POSTGRES_DB`, `POSTGRES_USER`
- `REDIS_URL`
- `ADMIN_NOTIFICATION_EMAIL`
- `DJANGO_SECRET_ARN`
- `POSTGRES_PASSWORD_ARN`
- `SES_SMTP_USER_ARN`
- `SES_SMTP_PASSWORD_ARN`

### Deploy Flow
1. Push to `main` (or run workflow manually).
2. Workflow builds and pushes frontend/backend images to ECR.
3. Workflow renders ECS task definitions from templates.
4. Workflow updates ECS services with new task revisions.

## Terraform Starter
- Path: `infra/terraform`
- Includes: VPC, subnets, NAT, ALB, ECS Fargate, ECR, RDS Postgres, ElastiCache Redis, IAM roles, CloudWatch logs.

### Quickstart
1. `cd infra/terraform`
2. `cp terraform.tfvars.example terraform.tfvars`
3. Update `db_password` in `terraform.tfvars`
4. `terraform init`
5. `terraform plan`
6. `terraform apply`

### Notes
- This is a starter baseline intended for first deployment.
- For production hardening, move DB password and app secrets to AWS Secrets Manager and wire ECS secrets.
- Add HTTPS listener + ACM certificate + Route53 records after initial bring-up.

## Terraform v2 (Production-Hardened)
- Path: `infra/terraform-v2`
- Adds: Secrets Manager integration, HTTPS + ACM + Route53 records, stricter SG split (frontend/backend), ECS autoscaling, RDS deletion protection + backups + encryption.

### Quickstart (v2)
1. `cd infra/terraform-v2`
2. `cp terraform.tfvars.example terraform.tfvars`
3. Set `domain_name` to your hosted Route53 domain
4. `terraform init`
5. `terraform plan`
6. `terraform apply`

### Post-Apply Required Action
- Update these created secrets with real values in AWS Secrets Manager:
  - `${project_name}/smtp/username`
  - `${project_name}/smtp/password`
- Then redeploy ECS services so tasks pick up SMTP credentials.

### GitHub Actions (v2)
- Workflow file: `.github/workflows/deploy-aws-ecs-v2.yml`
- Required secrets:
  - `AWS_REGION`
  - `AWS_GITHUB_ROLE_ARN`
  - Optional: `PROJECT_NAME` (defaults to `govolo`)
  - Optional: `DB_NAME` (defaults to `govolo`)
  - Optional: `DB_USER` (defaults to `govolo`)
  - Optional: `ADMIN_NOTIFICATION_EMAIL` (defaults to `hello@govolotours.com`)
- Workflow auto-discovers from AWS:
  - ECS roles
  - RDS endpoint
  - Redis endpoint
  - Secrets Manager ARNs
  - Cluster/service/repo names based on `PROJECT_NAME`
- Workflow includes a pre-deploy validation step for IAM, ECR, ECS, RDS, ElastiCache, and required Secrets Manager keys before image build/push.

## Branding
- Custom logo created at `frontend/public/govolo-logo.svg` and integrated into site header.

## Optional Next Enhancements
- Payment gateway and booking workflows
- Customer auth/login and dashboards
- Dynamic pricing rules
- Spam protection (reCAPTCHA), analytics events, and email notifications
