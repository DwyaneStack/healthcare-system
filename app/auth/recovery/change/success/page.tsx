"use client";
//healthcare password recovery change success
import { Ambulance } from "lucide-react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
export default function Page() {
  const router = useRouter();
  /*
    if success, redirects the user to the sign in page
    after 3 seconds to the auth first page.
  */
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/auth");
    }, 3000);
    return () => clearTimeout(timer);
  }, [router]);
  return (
    <div className="flex items-center justify-center flex-col">
      <Ambulance className="w-full h-auto max-w-[80px]" />
      <h1 className="text-3xl mt-3">Password changed successfully!</h1>
      <p className="mt-3 text-gray-500">
        You will be redirect in sign in page in 3 seconds.
      </p>
    </div>
  );
}
