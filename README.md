# NEXT-SUPASTRIPE

A Next.js subscription starter template with Supabase authentication and Stripe billing. Everything you need to launch a SaaS product with user accounts, subscription plans, and gated content.

## Features

- **Authentication** — Email/password sign-up and sign-in powered by Supabase Auth
- **Row-Level Security** — Database policies that restrict data access per user
- **Stripe Checkout** — Hosted checkout sessions for subscription purchases
- **Webhook Syncing** — Automatic product, price, and subscription sync from Stripe to Supabase
- **Subscription Management** — Upgrade, cancel, and reactivate subscriptions via Stripe Customer Portal
- **Content Gating** — Restrict pages and API routes to active subscribers
- **Dark Mode** — Theme toggle with `next-themes`

## Tech Stack

- [Next.js 16](https://nextjs.org) — React framework (App Router)
- [Supabase](https://supabase.com) — Authentication and PostgreSQL database
- [Stripe](https://stripe.com) — Payments and subscription billing
- [shadcn/ui](https://ui.shadcn.com) — Component library (Radix + Tailwind)
- [Tailwind CSS 4](https://tailwindcss.com) — Utility-first styling

## Getting Started

### 1. Clone and install

```bash
pnpm install
```

### 2. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Run `schema.sql` in the Supabase SQL Editor to create the required tables (`customers`, `products`, `prices`, `subscriptions`) and RLS policies
3. Copy your project URL, anon key, and service role key

### 3. Set up Stripe

1. Create products and prices in the [Stripe Dashboard](https://dashboard.stripe.com)
2. Set up a webhook endpoint pointing to `your-domain.com/api/webhooks` with these events:
   - `product.created`, `product.updated`, `product.deleted`
   - `price.created`, `price.updated`, `price.deleted`
   - `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`
   - `checkout.session.completed`
3. Copy your secret key and webhook signing secret

### 4. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in your keys:

```
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_WEBHOOK_SECRET=your-webhook-signing-secret
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
```

### 5. Sync Stripe data

Trigger your webhook (update a product in the Stripe Dashboard, or use the Stripe CLI to forward events locally):

```bash
stripe listen --forward-to localhost:3000/api/webhooks
```

### 6. Run the dev server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/
├── (auth)/              # Sign in / sign up pages
├── protected/           # Authenticated routes
│   ├── page.tsx         # Account overview
│   ├── pricing/         # Pricing plans
│   ├── subscription/    # Manage subscription
│   └── paid-content/    # Gated premium content
├── api/
│   ├── webhooks/        # Stripe webhook handler
│   └── sample-data/     # Subscription-gated API example
└── page.tsx             # Landing page

utils/
├── supabase/            # Supabase clients (server, browser, admin)
└── stripe/              # Stripe client and server helpers

components/
├── sample-data-card.tsx # Example gated content component
├── pricing-card.tsx     # Plan selection card
├── subscription-actions.tsx # Cancel/reactivate buttons
├── header.tsx           # Site navigation
├── protected-sidebar.tsx # Dashboard sidebar
└── ui/                  # shadcn/ui components
```

## Customization

- **Branding** — Update `app/layout.tsx` (title/description), `components/header.tsx` (nav logo), and `app/page.tsx` (landing page)
- **Theme** — Edit the CSS custom properties in `app/globals.css`
- **Plans** — Create products and prices in Stripe, then trigger a webhook to sync them
- **Premium content** — Replace `app/api/sample-data/route.ts` and `components/sample-data-card.tsx` with your own gated content

## Deploy to Vercel

1. Push to GitHub
2. Import the repo in [Vercel](https://vercel.com)
3. Add all environment variables in Vercel project settings
4. Update your Stripe webhook endpoint URL to your production domain

## Additional Notes

 # To do after cloning template (TLDR fast path)
 - Create a Supabase project, disable email signup verification, get keys, and run the SQL schema. 
 - Create a Stripe project, send events to webhooks, get keys.
 - Supabase go keys in .env.local
 - Stripe go keys in .env.local
   - Data should flow via webhooks
      - Add products after the webhooks are connected. If you create products first, they won't push through to the app. 
