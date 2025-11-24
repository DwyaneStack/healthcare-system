"use client";
/*
  healthcare authentication guard
  it checks if the user is authenticated and redirects to the appropriate page.
  if not, it redirects to the auth page. for more info of the code go to

  app > security > doctor_user / patient_user > [id] > layout.tsx
  app > main > layout.tsx
*/
import { redirect } from "next/navigation";
import { createClient } from "../api/supabase/client";
import { useEffect } from "react";
export default function Page() {
  const supabase = createClient();
  /*
    using useEffect to render the page and triggers
    these function
  */
  useEffect(() => {
    const checkUser = async () => {
      //get user data
      const { data } = await supabase.auth.getUser();
      //check if user is not authenticated
      if (!data.user) {
        redirect("/auth");
      }
      //check if user is a doctor otherwise redirect to patient user page
      if (data.user?.email?.endsWith("@doctor.com")) {
        redirect(`/security/doctor_user/${data.user.id}`);
      } else  {
        redirect(`/security/patient_user/${data.user.id}`);
      }
    };
    checkUser();
  }, [supabase]);
  useEffect(() => {
    const admin = localStorage.getItem("admin");
    if (admin) {
      redirect("/guard");
    }
  }, []);
  return null;
}
