import { createSupabaseClient } from "@/utils/supabase/server";
import { hasActiveSubscription } from "@/utils/supabase/queries";

const sampleDatabase = [
  {
    name: "Getting Started with Next.js",
    type: "tutorial",
    category: "development",
    description:
      "Learn the fundamentals of building modern web applications with Next.js, including routing, data fetching, and server components.",
    tips: "Start with the App Router for new projects. Use Server Components by default and add 'use client' only when you need interactivity.",
  },
  {
    name: "Authentication Best Practices",
    type: "guide",
    category: "security",
    description:
      "A comprehensive guide to implementing secure authentication flows, including token management, session handling, and row-level security.",
    tips: "Always validate tokens server-side. Use refresh tokens to maintain sessions without exposing long-lived credentials.",
  },
  {
    name: "Stripe Integration Patterns",
    type: "template",
    category: "payments",
    description:
      "Common patterns for integrating Stripe payments, including checkout sessions, webhook handling, and subscription lifecycle management.",
    tips: "Always verify webhook signatures. Handle idempotency to avoid duplicate charges from retry events.",
  },
  {
    name: "Database Schema Design",
    type: "guide",
    category: "database",
    description:
      "Best practices for designing relational database schemas, including normalization, indexing strategies, and row-level security policies.",
    tips: "Start with a normalized schema and only denormalize when you have measured performance needs.",
  },
  {
    name: "Deployment Checklist",
    type: "resource",
    category: "devops",
    description:
      "A pre-launch checklist covering environment variables, security headers, error handling, and monitoring setup for production deployments.",
    tips: "Always test with production-like environment variables locally before deploying. Use preview deployments for PR reviews.",
  },
  {
    name: "Component Library Setup",
    type: "template",
    category: "ui",
    description:
      "How to set up and customize a component library with shadcn/ui, Tailwind CSS, and Radix UI primitives for accessible, themeable interfaces.",
    tips: "Use CSS custom properties for theming so you can switch color schemes without changing component code.",
  },
];

export async function POST() {
  const supabase = await createSupabaseClient();
  const hasAccess = await hasActiveSubscription(supabase);

  if (!hasAccess) {
    return new Response("Subscription required", { status: 403 });
  }

  const randomItem =
    sampleDatabase[Math.floor(Math.random() * sampleDatabase.length)];

  return new Response(JSON.stringify(randomItem), {
    headers: { "Content-Type": "application/json" },
  });
}
