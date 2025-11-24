/*
  healthcare server side api
  this end points tracks the user session if
  it's authenticated or not.

  -status-
  200: success
  400: error
*/
import { NextResponse } from "next/server";
import { createClient } from "@/app/api/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const { data: session, error } = await supabase.auth.getUser();
  //check if the user is not authenticated
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  //displays the data
  return NextResponse.json({ session }, { status: 200 });
}
