"use client";
import { motion } from "framer-motion";
import Input from "./Input/Input";
import Loading from "../Loading";

/*
  wrap version for auth page.
  AuthSignUp properties are typed in specifically datas,
  you cannot override unless you change the type in interface.
  additionally motion is for ui animations.

  -properties-
  username: user's username value from input.
  email: user's email value from input.
  password: user's password  value from input.
  address: user's address value from input.
  phoneNumber: user's phonenumber value from input.
  birth: user's birth value from input.
  status: success, error or null of the value.
  message: when form event triggers, the message will display (ex. Incorrect email or password).
  loading: loading animation.
  handlerFrom: using form as event.
  onSubmitEmail: input event for email.
  onSubmitPassword: input event for password.
  onSubmitAddress: input event for address.
  onSubmitPhoneNumber: input event for phonenumber.
  onSubmitBirth: input event for birth.
  setRegister: when the form is current on either AuthSignIn or AuthSignUp
*/

interface AuthSignInProps {
  username?: string;
  email?: string;
  password?: string;
  address?: string;
  phoneNumber?: string;
  birth?: string;
  status?: "success" | "error" | null;
  message?: string;
  loading?: boolean;
  gender?: "male" | "female";
  handlerForm?: (e: React.FormEvent<HTMLFormElement>) => void;
  onSubmitUsername?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmitEmail?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmitPassword?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmitAddress?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmitPhoneNumber?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmitBirth?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmitGender?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  setRegister?: () => void;
}

export default function AuthSignIn({
  username,
  email,
  password,
  address,
  phoneNumber,
  birth,
  status = null,
  message,
  loading = false,
  gender,
  handlerForm,
  onSubmitUsername,
  onSubmitEmail,
  onSubmitPassword,
  onSubmitAddress,
  onSubmitPhoneNumber,
  onSubmitBirth,
  onSubmitGender,
  setRegister,
}: AuthSignInProps) {
  return (
    <motion.form
      className="w-120 bg-white p-5 rounded-md border border-gray-300"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      onSubmit={handlerForm}
    >
      <h1 className="text-xl">Create account</h1>
      <p className="text-gray-500 mt-1">Create a new account to continue</p>
      <Input
        className="mt-5"
        label="Username"
        type="text"
        placeholder="yourname"
        value={username}
        onChange={onSubmitUsername}
      />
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
      <div className="flex flex-row w-full gap-3 mt-5">
        <Input
          className="w-full"
          label="Address"
          type="text"
          placeholder="123 Main St."
          value={address}
          onChange={onSubmitAddress}
        />
        <Input
          className="w-full"
          label="Phone Number"
          type="tel"
          placeholder="09123456789"
          value={phoneNumber}
          onChange={onSubmitPhoneNumber}
        />
      </div>
      <Input
        className="mt-5"
        label="Birth"
        type="date"
        value={birth}
        onChange={onSubmitBirth}
      />
      <div className="flex flex-row items-center gap-2 mt-5">
        <label>Male</label>
        <input
          type="radio"
          name="gender"
          value="male"
          checked={gender === "male"}
          onChange={onSubmitGender}
        />
        <label>Female</label>
        <input
          type="radio"
          name="gender"
          value="female"
          checked={gender === "female"}
          onChange={onSubmitGender}
        />
      </div>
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
          type="submit"
          className="w-full bg-teal-400 text-white p-2 px-3 rounded-md mt-5 transition duration-300 hover:bg-teal-500 focus:bg-teal-500 cursor-pointer"
        >
          Sign up
        </button>
      )}
      <p className="mt-5 text-center text-gray-500">
        Already have an account?{" "}
        <span
          onClick={setRegister}
          className="cursor-pointer text-teal-400 hover:underline hover:text-teal-500 focus:underline focus:text-teal-500 transition duration-300"
        >
          Sign in
        </span>
      </p>
    </motion.form>
  );
}
