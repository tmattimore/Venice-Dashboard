# Repeatable Website & SaaS Product Stack

**Purpose:** A default stack for launching many websites, dashboards, and SaaS products without creating a different infrastructure puzzle for every project.

## Recommendation in one sentence

Use **GitHub + TypeScript + Next.js + Vercel + managed Postgres** as the default product platform, then add services only when a product has a demonstrated need for them.

The Venice dashboard should be the first reusable template, not a one-off repository.

## 1. Accounts to establish

### Establish now

1. **GitHub**
   - One organization for all products
   - One repository per product
   - Private repositories by default
   - Required two-factor authentication
   - Reusable issue, pull-request, CI, and security templates

2. **Vercel**
   - Connect the GitHub organization
   - One Vercel project per deployed application
   - Automatic preview deployment for every pull request
   - Separate Preview and Production environment variables

3. **Domain registrar and DNS**
   - Prefer Cloudflare Registrar/DNS where the desired TLD is supported
   - Keep domain ownership and DNS independent from the web host
   - Use one registrar account with strong two-factor authentication and recovery controls

4. **Managed Postgres**
   - Use Neon as the default database provider
   - Use a separate database/project per product, not shared application tables
   - Keep production isolated from preview/development data

5. **Password and secret manager**
   - Use 1Password or an equivalent shared vault
   - Never store API keys in source code, repository files, or informal notes

### Add when the first product needs them

- **Stripe:** subscriptions and one-time payments
- **Resend or Postmark:** transactional email
- **Clerk, Better Auth, or Supabase Auth:** user authentication
- **Sentry:** application errors and performance monitoring
- **Plausible or PostHog:** product analytics
- **Upstash Redis:** rate limiting, queues, and short-lived caching
- **Trigger.dev, Inngest, or a dedicated worker:** durable background jobs
- **Cloudflare R2:** user uploads or large generated assets

Do not create accounts for all of these before a product requires them.

## 2. Standard application stack

| Concern | Default |
|---|---|
| Language | TypeScript |
| Web framework | Next.js App Router |
| Styling | Tailwind CSS |
| UI primitives | shadcn/ui or a small Radix-based component library |
| Validation | Zod |
| Database | Postgres |
| ORM | Drizzle |
| Chain access | viem |
| Unit tests | Vitest |
| Browser tests | Playwright |
| Package manager | pnpm |
| Hosting | Vercel |
| CI | GitHub Actions |
| Error monitoring | Sentry |
| Product analytics | PostHog or Plausible |

This stack is widely supported, works for marketing sites and authenticated SaaS, and does not require running servers for simple products.

## 3. Repository strategy

Start with **one repository per product**.

This provides:

- independent deployments and rollbacks
- clear ownership and billing
- simpler environment variables
- lower risk that one product breaks another
- the ability to sell, archive, or open-source a product independently

Do not begin with one giant monorepo for unrelated businesses. A monorepo becomes valuable only when multiple active products genuinely share packages and are maintained together.

Create a reusable **starter repository** containing:

- Next.js and TypeScript configuration
- design tokens and accessible UI primitives
- metadata, sitemap, robots, and Open Graph defaults
- analytics and error-monitoring adapters
- environment-variable validation
- CI checks
- Vitest and Playwright setup
- legal-page placeholders
- security headers
- dependency update automation
- a deployment checklist

New products should be created from this template and then diverge independently.

## 4. Environment model

Every product has three environments:

1. **Local**
   - Developer machine
   - Local or disposable development database
2. **Preview**
   - Created automatically for each pull request
   - Uses test services and a non-production database branch
3. **Production**
   - Custom domain
   - Production database and payment credentials
   - Protected environment variables

Never let a preview deployment write to the production database or use live Stripe credentials.

Use a validated environment schema so the application fails at deployment when a required variable is missing.

## 5. Domain strategy

- Buy the primary domain only after checking trademark and naming risk.
- Keep domains in the central registrar account, not in a developer's or contractor's account.
- Use Cloudflare for DNS even when Vercel hosts the website.
- Point the apex domain and `www` to Vercel.
- Redirect one canonical hostname to the other.
- Configure email authentication records before sending product email: SPF, DKIM, and DMARC.
- Turn on registrar lock and automatic renewal.

For the Venice project, a descriptive independent name is safer than a name that could imply it is Venice's official site. If using `venicevvv.com`, the header and metadata should say “Independent Venice VVV analytics.”

## 6. Authentication and payments

Do not add login to a product unless users need persistent private data, collaboration, billing, or saved preferences.

When authentication is needed:

- default to managed authentication rather than implementing passwords
- keep the application's own user and organization records in Postgres
- support account deletion and data export from the beginning
- add social login only when it benefits the target users

When payments are needed:

- use Stripe Checkout and Customer Portal first
- store Stripe IDs and entitlement state, not card data
- verify webhook signatures
- process webhooks idempotently
- distinguish subscriptions, invoices, cash collection, and recognized usage in the data model

