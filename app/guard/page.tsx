"use client";

import { useEffect } from "react";
import { redirect } from "next/navigation";
export default function Page() {
  useEffect(() => {
    const run = () => {
      const admin = localStorage.getItem("admin");
      if (admin) {
        redirect("/guard/admin");
      } else {
        redirect("/auth")
      }
    };
    run();
  }, []);
  return null;
}