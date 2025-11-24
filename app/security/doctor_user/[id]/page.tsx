"use client";
import { useParams } from "next/navigation";
import { redirect } from "next/navigation";

export default function Page() {
  const params = useParams();
  redirect(`/security/doctor_user/${params.id}/appointment`);
}