## 7. Background work

Use this progression:

1. **Synchronous server action/function** for short user-triggered work.
2. **Scheduled serverless job** for simple daily tasks.
3. **Durable workflow/queue** for retries, fan-out, long tasks, or anything tied to money.
4. **Dedicated worker service** for sustained ingestion, blockchain indexing, media processing, or jobs exceeding serverless runtime limits.

Vercel Hobby cron currently supports only daily schedules. Hourly or per-minute Vercel cron requires Pro. Vercel cron also does not retry failed invocations automatically, so important jobs require idempotency and monitoring.

For the Venice dashboard:

- use a one-time local or dedicated worker for historical backfill
- use an hourly scheduled worker for incremental Base ingestion
- run a separate daily reconciliation
- keep the public website on Vercel

The web host and data worker do not need to be the same service.

## 8. Database guidelines

- Use Postgres unless a product has a clear reason not to.
- Give every table a stable primary key and timestamps.
- Use migrations committed to Git.
- Back up production and test restoration before the product matters.
- Use connection pooling for serverless deployments.
- Make jobs idempotent with unique constraints and processing cursors.
- Store raw source records separately from derived aggregates when auditability matters.
- Avoid a shared database across unrelated products.

For analytics-heavy products, start with Postgres. Add ClickHouse, BigQuery, or another analytical store only after Postgres query volume or data size demonstrates the need.

## 9. Observability baseline

Every production product should have:

- uptime check
- error reporting
- structured server logs
- deployment notifications
- database health and backup visibility
- alerts for failed payment webhooks or background jobs
- privacy-conscious traffic analytics

For data products, also monitor:

- source freshness
- last successful cursor/block
- reconciliation status
- record counts and duplicates
- upstream API failures

## 10. Security baseline

- Two-factor authentication on GitHub, Vercel, registrar, database, Stripe, and email.
- Least-privilege access for collaborators.
- No production secrets in local shared files.
- Dependabot or Renovate for dependency updates.
- Branch protection once more than one person can deploy.
- Code review for authentication, payments, permissions, and destructive migrations.
- Rate limiting on public mutation endpoints.
- Security headers and a restrictive content security policy where practical.
- Separate production keys from preview keys.
- Document how to revoke every external credential.

## 11. Cost discipline

The initial objective is not “free forever.” It is low fixed cost without sacrificing clean separation or the ability to scale.

Typical progression:

### Prototype

- GitHub private repository
- Vercel Hobby
- Neon free database
- free RPC/API tiers
- no authentication

### Public MVP

- Vercel Pro when hourly jobs, collaboration, or production limits require it
- paid RPC for reliable blockchain access
- database backups and higher limits
- Sentry and analytics

### Revenue-generating SaaS

- Stripe
- managed authentication
- transactional email
- durable jobs
- formal monitoring and backup testing

Avoid adding Kubernetes, AWS account complexity, microservices, or self-hosted databases before a product's scale or compliance requirements justify them.

## 12. When to deviate from the default

Use a different architecture when:

- **Static publication/landing page:** Next.js on Vercel still works, but Astro may be simpler for content-only sites.
- **Long-running data ingestion:** use a dedicated worker on Railway, Fly.io, Google Cloud Run, or AWS rather than forcing it into web functions.
- **Large analytical workloads:** add a columnar warehouse after Postgres becomes the measured bottleneck.
- **Realtime collaborative product:** consider Supabase Realtime, Convex, or a specialized websocket backend.
- **Heavy media processing:** use object storage plus queued workers, not Vercel request handlers.
- **Regulated or enterprise product:** choose infrastructure based on compliance, audit, data residency, and contractual requirements.

## 13. Recommended setup for the Venice dashboard

### Required

- GitHub repository
- Vercel project
- Neon Postgres project
- production Base RPC account
- CoinGecko/market-data credentials as needed
- domain and Cloudflare DNS at launch

### Not required for v1

- user authentication
- Stripe
- wallet connection
- Redis
- Kubernetes
- a mobile app
- a separate public API

### Deployment shape

```text
Base RPC and market APIs
          |
          v
Hourly indexer / daily reconciler
          |
          v
      Neon Postgres
          |
          v
 Next.js app on Vercel
          |
          v
 venicevvv.com via Cloudflare DNS
```

## 14. Immediate sequence

1. Create the GitHub organization and Venice dashboard repository.
2. Generate the shared starter application in that repository.
3. Connect it to Vercel and establish preview deployments.
4. Create isolated development and production Postgres environments.
5. Complete the Venice contract registry before implementing metrics.
6. Build the data pipeline and reconciliation tests.
7. Build the public interface against verified aggregates.
8. Test on the Vercel preview domain.
9. Buy and connect the custom domain after the product name and legal positioning are settled.

