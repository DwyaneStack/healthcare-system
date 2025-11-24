"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { createClient } from "@/app/api/supabase/client";
import Input from "../Input/Input";
import Loading from "@/components/Loading";

interface ModalAdminProps {
  onCloseModal: () => void;
}
export default function ModalAdmin({
  onCloseModal,
}: ModalAdminProps) {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const supabase = createClient();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const handlerForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    if (!password) {
      setLoading(false);
      setError(true);
      setMessage("Please input passcode");
      return;
    }
    const { data, error } = await supabase
      .from("admin")
      .select("*")
      .eq("passcode", password);
    if (error) {
      console.log(error.message);
      setLoading(false);
      return;
    }
    if (data.length === 0) {
      setLoading(false);
      setError(true);
      setMessage("Invalid passcode");
      return;
    }
    localStorage.setItem("admin", "true");
    setError(false);
    setMessage("Successfully logged in as admin");
    router.push("/guard");
  };
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
      />
      <div className="inset-0 fixed z-50 flex items-center justify-center px-3">
        <motion.form
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          onSubmit={handlerForm}
          className="p-5 bg-white rounded-md w-112"
        >
          <h1 className="text-xl">Admin Login</h1>
          <Input
            className="mt-5"
            label="Passcode"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {message && (
            <p className={`${error ? "text-red-400" : "text-green-400"} mt-5`}>{message}</p>
          )}
          {loading ? (
            <Loading className="mt-5" />
          ) : (
            <button
              type="submit"
              className="w-full bg-teal-400 text-white p-2 rounded-md mt-5 transition duration-300 hover:bg-teal-500 focus:bg-teal-500 cursor-pointer"
            >
              Sign in
            </button>
          )}
          <button
            type="button"
            onClick={onCloseModal}
            className="w-full border-gray-300 border p-2 rounded-md transition duration-300 hover:bg-gray-100 focus:bg-gray-100 cursor-pointer mt-5"
          >
            Close
          </button>
        </motion.form>
      </div>
    </>
  );
}
