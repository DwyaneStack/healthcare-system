import { TrendingUpDown, ClipboardPlus, User } from "lucide-react";
import SideNavbar from "@/components/admin/SideNavbar";
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen flex-col lg:flex-row">
      <SideNavbar
        items={[
          {
            label: "Appointment Data",
            href: "/",
            icons: <User className="w-full h-auto max-w-[20px]" />,
          },
          {
            label: "View Users",
            href: "/users",
            icons: <ClipboardPlus className="w-full h-auto max-w-[20px]" />,
          },
        ]}
      />
      <main className="px-3 md:px-6 py-5 w-full bg-gradient-to-br from-gray-100 via-greay-200 to-teal-100 h-screen">
        {children}
      </main>
    </div>
  );
}
