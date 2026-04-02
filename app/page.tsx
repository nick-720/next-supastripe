import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-16">
      <div className="mx-auto max-w-xl flex flex-col">
        <div className="flex gap-4 justify-start w-full items-center">
          <h1 className="text-3xl font-bold tracking-tight">NEXT-SUPASTRIPE</h1>
        </div>
        <p className="text-3xl lg:text-4xl !leading-tight mt-4">
          A subscription starter with{" "}
          <span className="font-bold">authentication</span>,{" "}
          <span className="font-bold">payments</span>, and{" "}
          <span className="font-bold">access control</span>
        </p>
        <p className="text-muted-foreground mt-4">
          Built with Next.js, Supabase, and Stripe. Includes user authentication,
          subscription management, Stripe checkout, webhook syncing, and
          content gating out of the box.
        </p>
        <div className="flex gap-[8px] mt-4">
          <Button asChild className="mt-4 w-fit">
            <Link href="/sign-in">Sign in</Link>
          </Button>
          <Button variant="outline" asChild className="mt-4 w-fit">
            <Link href="/sign-up">Sign up</Link>
          </Button>
        </div>
        <div className="h-[1px] w-full bg-border my-12" />
        <div className="grid grid-cols-2 gap-4">
          <div className="border rounded-lg p-4">
            <h3 className="font-medium mb-2">Supabase Auth</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Email/password authentication with row-level security built in.
            </p>
            <Button variant="secondary" asChild size="sm">
              <Link href="/sign-up">Get Started</Link>
            </Button>
          </div>
          <div className="border rounded-lg p-4">
            <h3 className="font-medium mb-2">Stripe Billing</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Subscription management with Stripe Checkout and webhooks.
            </p>
            <Button variant="secondary" asChild size="sm">
              <Link href="/sign-up">Get Started</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
