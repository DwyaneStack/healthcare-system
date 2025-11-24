"use client";
import { useState, useEffect } from "react";
import { Container, Items } from "@/components/patient/animation/Stagger";
import { motion } from "motion/react";
import { createClient } from "@/app/api/supabase/client";
import { useParams } from "next/navigation";

export default function Page() {
  const [medicalHistory, setMedicalHistory] = useState<any>([]);
  const params = useParams();
  const { id } = params;
  const supabase = createClient();
  const fetchMedicalHistory = async () => {
    const { data } = await supabase
      .from("medical_results")
      .select("*")
      .eq("patient_id", id);
    setMedicalHistory(data || []);
  };
  useEffect(() => {
    fetchMedicalHistory();
  }, [id]);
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
        Medical History
      </motion.h1>
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {medicalHistory.map((item: any) => (
          <motion.div
            key={item.id}
            variants={Items}
            className="bg-white p-6 rounded-lg shadow-md"
          >
            <motion.h2
              className="text-xl font-semibold text-teal-400"
              variants={Items}
            >
              {item.diagnosis}
            </motion.h2>
            <motion.p className="text-gray-600 mt-2" variants={Items}>
              {item.notes}
            </motion.p>
            <motion.p className="text-gray-600 mt-2" variants={Items}>
              {new Date(item.created_at).toLocaleDateString()}
            </motion.p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
