"use client";
/*
  healthcare authentication guard
  security check if the user is authenticated.
*/
import { createClient } from "@/app/api/supabase/client";
import { redirect } from "next/navigation";
import Navbar from "@/components/main/Navbar";
import Footer from "@/components/main/Footer";
import { useEffect } from "react";
export default function Layout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const retrieveSession = async () => {
      const supabase = createClient();
      const { data } = await supabase.auth.getUser();
      //if user is authenticated redirect to security page
      if (data.user) {
        redirect("/security");
      }
    };
    retrieveSession();
  }, []);
  useEffect(() => {
    const admin = localStorage.getItem("admin");
    if (admin) {
      redirect("/guard");
    }
  }, []);
  return (
    <div>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </div>
  );
}
