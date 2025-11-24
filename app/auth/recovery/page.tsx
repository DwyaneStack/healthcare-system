"use client";
//healthcare password recovery
import { useState } from "react";
import { motion } from "motion/react";
import { createClient } from "@/app/api/supabase/client";
import { useRouter } from "next/navigation";
import Input from "@/components/auth/Input/Input";
export default function Page() {
  //setup hooks
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();
  const supabase = createClient();

  //creating handler form for password recovery
  const handlerForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    /*
      performs password recovery by generating
      a session token to the other routes
      by redirecting if the user receives from their emails.
    
      you can also view in app > auth > recovery > change
      for more details of the code.
    */
    //check if the user is using doctor email
    if (email.endsWith("@doctor.com")) {
      setError("Email must not contain doctor account");
      return;
    }
    //check if the email exists in the database
    const { error: checkError } = await supabase
      .from("patient_user")
      .select("*")
      .eq("email", email)
      .single();
    if (checkError) {
      setError("Email the email is not found");
      return;
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/recovery/change`,
    });
    //check if the email is invalid.
    if (error) {
      setError(error.message);
      return;
    }
    setSuccess("Recovery email sent successfully!");
  };
  return (
    <motion.form
      className="w-120 bg-white p-5 rounded-md border border-gray-300"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      onSubmit={handlerForm}
    >
      <h1 className="text-xl">Recovery password</h1>
      <p className="text-gray-500 mt-1">
        Enter your email to recovery your password
      </p>
      <Input
        className="mt-5"
        label="Email"
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {/* display error or success message */}
      {error ? (
        <p className="text-red-500 mt-5">{error}</p>
      ) : (
        <p className="text-green-500 mt-5">{success}</p>
      )}
      <button
        type="submit"
        className="w-full bg-teal-400 text-white p-2 px-3 rounded-md mt-5 transition duration-300 hover:bg-teal-500 focus:bg-teal-500 cursor-pointer"
      >
        Send recovery email
      </button>
      <hr className="my-5 underline text-gray-300" />
      <p className="text-center text-gray-500">
        Already have an account?{" "}
        <span
          onClick={() => router.push("/auth")}
          className="cursor-pointer text-teal-400 hover:underline hover:text-teal-500 focus:underline focus:text-teal-500 transition duration-300"
        >
          Sign in
        </span>
      </p>
    </motion.form>
  );
}
