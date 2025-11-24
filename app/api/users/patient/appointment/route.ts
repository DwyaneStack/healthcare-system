/*
  healthcare server side api.
  this end point tracks the user's appointment data.

  -status-
  200: success
  400: error
*/
import { NextResponse } from "next/server";
import { createClient } from "@/app/api/supabase/server";

export async function GET() {
  const supabase = await createClient();

  const { data: authentication } = await supabase.auth.getUser();
  /*
    check if the user is not authenticated
    as well as if the user is not a patient,
    it won't display the server side.
  */
  if (authentication?.user?.email?.endsWith("@doctor.com")) {
    return NextResponse.json(
      { error: "Doctor cannot view appointment" },
      { status: 400 }
    );
  }

  //retrieve appointment history
  const { data: appointmentHistory, error } = await supabase
    .from("appointment")
    .select("*")
    .eq("patient_id", authentication?.user?.id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  //retrieve appointment queue
  const { data: appointmentQueue, error: appointmentError } = await supabase
    .from("appointment")
    .select("*")
    .eq("patient_id", authentication?.user?.id)
    .in("status", ["Pending", "Wait for confirmation"]);
  if (appointmentError) {
    return NextResponse.json(
      { error: appointmentError.message },
      { status: 400 }
    );
  }
  //check if there's no queue
  if (!appointmentQueue) {
    return NextResponse.json(
      { error: "No appointment found" },
      { status: 400 }
    );
  }

  //display the results
  return NextResponse.json(
    {
      appointmentQueue,
      appointment: appointmentHistory.filter(
        (item) => item.status === "Approved" || item.status === "Cancelled"
      ),
    },
    { status: 200 }
  );
}
