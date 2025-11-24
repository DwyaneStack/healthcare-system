"use client";
import { motion } from "framer-motion";
import Input from "./Input/Input";
import Link from "next/link";
import Loading from "../Loading";

/*
  wrap version for auth page.
  AuthSignIn properties are typed in specifically datas,
  you cannot override unless you change the type in interface.
  additionally motion is for ui animations.

  -properties-
  email: user's email value from input.
  password: user's password  value from input.
  status: success, error or null of the value.
  message: when form event triggers, the message will display (ex. Incorrect email or password).
  loading: loading animation.
  handlerFrom: using form as event.
  onSubmitEmail: input event for email.
  onSubmitPassword: input event for password.
  setRegister: when the form is current on either AuthSignIn or AuthSignUp
*/
interface AuthSignInProps {
  email?: string;
  password?: string;
  status?: "success" | "error" | null;
  message?: string;
  loading?: boolean;
  handlerForm?: (e: React.FormEvent<HTMLFormElement>) => void;
  onSubmitEmail?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmitPassword?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  setRegister?: () => void;
  setModalAdmin?: () => void;
}

export default function AuthSignIn({
  email,
  password,
  message,
  status = null,
  loading = false,
  handlerForm,
  onSubmitEmail,
  onSubmitPassword,
  setRegister,
  setModalAdmin,
}: AuthSignInProps) {
  return (
    <motion.form
      className="w-120 bg-white p-5 rounded-md border border-gray-300"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      onSubmit={handlerForm}
    >
      <h1 className="text-xl">Welcome back</h1>
      <p className="text-gray-500 mt-1">Sign in to continue</p>
      <Input
        className="mt-5"
        label="Email"
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={onSubmitEmail}
      />
      <Input
        className="mt-5"
        label="Password"
        type="password"
        placeholder="••••••••"
        value={password}
        onChange={onSubmitPassword}
      />
      <Link
        href="/auth/recovery"
        className="block mt-5 text-teal-400 hover:underline hover:text-teal-500 focus:underline focus:text-teal-500 transition duration-300"
      >
        Forgot password?
      </Link>
      {/* check if the status is error or success, it will display the result */}
      {status === "error" ? (
        <p className="text-red-400 mt-5">{message}</p>
      ) : (
        <>
          {status === "success" && (
            <p className="text-green-400 mt-5">{message}</p>
          )}
        </>
      )}
      {/* loading animation when the button clicks */}
      {loading ? (
        <Loading />
      ) : (
        <button
          suppressHydrationWarning
          type="submit"
          className="w-full bg-teal-400 text-white p-2 rounded-md mt-5 transition duration-300 hover:bg-teal-500 focus:bg-teal-500 cursor-pointer"
        >
          Sign in
        </button>
      )}
      <button
        type="button"
        onClick={setModalAdmin}
        className="w-full border-gray-300 border p-2 rounded-md transition duration-300 hover:bg-gray-100 focus:bg-gray-100 cursor-pointer mt-5">
        Admin Code
      </button>
      <p className="mt-5 text-center text-gray-500">
        Don't have account?{" "}
        <span
          onClick={setRegister}
          className="cursor-pointer text-teal-400 hover:underline hover:text-teal-500 focus:underline focus:text-teal-500 transition duration-300"
        >
          Sign up
        </span>
      </p>
    </motion.form>
  );
}
