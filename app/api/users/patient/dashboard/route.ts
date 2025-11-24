import { NextResponse } from "next/server";
import { createClient } from "@/app/api/supabase/server";
/*
  healthcare server side api.
  this end point tracks the user's dashboard data.

  -status-
  200: success
  400: error
*/
export async function GET() {
  const supabase = await createClient();
  
  const { data: authentication} = await supabase.auth.getUser();
  /*
    check if the user is not authenticated
    as well as if the user is not a patient,
    it won't display the server side.
  */
  if (authentication?.user?.email?.endsWith("@doctor.com")) {
    return NextResponse.json(
      { error: "Doctor cannot view dashboard" },
      { status: 400 }
    );
  }

  //retrieve user profile
  const { data: userprofile, error: userError } = await supabase
    .from("patient_user")
    .select("*")
    .eq("id", authentication?.user?.id)
    .single();
  if (userError) {
    return NextResponse.json({ error: userError.message }, { status: 400 });
  }

  //retrieve latest doctor
  const { data: latestdoctor, error: latestDoctorError } = await supabase
    .from("appointment")
    .select("*")
    .order("created_at", { ascending: false })
    .eq("patient_id", userprofile?.id)
    .limit(1)
    .single();
  if (latestDoctorError) {
    return NextResponse.json({ error: "No appointment found" }, { status: 400 });
  }

  //display the data
  return NextResponse.json({
    userprofile,
    latestdoctor
  }, { status: 200 });
}