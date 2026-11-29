# Oreece: website and Oreece HQ

One Nx monorepo with two React apps and one Supabase backend:

| App | Folder | Live | Who it's for |
|---|---|---|---|
| **Company website** | `apps/company-website` | https://www.oreece.co.nz | The public: services, pricing, work, careers, contact |
| **Oreece HQ** | `apps/platform` | https://hq.oreece.co.nz | Oreece staff only (invite-only sign-in) |

Both deploy automatically from `main` through two Vercel projects (`company-web` and `oreece-hq`).
oreece.com and oreece.co.nz redirect to www.oreece.co.nz (`vercel.json`).

```
apps/
  company-website/        public site (Vite + React)
  platform/               Oreece HQ (Vite + React); its own vercel.json (root directory apps/platform)
libs/
  shared/ui               shadcn/ui components used by both apps
  shared/utils            helpers and hooks
  shared/types            shared TypeScript types
  shared/data-access      Supabase client + generated database types
  company-website/features website-only components (e.g. Book a call)
supabase/
  migrations/             database schema, in order; never edit an applied migration, add a newer one
  functions/              edge functions: send-contact-email, send-schedule-email, site-check
  tests/                  database tests (all migrations in in-memory Postgres via PGlite, RLS on)
.github/workflows/ci.yml  tests + both builds on every push and pull request
```

## What HQ does

| Area | Screens | Roles |
|---|---|---|
| Everyone | My work, Services, search (⌘K), Account & security | any role |
| Sales | Leads, Pipeline, Quotes, Sales desk + scoreboard, Playbook, Onboarding, Weekly review | staff, admin |
| Delivery | Projects, Client systems (uptime via site-check), Contractors, Timesheet, Support | staff, admin |
| Billing | Invoices (NZ GST), Clients, Money + GST summary, Retainers, Expenses | staff, accountant, admin |
| Admin | Hiring, Social approvals, Audit log, Settings | admin |

Menus follow `apps/platform/src/lib/access.ts`; the database enforces the same rules again with row-level
security (`is_team_member`, `can_sell`, `can_bill`, `is_admin`), so hiding a screen is never the only protection.

## Security

- **Invite-only:** public sign-up is disabled in Supabase Auth. Staff are invited from Supabase → Authentication → Users;
  the invite link opens `/reset-password`, where they choose a password. An admin then gives them a role.
- **Passwords:** at least 12 characters with upper case, lower case and a digit (Supabase setting + `PasswordRules`).
- **2-step verification:** TOTP authenticator apps. Set up in Account & security; once on, every protected screen
  requires the code (AAL2). Admins see a reminder until it's on.
- **Sessions:** automatic sign-out after 2 hours of inactivity (shared across tabs); "sign out other devices".
- **Audit log:** tamper-proof trigger-based history of changes (`/audit`, admin only).
- **HQ hosting headers:** strict Content-Security-Policy, HSTS, `noindex`, no framing (`apps/platform/vercel.json`).
- **Website forms:** the edge functions save the enquiry (lead + follow-up) first, then email it only if
  `RESEND_API_KEY` is set, so an email outage never loses a lead.

## Running it

Requires Node 20+ and Yarn 1.

```bash
yarn install
yarn dev               # website  → http://localhost:8080
yarn platform:dev      # Oreece HQ → http://localhost:4300 (uses the production database; sign in with your own account)
yarn test:db           # database tests (migrations, RLS, business rules)
yarn vercel:build      # production build of the website
yarn vercel:build:platform   # production build of HQ
npx tsc -p apps/platform/tsconfig.app.json --noEmit   # HQ type check
```

## Changing the database

1. Add a new file `supabase/migrations/YYYYMMDDhhmmss_name.sql` (never edit one that's already applied).
2. Add or update tests in `supabase/tests/` and run `yarn test:db`.
3. Apply it to production through the Supabase SQL editor, then push the app code that uses it.

## Edge function secrets (Supabase → Edge Functions → Secrets)

| Secret | Used by | Purpose |
|---|---|---|
| `RESEND_API_KEY` | send-contact-email, send-schedule-email | email each enquiry (optional) |
| `CONTACT_TO` | same | recipient, e.g. hello@oreece.co.nz |
| `CONTACT_FROM` | same | sender, once a domain is verified in Resend |

© Oreece Limited, New Zealand.
