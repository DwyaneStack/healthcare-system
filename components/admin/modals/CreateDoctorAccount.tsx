"use client";
import { motion } from "motion/react";
import Input from "@/components/auth/Input/Input";

interface CreateDoctorAccountProps {
  username?: string;
  email?: string;
  password?: string;
  error?: boolean;
  message?: string;
  phonenumber?: string;
  onClose: () => void;
  onSubmitUsername?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmitEmail?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmitPassword?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmitPhoneNumber: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handlerForm: (e: React.FormEvent<HTMLFormElement>) => void;
}
export default function CreateDoctorAccount({
  username,
  email,
  password,
  error,
  message,
  phonenumber,
  onSubmitUsername,
  onSubmitEmail,
  onSubmitPassword,
  onSubmitPhoneNumber,
  onClose,
  handlerForm,
}: CreateDoctorAccountProps) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
      />
      <div className="fixed inset-0 flex items-center justify-center z-60 px-3">
        <motion.form
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 10 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onSubmit={handlerForm}
          className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 border border-gray-200"
        >
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-lg font-semibold text-gray-800">
              Create Doctor Account
            </h2>
          </div>
          <Input
            label="Doctor Name"
            type="text"
            placeholder="Enter doctor name"
            value={username}
            onChange={onSubmitUsername}
          />
          <Input
            className="mt-5"
            label="Email"
            type="email"
            placeholder="Enter doctor email"
            value={email}
            required={false}
            onChange={onSubmitEmail}
          />
          <Input
            className="mt-5"
            label="Password"
            type="password"
            placeholder="Enter doctor password"
            value={password}
            onChange={onSubmitPassword}
          />
          <Input
            className="mt-5"
            label="Phone Number"
            type="text"
            placeholder="Enter phone number"
            value={phonenumber}
            onChange={onSubmitPhoneNumber}
          />
          <div className="flex flex-col gap-3 mt-5">
            {message && <p className={`${error ? "text-red-400" : "text-green-400"}`}>{message}</p>}
            <button
              type="submit"
              className="w-full bg-teal-400 text-white p-2 rounded-md transition duration-300 hover:bg-teal-500 focus:bg-teal-500 cursor-pointer"
            >
              Create Account
            </button>
            <button
              onClick={onClose}
              type="button"
              className="px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-100 text-gray-700 font-medium w-full transition duration-200"
            >
              Cancel
            </button>
          </div>
        </motion.form>
      </div>
    </>
  );
}
