/*
  healthcare authentication guard
  double security check if the user uses the unwanted
  authenticated link that was used before, it redirects to the security page
  to check it again.
*/
import { TrendingUpDown, ClipboardPlus, HeartPulse } from "lucide-react";
import { createClient } from "@/app/api/supabase/server";
import { redirect } from "next/navigation";
import SideNavbar from "@/components/doctor/SideNavbar";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  //if user authenticated to a different email than doctor redirect to security page
  if (!data.user?.email?.endsWith("@doctor.com")) {
    redirect("/security");
  }
  //if user is not authenticated
  else if (!data.user) {
    redirect("/security");
  }
  return (
    <div className="flex h-screen flex-col lg:flex-row">
      {/*
        SideNavbar is a combination of header and aside, it also uses
        the id for Link navigation

        You can view in components > doctor / patient > SideNavbar.tsx
      */}
      <SideNavbar
        id={data?.user?.id}
        items={[
          { label: "Dashboard", href: "/dashboard", icons: <TrendingUpDown className="w-full h-auto max-w-[20px]"/> },
          { label: "Appointment Request", href: "/appointment", icons: <ClipboardPlus className="w-full h-auto max-w-[20px]"/> },
          { label: "Create Medical Record", href: "/createmedicalrecord", icons: <HeartPulse className="w-full h-auto max-w-[20px]"/> },
        ]}
      />
      <main className="px-3 md:px-6 py-5 w-full bg-gradient-to-br from-gray-100 via-greay-200 to-teal-100 h-screen">{children}</main>
    </div>
  );
}
