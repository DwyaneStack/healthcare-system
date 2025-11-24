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

  const { data: userProfile, error: userError } = await supabase
    .from("doctor_user")
    .select("*")
    .eq("id", authentication?.user?.id)
    .single();
  if (userError) {
    return NextResponse.json({ error: userError.message }, { status: 400 });
  }

  const { data: appointmentsCount, error: appointmentError } = await supabase
    .from("appointment")
    .select("*")
    .eq("doctor_id", authentication?.user?.id)
    .order("created_at", { ascending: false });
  if (appointmentError) {
    return NextResponse.json({ error: appointmentError.message }, { status: 400 });
  }

  return NextResponse.json({
    userProfile,
    numberOfAppointments: appointmentsCount.length || 0,
    numberOfCurrentAppointments: appointmentsCount.filter((item) => item.status === "Pending").length || 0, 
    numberOfCancelledAppointments: appointmentsCount.filter((item) => item.status === "Cancelled").length || 0,
  }, { status: 200 });
}
