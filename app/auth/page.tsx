"use client";
/*
  healthcare authentication
  you can also view in app > api > users > route.ts
  or in browser http://localhost:3000/api/users/
  for node js (server side) to check jwts tokens and the
  authentication status.

  check AuthSignIn & AuthSignUp components for more
  code info.
*/
import { useState, useEffect } from "react";
import { createClient } from "@/app/api/supabase/client";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "motion/react";
import AuthSignIn from "@/components/auth/AuthSignIn";
import AuthSignUp from "@/components/auth/AuthSignUp";
import ModalAdmin from "@/components/auth/modals/ModalAdmin";

export default function Page() {
  //setup hooks
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [birth, setBirth] = useState("");
  const [message, setMessage] = useState("");
  const [register, setRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [modalAdmin, setModalAdmin] = useState(false);
  const [gender, setGender] = useState<"male" | "female">("male");
  const [status, setStatus] = useState<"success" | "error" | null>(null);
  const [error, setError] = useState(false);
  const supabase = createClient();
  const router = useRouter();
  /*
    creating reusable function instead of calling these three a lot
    of times in some parts of the code.
  */
 console.log(gender);
  const handlerError = (message: string, status: "success" | "error") => {
    setStatus(status);
    setMessage(message);
    setLoading(false);
  };
  //creating handler form event for authentication
  const handlerForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    //when triggers the button, the loading animation will appear in a second.
    setLoading(true);
    //check if the user selects the register.
    if (register) {
      //check if the user is using doctor email
      if (email.endsWith("@doctor.com")) {
        handlerError("Email must not contain doctor.com", "error");
        return;
      }
      //performs signup by inputing the data from hooks (useState).
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });
      //check if the information is already exists.
      if (error) {
        handlerError(error.message, "error");
        return;
      }
      //gets user id from data
      const userId = data?.user?.id;
      //performs insert rows to patient_user table
      const { error: insertError } = await supabase
        .from("patient_user")
        .insert({
          id: userId,
          username,
          email,
          address,
          phone_number: phoneNumber,
          date_of_birth: birth,
          gender,
        });
      //check if the information is already exists.
      if (error && insertError) {
        handlerError(insertError.message, "error");
        return;
      }
      //eventually close the register and returns to sign in when succeed.
      handlerError("Register Successfully", "success");
      setRegister(false);
    } else {
      //performs signin.
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      //check if the input is incorrect.
      if (error) {
        handlerError(error.message, "error");
        return;
      }
      //push the page to security to check the validation of the user.
      router.push("/security");
    }
  };
  useEffect(() => {
    const admin = localStorage.getItem("admin");
    if (admin) {
      router.push("/guard");
    }
  }, []);
  return (
    <>
      {/*check if the user selects the admin modal.*/}
      <AnimatePresence>
        {modalAdmin && <ModalAdmin onCloseModal={() => setModalAdmin(false)} />}
      </AnimatePresence>
      {/*check if the user selects the register component.*/}
      {register ? (
        <AuthSignUp
          username={username}
          email={email}
          password={password}
          address={address}
          phoneNumber={phoneNumber}
          birth={birth}
          status={status ?? undefined}
          message={message}
          loading={loading}
          handlerForm={handlerForm}
          gender={gender}
          setRegister={() => setRegister(false)}
          onSubmitUsername={(e) => setUsername(e.target.value)}
          onSubmitEmail={(e) => setEmail(e.target.value)}
          onSubmitPassword={(e) => setPassword(e.target.value)}
          onSubmitAddress={(e) => setAddress(e.target.value)}
          onSubmitPhoneNumber={(e) => setPhoneNumber(e.target.value)}
          onSubmitBirth={(e) => setBirth(e.target.value)}
          onSubmitGender={(e) => setGender(e.target.value as "male" | "female")}
        />
      ) : (
        <AuthSignIn
          email={email}
          password={password}
          status={status ?? undefined}
          message={message}
          loading={loading}
          handlerForm={handlerForm}
          setRegister={() => setRegister(true)}
          onSubmitEmail={(e) => setEmail(e.target.value)}
          onSubmitPassword={(e) => setPassword(e.target.value)}
          setModalAdmin={() => setModalAdmin(true)}
        />
      )}
    </>
  );
}
