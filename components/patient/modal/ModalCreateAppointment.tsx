"use client";
import { useState, useEffect } from "react";
import { createClient } from "@/app/api/supabase/client";
import { motion } from "motion/react";
import { X } from "lucide-react";
import Input from "@/components/auth/Input/Input";
import TextArea from "@/components/patient/textarea/TextArea";
import Loading from "@/components/Loading";

interface ModalCreateAppointmentProps {
  id: any;
  onAppointmentCreated: () => void;
  onClose: () => void;
}

export default function ModalCreateAppointment({
  id,
  onAppointmentCreated,
  onClose,
}: ModalCreateAppointmentProps) {
  const [title, setTitle] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [reason, setReason] = useState("");
  const [doctor, setDoctor] = useState("");
  const [error, setError] = useState("");
  const [patient, setPatient] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any[]>([]);
  const supabase = createClient();
  const fetchDoctor = async () => {
    const { data, error } = await supabase.from("doctor_user").select("*");
    if (error) console.log(error);
    else setData(data);
  };
  const fetchPatient = async () => {
    const { data, error } = await supabase
      .from("patient_user")
      .select("*")
      .eq("id", id)
      .single();
    if (error) setError(error.message);
    else setPatient(data);
  };
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const [doctorId, doctorName] = doctor.split("|");
    const isoDatetime = new Date(dateTime).toISOString();
    const { error } = await supabase.from("appointment").insert({
      patient_name: patient?.username,
      doctor_name: doctorName,
      doctor_id: doctorId,
      appointment_datetime: isoDatetime,
      patient_id: id,
      title,
      reason,
      status: "Pending",
    });

    if (error) {
      setLoading(false);
      setError("Please choose a doctor or fill all fields correctly.");
    } else {
      onClose();
      onAppointmentCreated();
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchDoctor();
    fetchPatient();
  }, []);
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="inset-0 fixed z-50 bg-black/50 backdrop-blur-sm"
      />
      <div className="inset-0 fixed flex items-center justify-center z-60 px-4">
        <motion.form
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 10 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-gray-200"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 bg-gray-100 border-b border-gray-200">
            <h1 className="text-lg font-semibold text-gray-700">
              Create Appointment
            </h1>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="px-5 py-5 space-y-4 text-gray-700">
            <Input
              label="Title"
              type="text"
              placeholder="Add a title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <TextArea
              label="Reason"
              placeholder="Add any additional information"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
            <Input
              label="Date & Time"
              type="datetime-local"
              value={dateTime}
              onChange={(e) => setDateTime(e.target.value)}
            />
            <div>
              <span className="font-medium">Select Doctor</span>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400 mt-1"
                value={doctor}
                onChange={(e) => setDoctor(e.target.value)}
              >
                <option value="0">Select a doctor</option>
                {data.map((item) => (
                  <option key={item.id} value={`${item.id}|${item.username}`}>
                    {item.username}
                  </option>
                ))}
              </select>
            </div>
            {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
          </div>
          <div className="px-5 py-4 bg-gray-50 border-t border-gray-200 flex justify-end">
            {loading ? (
              <Loading />
            ) : (
              <button
                type="submit"
                className="px-4 py-2 bg-teal-500 hover:bg-teal-600 focus:bg-teal-600 text-white font-medium rounded-md transition duration-300"
              >
                Create
              </button>
            )}
          </div>
        </motion.form>
      </div>
    </>
  );
}
