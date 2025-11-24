import { Hospital } from "lucide-react";
import { createClient } from "@/app/api/supabase/client";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (data.user) {
    redirect("/security");
  }
  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-br from-gray-100 via-greay-200 to-teal-100 px-3 py-6">
      <header className="container mx-auto w-full">
        <Link
          href="/main/home"
          className="text-lg font-medium flex items-center gap-2"
        >
          Healthcare
          <Hospital />
        </Link>
      </header>
      <main className="flex-grow flex justify-center items-center w-full">
        {children}
      </main>
      <footer className="mb-10">
        <span className="text-gray-500">
          &copy; {new Date().getFullYear()} Healthcare System. All rights
          reserved.
        </span>
      </footer>
    </div>
  );
}
