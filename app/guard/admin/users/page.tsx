"use client";
import { useState, useEffect } from "react";
import { createClient } from "@/app/api/supabase/client";
import { AnimatePresence } from "motion/react";
import CreateDoctorAccount from "@/components/admin/modals/CreateDoctorAccount";
export default function Page() {
  const [userPatient, setUserPatient] = useState<any>([]);
  const [userDoctor, setUserDoctor] = useState<any>([]);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [message, setMessage] = useState("");
  const supabase = createClient();
  const fetchUsers = async () => {
    const { data, error } = await supabase
      .from("patient_user")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      console.error("Error fetching users:", error);
      return;
    }
    setUserPatient(data);
  };
  const fetchDoctors = async () => {
    const { data, error } = await supabase
      .from("doctor_user")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      console.error("Error fetching doctors:", error);
      return;
    }
    setUserDoctor(data);
  };
  const handlerForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.endsWith("@doctor.com")) {
      setError(true);
      setMessage("Email must end with @doctor.com");
      return;
    }
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) {
      setError(true);
      setMessage(error.message);
      return;
    }
    if (data.user) {
      const { error: insertError } = await supabase.from("doctor_user").insert({
        id: data.user.id,
        username,
        email,
        phone_number: phoneNumber,
      });
      if (insertError) {
        setError(true);
        setMessage(insertError?.message);
        return;
      }
    }
    await supabase.auth.signOut();
    setShowModal(false);
  };
  const refresh = () => {
    fetchUsers();
    fetchDoctors();
  };
  useEffect(() => {
    fetchUsers();
    fetchDoctors();
  }, []);
  return (
    <>
      <AnimatePresence>
        {showModal && (
          <CreateDoctorAccount
            onClose={() => setShowModal(false)}
            handlerForm={handlerForm}
            username={username}
            email={email}
            password={password}
            error={error}
            message={message}
            phonenumber={phoneNumber}
            onSubmitPhoneNumber={(e) => setPhoneNumber(e.target.value)}
            onSubmitUsername={(e) => setUsername(e.target.value)}
            onSubmitEmail={(e) => setEmail(e.target.value)}
            onSubmitPassword={(e) => setPassword(e.target.value)}
          />
        )}
      </AnimatePresence>
      <div className="flex flex-col h-full">
        <h1 className="text-lg md:text-xl lg:text-2xl font-medium">
          User Accounts
        </h1>
        <div className="mt-5 flex flex-wrap gap-3 items-center">
          <button
            onClick={() => refresh()}
            className="px-4 py-2 rounded-md bg-white border border-gray-300 hover:bg-gray-100 transition"
          >
            Refresh
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 rounded-md bg-white border border-gray-300 hover:bg-gray-100 transition"
          >
            Create Doctor Account
          </button>
        </div>
        <div className="overflow-x-auto mt-6 flex-1">
          <h1>Patient Accounts</h1>
          <table className="min-w-full text-sm border-collapse bg-white rounded-xl shadow-md overflow-hidden mt-5">
            <thead>
              <tr className="bg-gray-100 text-gray-700 text-left uppercase text-xs tracking-wider">
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Account Created</th>
                <th className="px-4 py-3">Gender</th>
              </tr>
            </thead>
            <tbody>
              {userPatient.map((user: any, index: number) => (
                <tr
                  key={user.id}
                  className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
                >
                  <td className="px-4 py-3 text-gray-800">{user.id}</td>
                  <td className="px-4 py-3 text-gray-800">{user.username}</td>
                  <td className="px-4 py-3 text-gray-800">{user.email}</td>
                  <td className="px-4 py-3 text-gray-800">
                    {new Date(user.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 text-gray-800">{user.gender}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h1 className="mt-10">Doctor Accounts</h1>
          <table className="min-w-full text-sm border-collapse bg-white rounded-xl shadow-md overflow-hidden mt-5">
            <thead>
              <tr className="bg-gray-100 text-gray-700 text-left uppercase text-xs tracking-wider">
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Account Created</th>
              </tr>
            </thead>
            <tbody>
              {userDoctor.map((user: any, index: number) => (
                <tr
                  key={user.id}
                  className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
                >
                  <td className="px-4 py-3 text-gray-800">{user.id}</td>
                  <td className="px-4 py-3 text-gray-800">{user.username}</td>
                  <td className="px-4 py-3 text-gray-800">{user.email}</td>
                  <td className="px-4 py-3 text-gray-800">
                    {new Date(user.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
