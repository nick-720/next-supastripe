import { createSupabaseClient } from "@/utils/supabase/server";
import { hasActiveSubscription } from "@/utils/supabase/queries";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import SampleDataCard from "@/components/sample-data-card";
import Link from "next/link";

export default async function PaidContent() {
  const supabase = await createSupabaseClient();

  const hasAccess = await hasActiveSubscription(supabase);

  if (!hasAccess) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Card className="p-6 max-w-md">
          <h2 className="text-xl font-semibold">Premium Content</h2>
          <p className="mt-2 text-muted-foreground">
            This content is available to paid subscribers. Upgrade your plan to
            access premium features and resources.
          </p>
          <Button className="mt-4" variant="outline" asChild>
            <Link href="/protected/pricing">Upgrade Plan</Link>
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <div>
        <h1 className="text-2xl font-medium">Premium Content</h1>
        <p className="text-muted-foreground mt-2">
          Access your premium resources and sample data
        </p>
      </div>
      <SampleDataCard className="mt-4" />
    </div>
  );
}
