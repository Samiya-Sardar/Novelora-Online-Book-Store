# Novelora — Online Bookstore (AWS Budget Edition)

**Live URL:** https://novelora.sardarsamiya.com  
**Region:** `ap-south-1` (Mumbai) · ACM certificate in `us-east-1`

Novelora is a full-stack e-commerce bookstore built with **React**, **Spring Boot (Java 17)**, and **MySQL 8.4**, engineered to run on AWS for **under \$10/month** without sacrificing cloud security fundamentals: zero-egress networking, least-privilege IAM, private S3 + OAC, CloudFront VPC Origin, keyless GitHub Actions OIDC CI/CD, and pull-based deployment.

---

## Architecture

```mermaid
flowchart LR
    U["Visitor Browser"] -->|HTTPS TLS 1.2+| CF["CloudFront\nnovelora.sardarsamiya.com"]
    CF -->|"/* (SPA rewrite fn)"| WEB["S3: novelora-web\n(Private, OAC)"]
    CF -->|"/images/*"| MEDIA["S3: novelora-media\n(Private, OAC)"]
    CF -->|"/api/* (VPC Origin)"| EC2["EC2 t4g.micro (ARM64)\nPrivate Subnet · No Public IP"]

    subgraph VPC["novelora-vpc (10.0.0.0/16) — Zero Egress"]
        EC2 --> API["Spring Boot Container\n(:8080, non-root)"]
        API --> DB["MySQL 8.4 Container\n(private Docker net)"]
        EC2 <-->|"Free S3 Gateway Endpoint"| S3R["S3: releases / config / backups"]
        ADMIN["Admin Terminal"] -->|"EC2 Instance Connect Endpoint"| EC2
    end

    GH["GitHub Actions (OIDC)"] -->|"Push frontend & invalidate"| WEB
    GH -->|"Push ARM64 image .tar.gz"| S3R
```

### Key Architectural Decisions (FinOps)
- **CloudFront VPC Origin instead of ALB** — saves ~\$20–25/month and removes public load balancer IPs.
- **Zero-egress private subnet (`no NAT Gateway`, `no public IPv4`)** — saves ~\$12–33/month; OS updates, secrets, releases, and backups travel privately over a **free S3 Gateway Endpoint** restricted by an endpoint policy.
- **EC2 Instance Connect Endpoint instead of bastion host** — \$0, zero SSH keys, port 22 open only to `novelora-sg-eice`.
- **MySQL 8.4 in Docker alongside Spring Boot on `t4g.micro`** — saves ~\$15–19/month vs. RDS, with 2 GB swap, tuned JVM (`-Xmx320m`), and backups to S3.
- **Keyless GitHub Actions OIDC** — no long-lived AWS access keys stored in GitHub.

---

## Estimated Monthly Cost (Mumbai `ap-south-1`, before tax)

| Service | Configuration | Est. USD / mo |
|---|---|---:|
| EC2 `t4g.micro` | ARM64, Standard CPU credits, 730 hrs | \$4.09 |
| EBS `gp3` | 20 GB encrypted | \$2.00 |
| EBS snapshots | Daily, keep 3 | \$0.40 |
| S3 (6 buckets) | Web, media, releases, backups, config, logs | \$0.15 |
| Route 53 | Hosted zone (`sardarsamiya.com`) | \$0.50 |
| CloudFront, ACM, VPC, S3 Endpoint, EICE, IAM, Access Analyzer | Inside free allowances | \$0.00 |
| Public IPv4 addresses | **None** | \$0.00 |
| **Total (before tax)** | | **~\$7.14** |

---

## Security Controls

| Area | Implementation |
|---|---|
| Account guardrails | Root MFA on, **no root access keys**, 14+ char password policy, S3 Block Public Access account-wide, EBS encryption by default, IMDSv2 required (`hop limit 2`), snapshot & AMI public sharing blocked, IAM Access Analyzer active |
| Network isolation | Private subnet with no `0.0.0.0/0` route, zero public IPv4, S3 Gateway Endpoint policy scoped to AL2023 repos & `novelora-*-649941508479` |
| Firewalling | Security-group-to-security-group rules only (`CloudFront-VPCOrigins-Service-SG` → `8080`, `novelora-sg-eice` → `22`, outbound `443` → S3 prefix list only) |
| Storage | 6 single-purpose S3 buckets, Block Public Access ON, SSE-S3 encryption, TLS-only (`DenyInsecureTransport`), lifecycle expiry rules, `config` bucket restricted to `novelora-ec2-role` & admin |
| Identity | Least-privilege IAM roles (`novelora-ec2-role`, `novelora-github-deploy`), GitHub OIDC scoped strictly to `refs/heads/master` |
| Edge | HTTPS only (`TLSv1.2_2021`), managed `SecurityHeadersPolicy`, CloudFront Function SPA rewrite |

---

## Branching & CI/CD Workflow

- **`developer-samiya`** — active development branch (push changes & test locally on `http://localhost:8080`).
- **`master`** — production branch. Merging/pushing to `master` triggers [deploy.yml](.github/workflows/deploy.yml):
  1. Builds React frontend (`npm run build` with `REACT_APP_API_URL=/api`), syncs to `novelora-web-649941508479`, and invalidates CloudFront (`ENPVMPZAQ2Y0E`).
  2. Builds the `linux/arm64` Spring Boot Docker image and uploads `<commit-sha>.tar.gz` + `pointers/api-latest` to `novelora-releases-649941508479`.
  3. Manual workflow input `upload_mysql=true` pulls and uploads the pinned `mysql:8.4` (`linux/arm64`) image once for the zero-egress server.

---

## Local Development

### Frontend (`novelora/`)
```bash
cd novelora
npm install
npm start
```
Uses `http://localhost:8080` automatically during `npm start` (via `src/config/api.js`) and `/api` during production builds (via `.env.production`).

### Backend (`NoveloraSpring/NoveloraAPI/`)
Configure local MySQL (`Novelora` schema using the `.sql` scripts at the repo root) and run:
```bash
cd NoveloraSpring/NoveloraAPI
./mvnw spring-boot:run
```

---

## Trade-offs & Production Upgrade Roadmap

| Budget Edition | Production Upgrade |
|---|---|
| Single `t4g.micro` in 1 AZ | Auto Scaling Group across 2 AZs (or ECS Fargate) |
| MySQL 8.4 container on EC2 | RDS MySQL Multi-AZ + read replica |
| Zero-egress (S3 only) | NAT Gateway per AZ or VPC interface endpoints |
| `prod.env` in private S3 bucket | Secrets Manager with automatic rotation |
| Basic CloudFront protections | AWS WAF with managed OWASP/SQLi rules |

