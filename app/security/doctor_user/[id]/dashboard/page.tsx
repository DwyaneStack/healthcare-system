"use client";
import { Phone, Mail, User } from "lucide-react";
import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { createClient } from "@/app/api/supabase/client";
import { useParams } from "next/navigation";
import { Container, Items } from "@/components/patient/animation/Stagger";

export default function Page() {
  const [user, setUser] = useState<any>(null);
  const [appointments, setAppointments] = useState<any>(null);
  const supabase = createClient();
  const params = useParams();
  const id = params.id;

  const fetchAppointments = async () => {
    const { data, error } = await supabase
      .from("appointment")
      .select("*")
      .eq("doctor_id", id)
      .order("created_at", { ascending: false });
    if (error) console.log(error);
    else setAppointments(data);
  };

  const fetchDoctor = async () => {
    const { data, error } = await supabase
      .from("doctor_user")
      .select("*")
      .eq("id", id)
      .single();
    if (error) console.log(error);
    else setUser(data);
  };

  useEffect(() => {
    fetchDoctor();
    fetchAppointments();
  }, []);

  // Card info
  const cards = [
    {
      title: "CURRENT APPOINTMENTS",
      count: appointments?.filter((a: any) => a.status === "Pending")?.length || 0,
      color: "from-blue-400 to-blue-500",
      shadow: "shadow-blue-200",
    },
    {
      title: "APPOINTMENTS CANCELLED",
      count: appointments?.filter((a: any) => a.status === "Cancelled")?.length || 0,
      color: "from-red-400 to-red-500",
      shadow: "shadow-red-200",
    },
    {
      title: "APPOINTMENTS APPROVED",
      count: appointments?.filter((a: any) => a.status === "Approved")?.length || 0,
      color: "from-green-400 to-green-500",
      shadow: "shadow-green-200",
    },
    {
      title: "TOTAL APPOINTMENTS",
      count: appointments?.length || 0,
      color: "from-purple-400 to-purple-500",
      shadow: "shadow-purple-200",
    },
  ];

  return (
    <motion.div variants={Container} initial="hidden" animate="show" className="space-y-6">
      <motion.h1 variants={Items} className="text-2xl md:text-3xl font-semibold text-gray-800">
        Dashboard
      </motion.h1>
      <motion.hr variants={Items} className="border-t border-gray-300 w-full my-3" />

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            variants={Items}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 250 }}
            className={`bg-gradient-to-r ${card.color} p-5 rounded-xl shadow-lg ${card.shadow} text-white relative overflow-hidden`}
          >
            <div className="flex justify-between items-center">
              <h1 className="font-semibold text-sm md:text-base">{card.title}</h1>
              <User className="w-6 h-6 opacity-70" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold mt-3">{card.count}</h1>
            <div className="absolute -top-5 -right-5 w-20 h-20 rounded-full bg-white/20" />
          </motion.div>
        ))}
      </div>

      {/* Doctor Info */}
      {user && (
        <motion.div
          variants={Items}
          className="bg-white rounded-xl border border-gray-200 p-6 shadow-md max-w-md space-y-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-teal-400 text-white rounded-full flex items-center justify-center text-lg font-bold">
              {user.username?.charAt(0).toUpperCase()}
            </div>
            <h1 className="text-lg font-semibold text-gray-800">{user.username} (Doctor)</h1>
          </div>
          <hr className="border-t border-gray-200" />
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
        </motion.div>
      )}
    </motion.div>
  );
}
