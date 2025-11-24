"use client";
import { useState, useEffect } from "react";
import { createClient } from "@/app/api/supabase/client";
import { useParams } from "next/navigation";
import Input from "@/components/auth/Input/Input";
import TextArea from "@/components/patient/textarea/TextArea";
export default function Page() {
  const [patientName, setPatientName] = useState<any[]>([]);
  const [diagnosis, setDiagnosis] = useState("");
  const [notes, setNotes] = useState("");
  const [selectedPatient, setSelectedPatient] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const supabase = createClient();
  const params = useParams();
  const id = params.id;
  const fetchPatient = async () => {
    const { data, error } = await supabase.from("patient_user").select("*");
    if (error) console.log(error);
    else setPatientName(data);
  };
  const handlerForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedPatient.includes("|")) {
      setError(true);
      setMessage("Failed to create medical record. Please select a patient.");
      return;
    }
    const [patientId, patientUsername] = selectedPatient.split("|");
    const { error } = await supabase.from("medical_results").insert([
      {
        patient_id: patientId,
        doctor_id: id,
        patient_name: patientUsername,
        diagnosis,
        notes,
      },
    ]);
    if (error) {
      console.log(error.message);
    } else {
      setSelectedPatient("");
      setDiagnosis("");
      setNotes("");
      setMessage("Medical record created successfully");
      setError(false);
    }
  };
  useEffect(() => {
    fetchPatient();
  }, []);
  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="max-w-2xl mx-auto w-full mt-10">
        <div className="bg-white shadow-lg rounded-2xl p-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 text-center">
            Create Medical Record
          </h1>
          <p className="text-gray-500 text-center mb-8">
            Fill out the form below to add a new medical record for your
            patient.
          </p>
          <form className="space-y-6" onSubmit={handlerForm}>
            <div>
              <span className="font-medium">Select Patient</span>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400 mt-1"
                value={selectedPatient}
                onChange={(e) => setSelectedPatient(e.target.value)}
              >
                <option value="">Select a patient</option>
                {patientName.map((item) => (
                  <option key={item.id} value={`${item.id}|${item.username}`}>
                    {item.username}
                  </option>
                ))}
              </select>
            </div>
            <Input
              label="Diagnosis"
              placeholder="Enter diagnosis"
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
            />
            <TextArea
              label="Notes"
              placeholder="Additional notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
            {message && (
              <p className={error ? "text-red-400" : "text-green-400"}>
                {message}
              </p>
            )}
            <button
              suppressHydrationWarning
              type="submit"
              className="w-full bg-teal-400 text-white p-2 rounded-md transition duration-300 hover:bg-teal-500 focus:bg-teal-500 cursor-pointer"
            >
              Add Record
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
