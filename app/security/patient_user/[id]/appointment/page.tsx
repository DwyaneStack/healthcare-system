"use client";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { createClient } from "@/app/api/supabase/client";
import { Container, Items } from "@/components/patient/animation/Stagger";
import { useParams } from "next/navigation";
import { MessageSquarePlus, Calendar, User } from "lucide-react";
import ModalCreateAppointment from "@/components/patient/modal/ModalCreateAppointment";

export default function Page() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [appointment, setAppointment] = useState<any[]>([]);
  const supabase = createClient();
  const params = useParams();
  const id = params.id;

  const fetchAppointment = async () => {
    const { data, error } = await supabase
      .from("appointment")
      .select("*")
      .eq("patient_id", id);
    if (!error) setAppointment(data);
  };

  const fetchAppointmentReady = async () => {
    const now = new Date().toISOString();
    const { data } = await supabase
      .from("appointment")
      .select("*")
      .lte("appointment_datetime", now)
      .eq("status", "Pending");
    if (data?.length) {
      await supabase
        .from("appointment")
        .update({ status: "Wait for confirmation" })
        .in("id", data.map(d => d.id));
    }
  };

  useEffect(() => {
    fetchAppointmentReady();
    fetchAppointment();
  }, []);

  const upcoming = appointment.filter(a => a.status !== "Cancelled" && a.status !== "Approved");
  const history = appointment.filter(a => a.status === "Cancelled" || a.status === "Approved");

  return (
    <>
      <AnimatePresence>
        {isModalOpen && (
          <ModalCreateAppointment
            id={id}
            onClose={() => setIsModalOpen(false)}
            onAppointmentCreated={fetchAppointment}
          />
        )}
      </AnimatePresence>

      <motion.div
        className="flex flex-col h-full space-y-6 px-4 sm:px-6 md:px-0"
        variants={Container}
        initial="hidden"
        animate="show"
      >
        {/* Header */}
        <motion.div variants={Items} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-800">Appointments</h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white font-medium px-4 py-2 rounded-lg shadow-md transition w-full sm:w-auto justify-center"
          >
            Make Appointment <MessageSquarePlus className="w-5 h-5" />
          </button>
        </motion.div>

        {/* Upcoming Appointments */}
        <motion.div variants={Items} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {upcoming.length ? upcoming.map((item, idx) => (
            <motion.div
              key={idx}
              variants={Items}
              className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition cursor-pointer"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-lg font-semibold">Dr. {item.doctor_name}</h2>
                <User className="w-5 h-5 text-gray-400" />
              </div>
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <Calendar className="w-4 h-4" />
                <span>{new Date(item.appointment_datetime).toLocaleString()}</span>
              </div>
              <span className={`inline-block px-3 py-1 rounded-full text-sm ${
                item.status === "Pending" ? "bg-yellow-100 text-yellow-800" :
                item.status === "Wait for confirmation" ? "bg-blue-100 text-blue-800" : ""
              }`}>{item.status}</span>
            </motion.div>
          )) : (
            <p className="text-gray-500">No upcoming appointments.</p>
          )}
        </motion.div>

        {/* History */}
        <motion.div variants={Items} className="flex flex-col">
          <h2 className="text-xl font-semibold mb-3">History</h2>
          <div className="space-y-3 max-h-[calc(100vh-450px)] sm:max-h-[calc(100vh-500px)] overflow-y-auto pr-2">
            {history.length ? history.map((item, idx) => (
              <motion.div
                key={idx}
                variants={Items}
                className="bg-gray-50 p-4 rounded-lg shadow-sm border border-gray-200"
              >
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-medium">Dr. {item.doctor_name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.status === "Approved" ? "bg-green-100 text-green-800" :
                    "bg-red-100 text-red-800"
                  }`}>{item.status}</span>
                </div>
                <p className="text-gray-600 text-sm mb-1">
                  <strong>Date & Time:</strong> {new Date(item.appointment_datetime).toLocaleString()}
                </p>
                <p className="text-gray-700 text-sm">
                  {item.status === "Approved"
                    ? "Your consultation was approved. Please visit the doctor’s room on the scheduled time."
                    : "This appointment was canceled."}
                </p>
              </motion.div>
            )) : (
              <p className="text-gray-500">No appointment history.</p>
            )}
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}