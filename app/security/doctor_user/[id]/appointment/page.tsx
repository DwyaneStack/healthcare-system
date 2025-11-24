"use client";
import { Container, Items } from "@/components/patient/animation/Stagger";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useParams } from "next/navigation";
import { createClient } from "@/app/api/supabase/client";
import { Info } from "lucide-react";
import ModalViewReport from "@/components/doctor/modal/ModalViewReport";
export default function Page() {
  const [actions, setActions] = useState<{ [key: string]: string }>({});
  const [appointment, setAppointment] = useState<any[]>([]);
  const [modalData, setModalData] = useState<any>(null);
  const [modal, setModal] = useState(false);
  const [errorText, setErrorText] = useState<{ [key: string]: string }>({});
  const params = useParams();
  const id = params.id;
  const supabase = createClient();

  const fetchAppointment = async () => {
    const { data, error } = await supabase
      .from("appointment")
      .select("*")
      .eq("doctor_id", id)
      .in("status", ["Pending", "Wait for confirmation"]);
    if (error) console.log(error);
    else setAppointment(data);
  };
  const confirmAppointment = async (id: string) => {
    setErrorText((prev) => ({ ...prev, [id]: "" }));
    if (!actions[id]) {
      setErrorText((prev) => ({
        ...prev,
        [id]: "Please select an action before submitting.",
      }));
      return;
    }
    const { error } = await supabase
      .from("appointment")
      .update({
        status: actions[id],
        appointment_datetime: new Date().toISOString(),
      })
      .eq("id", id);

    if (error) console.log(error);
    else fetchAppointment();
  };
  useEffect(() => {
    fetchAppointment();
  }, []);
  return (
    <>
      <AnimatePresence>
        {modal && (
          <ModalViewReport onClose={() => setModal(false)} data={modalData} />
        )}
      </AnimatePresence>
      <motion.div
        className="flex flex-col space-y-6"
        variants={Container}
        initial="hidden"
        animate="show"
      >
        <motion.h1
          variants={Items}
          className="text-lg md:text-xl lg:text-2xl font-medium text-gray-800"
        >
          Appointment
        </motion.h1>
        {appointment.length > 0 ? (
          <motion.div
            variants={Items}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-4"
          >
            {appointment.map((item: any) => (
              <motion.div
                key={item.id}
                variants={Items}
                className="bg-white shadow-md rounded-2xl border border-gray-200 p-5 flex flex-col justify-between hover:shadow-lg transition-shadow duration-300"
              >
                <div>
                  <h2 className="text-lg font-semibold text-gray-700">
                    Dr. {item.doctor_name}
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    <span className="font-medium text-gray-600">Schedule:</span>{" "}
                    {new Date(item.appointment_datetime).toLocaleString()}
                  </p>
                  <div className="mt-3">
                    <span
                      className={`inline-block px-3 py-1 text-sm rounded-full ${
                        item.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : item.status === "Approved"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.status === "Pending"
                        ? "Waiting for your approval"
                        : item.status}
                    </span>
                  </div>
                </div>
                <div className="mt-5 space-y-3">
                  <button
                    onClick={() => {
                      setModalData(item);
                      setModal(true);
                    }}
                    className="w-full px-4 py-2 bg-teal-500 hover:bg-teal-600 focus:bg-teal-600 text-white text-sm font-medium rounded-md transition duration-300"
                  >
                    View Report
                  </button>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <select
                      className="flex-1 px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
                      value={actions[item.id] || ""}
                      onChange={(e) =>
                        setActions((prev) => ({
                          ...prev,
                          [item.id]: e.target.value,
                        }))
                      }
                    >
                      <option value="">Select Action</option>
                      <option value="Approved">Approved</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                    <button
                      onClick={() => confirmAppointment(item.id)}
                      className="px-4 py-1 bg-teal-400 hover:bg-teal-500 focus:bg-teal-500 text-white rounded-md transition duration-300"
                    >
                      Submit
                    </button>
                  </div>
                  <AnimatePresence>
                    {errorText[item.id] && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-red-500 text-sm mt-1 bg-red-50 border border-red-200 rounded-md px-3 py-1"
                      >
                        {errorText[item.id]}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            variants={Items}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-24 text-center space-y-4"
          >
            <div className="bg-gray-100 p-5 rounded-full">
              <Info className="text-gray-400 w-10 h-10" />
            </div>
            <h1 className="text-gray-500 text-lg font-medium">
              No appointment schedule available
            </h1>
            <p className="text-gray-400 text-sm">
              Please check back later for new appointments.
            </p>
          </motion.div>
        )}
      </motion.div>
    </>
  );
}
