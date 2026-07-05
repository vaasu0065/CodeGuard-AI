# 🛡️ CodeGuard AI — Autonomous AI Code Review & Security SaaS

CodeGuard AI is an enterprise-grade AI-powered code review platform built for modern software engineering teams. It connects directly to GitHub repositories, listens to Pull Request webhooks, autonomously evaluates diffs using **GPT-4o**, catches **OWASP / CWE vulnerabilities**, and suggests inline remediation code snippets.

---

## 🏛️ System Architecture

CodeGuard AI implements a **Hybrid Backend-for-Frontend (BFF) + Background Worker** architecture to overcome serverless function execution timeouts:

1. **Frontend & API Gateway (Vercel / Next.js 15 App Router)**: Handles GitHub OAuth authentication, rate limiting, UI rendering, Stripe billing checkouts, and receiving webhook payloads.
2. **Asynchronous Job Queue (Redis + BullMQ)**: Decouples webhook reception from intensive LLM inference.
3. **Background AI Processing Workers (AWS ECS Fargate / Node.js)**: Consumes jobs from Redis, fetches PR diffs via Octokit, runs GPT-4o structured JSON analysis, and posts inline review comments back to GitHub.

---

## 🚀 Tech Stack

- **Frontend Framework**: Next.js 15 (App Router), TypeScript, Tailwind CSS, ShadCN UI
- **Database & ORM**: PostgreSQL with Prisma Client v6
- **Authentication**: Auth.js (NextAuth) with GitHub OAuth & secure HttpOnly JWT cookies
- **AI Provider**: OpenAI GPT-4o (Structured JSON Schema formatting)
- **Queue & Rate Limiting**: Redis + BullMQ (Workers) & Upstash Redis (Serverless Rate Limiting)
- **Billing**: Stripe Subscriptions ($29 Pro / $99 Team tiers)
- **Deployment**: Vercel (Next.js App) & AWS ECS Fargate (`Dockerfile.worker`)

---

## 🛠️ Getting Started Locally

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/your-org/codeguard-ai.git
cd codeguard-ai
npm install
```

### 2. Configure Environment Variables
Copy the example environment file and configure your API keys:
```bash
cp .env.example .env.local
```

### 3. Run Database Migrations
Make sure PostgreSQL is running locally or via Docker, then apply Prisma migrations:
```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 4. Start Local Development Servers
Start both the Next.js web application and the BullMQ background worker:
```bash
# Terminal 1: Start Next.js App
npm run dev

# Terminal 2: Start Background AI Review Worker
npx ts-node src/workers/index.ts
```

---

## 🔐 Security & Threat Model Compliance

CodeGuard AI adheres strictly to OWASP secure coding standards:
- **Webhook Integrity**: Cryptographic HMAC SHA-256 signature verification (`x-hub-signature-256`) using `crypto.timingSafeEqual` to prevent timing attacks.
- **XSS Protection**: All user-controlled Markdown and code suggestions are sanitized via `DOMPurify` before rendering in the dashboard.
- **Session Security**: Stateless JWT stored in `__Secure-next-auth.session-token` cookies with `HttpOnly`, `SameSite=Lax`, and `Secure` attributes.
- **Rate Limiting**: Sliding-window rate limiters enforced on all public API routes and webhook receivers.

---

## 📦 Deploying AWS Workers
To build and push the background review worker container to AWS ECS / Fargate:
```bash
docker build -f Dockerfile.worker -t codeguard-ai-worker:latest .
docker tag codeguard-ai-worker:latest <aws_account_id>.dkr.ecr.<region>.amazonaws.com/codeguard-worker:latest
docker push <aws_account_id>.dkr.ecr.<region>.amazonaws.com/codeguard-worker:latest
```

---
*Built by Antigravity with Google DeepMind Advanced Agentic Coding standards.*
