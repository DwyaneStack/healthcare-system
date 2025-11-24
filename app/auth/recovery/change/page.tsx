"use client";
/*
  healthcare password recovery change
  you can also view in app > auth > recovery > change > success
  for more details of the code.
*/
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { createClient } from "@/app/api/supabase/client";
import { useRouter } from "next/navigation";
import Input from "@/components/auth/Input/Input";
export default function Page() {
  //setup hooks
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const supabase = createClient();

  /*
    the session will be generated after the user
    clicked the recovery link in their email.
  */
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      /*
        check if not generated, it will kicked out
        in this page.
      */
      if (!session) {
        router.push("/auth/recovery");
      }
    });
  }, [router, supabase]);
  //performs changing password.
  const handlerForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { error } = await supabase.auth.updateUser({
      password,
    });
    //check if the password is the same.
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/auth/recovery/change/success");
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
      <p className="text-gray-500 mt-5">Enter your new password</p>
      <Input
        className="mt-5"
        label="Password"
        type="password"
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {error && <p className="text-red-400 mt-1">{error}</p>}
      <button
        type="submit"
        className="w-full bg-teal-400 text-white p-2 px-3 rounded-md mt-5 transition duration-300 hover:bg-teal-500 focus:bg-teal-500 cursor-pointer"
      >
        Change password
      </button>
    </motion.form>
  );
}
