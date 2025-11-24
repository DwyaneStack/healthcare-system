import { NextResponse } from "next/server";
import { createClient } from "@/app/api/supabase/server";

export async function GET() {
  const supabase = await createClient();

  const { data: authentication } = await supabase.auth.getUser();
  if (!authentication?.user?.email?.endsWith("@doctor.com")) {
    return NextResponse.json(
      { error: "Only doctor can view dashboard" },
      { status: 400 }
    );
  }

  const { data: appointment, error: appointmentError } = await supabase
    .from("appointment")
    .select("*")
    .order("created_at", { ascending: false });
  if (appointmentError) {
    return NextResponse.json(
      { error: appointmentError.message },
      { status: 400 }
    );
  }

  return NextResponse.json({ appointment }, { status: 200 });
}
