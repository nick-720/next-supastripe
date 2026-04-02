import InPageSidebar from "@/components/in-page-sidebar";
import { createSupabaseClient } from "@/utils/supabase/server";
import { hasActiveSubscription } from "@/utils/supabase/queries";

export default async function ProtectedSidebar() {
  const supabase = await createSupabaseClient();
  const hasAccess = await hasActiveSubscription(supabase);

  return (
    <InPageSidebar
      basePath="/protected"
      items={[
        {
          label: "My Account",
          href: "/",
        },
        {
          label: "Membership",
          href: "/pricing",
        },
        {
          label: "Subscription",
          href: "/subscription",
        },
        {
          label: "Premium Content",
          href: "/paid-content",
        },
      ]}
    />
  );
}
