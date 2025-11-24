"use client";
import {
  Calendar,
  Phone,
  MapPinHouse,
  Mail,
  User,
  HeartPlus,
} from "lucide-react";
import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { createClient } from "@/app/api/supabase/client";
import { useParams } from "next/navigation";
import { Container, Items } from "@/components/patient/animation/Stagger";

export default function PatientDashboard() {
  const [user, setUser] = useState<any>(null);
  const [latestDoctor, setLatestDoctor] = useState<any>(null);
  const [latestMedicalResult, setLatestMedicalResult] = useState<any>(null);
  const supabase = createClient();
  const params = useParams();
  const id = params.id;
  const fetchLatestMedicalResult = async () => {
    const { data, error } = await supabase
      .from("medical_results")
      .select("*")
      .order("created_at", { ascending: false })
      .eq("patient_id", id)
      .limit(1)
      .single();
    if (!error) setLatestMedicalResult(data);
    else console.log(error);
  };
  const fetchLatestDoctor = async () => {
    const { data, error } = await supabase
      .from("appointment")
      .select("*")
      .order("created_at", { ascending: false })
      .eq("patient_id", id)
      .in("status", ["Pending", "Wait for confirmation"])
      .limit(1)
      .single();
    if (!error) setLatestDoctor(data);
    else console.log(error);
  };
  const fetchPatient = async () => {
    const { data, error } = await supabase
      .from("patient_user")
      .select("*")
      .eq("id", id)
      .single();
    if (!error) setUser(data);
    else console.log(error);
  };
  useEffect(() => {
    fetchLatestDoctor();
    fetchPatient();
    fetchLatestMedicalResult();
  }, []);
  const cards = [
    {
      title: "CURRENT DOCTOR",
      value: latestDoctor?.doctor_name
        ? `Dr. ${latestDoctor.doctor_name}`
        : "None",
      color: "from-blue-400 to-blue-500",
      shadow: "shadow-blue-200",
      icon: <User className="w-6 h-6 opacity-70" />,
    },
    {
      title: "LATEST APPOINTMENT",
      value: latestDoctor?.appointment_datetime
        ? new Date(latestDoctor.appointment_datetime).toLocaleDateString()
        : "No appointment",
      color: "from-teal-400 to-teal-500",
      shadow: "shadow-teal-200",
      icon: <Calendar className="w-6 h-6 opacity-70" />,
    },
    {
      title: "LATEST MEDICAL RESULT",
      value: latestMedicalResult?.diagnosis
        ? latestMedicalResult.diagnosis
        : "No result",
      color: "from-red-400 to-red-500",
      shadow: "shadow-red-200",
      icon: <HeartPlus className="w-6 h-6 opacity-70" />,
    },
  ];
  return (
    <motion.div
      variants={Container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      <motion.h1
        variants={Items}
        className="text-2xl md:text-3xl font-semibold text-gray-800"
      >
        Patient Dashboard
      </motion.h1>
      <motion.hr
        variants={Items}
        className="border-t border-gray-300 w-full my-3"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            variants={Items}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 250 }}
            className={`bg-gradient-to-r ${card.color} text-white p-5 rounded-xl shadow-lg ${card.shadow} relative overflow-hidden`}
          >
            <div className="flex justify-between items-center relative z-10">
              <h2 className="font-semibold text-sm md:text-base">
                {card.title}
              </h2>
              {card.icon}
            </div>
            <h1 className="text-2xl md:text-3xl font-bold mt-3 relative z-10">
              {card.value}
            </h1>
            <div className="absolute -top-5 -right-5 w-20 h-20 rounded-full bg-white/20" />
          </motion.div>
        ))}
      </div>
      {user && (
        <motion.div
          variants={Items}
          className="bg-white rounded-xl border border-gray-200 p-6 shadow-lg max-w-md space-y-4 relative"
        >
          <div className="flex items-center gap-4 relative">
            <div className="w-12 h-12 bg-teal-400 text-white rounded-full flex items-center justify-center text-lg font-bold shadow-md">
              {user.username?.charAt(0).toUpperCase()}
            </div>
            <h1 className="text-lg font-semibold text-gray-800">
              {user.username} (Patient)
            </h1>
          </div>
          <hr className="border-t border-gray-200" />
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-gray-500" />
              <span className="text-gray-600 font-medium">Date of Birth:</span>
              <span className="text-gray-700">{user.date_of_birth}</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-500" />
              <span className="text-gray-600 font-medium">Email:</span>
              <span className="text-gray-700">{user.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-gray-500" />
              <span className="text-gray-600 font-medium">Phone:</span>
              <span className="text-gray-700">{user.phone_number}</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPinHouse className="w-5 h-5 text-gray-500" />
              <span className="text-gray-600 font-medium">Address:</span>
              <span className="text-gray-700">{user.address}</span>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
