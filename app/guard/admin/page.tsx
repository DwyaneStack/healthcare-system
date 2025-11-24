"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/app/api/supabase/client";
import { AnimatePresence } from "motion/react";
import Input from "@/components/auth/Input/Input";
import CardCount from "@/components/admin/cards/CardCount";
import DeleteConfirmModal from "@/components/admin/modals/DeleteConfirmModal";
import ModalViewReport from "@/components/doctor/modal/ModalViewReport";

export default function Page() {
  const [appointments, setAppointments] = useState<any>([]);
  const [approved, setApproved] = useState<any>([]);
  const [cancelled, setCancelled] = useState<any>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteMode, setDeleteMode] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [reportData, setReportData] = useState<any | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const supabase = createClient();
  const refresh = async () => {
    const { data: appointment } = await supabase
      .from("appointment")
      .select("*");
    setAppointments(appointment);
  };
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const { data: appointment } = await supabase
        .from("appointment")
        .select("*");
      const { data: approved } = await supabase
        .from("appointment")
        .select("*")
        .eq("status", "Approved");
      const { data: cancelled } = await supabase
        .from("appointment")
        .select("*")
        .eq("status", "Cancelled");
      setAppointments(appointment);
      setApproved(approved);
      setCancelled(cancelled);
      setLoading(false);
    };
    fetchData();
    refresh();
  }, []);
  const toggleSelect = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };
  const toggleSelectAll = () => {
    if (selectedIds.length === appointments.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(appointments.map((a: any) => a.id));
    }
  };
  const handleDelete = async () => {
    if (selectedIds.length === 0) return;
    setDeleting(true);
    const { error } = await supabase
      .from("appointment")
      .delete()
      .in("id", selectedIds);
    if (error) {
      console.error(error);
      alert("Error deleting appointments.");
    } else {
      await refresh();
      setSelectedIds([]);
      setShowModal(false);
    }
    setDeleting(false);
  };
  const filteredAppointments = appointments?.filter((item: any) => {
    const query = searchTerm.toLowerCase();
    return (
      item.patient_name?.toLowerCase().includes(query) ||
      item.doctor_name?.toLowerCase().includes(query)
    );
  });
  return (
    <div className="flex flex-col h-full">
      <h1 className="text-lg md:text-xl lg:text-2xl font-medium">
        Appointment Data
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
        <CardCount label="Appointments" count={appointments?.length || 0} />
        <CardCount label="Approved" count={approved?.length || 0} />
        <CardCount label="Cancelled" count={cancelled?.length || 0} />
      </div>
      <div className="mt-5 flex flex-wrap gap-3 items-center">
        <button
          onClick={() => refresh()}
          className="px-4 py-2 rounded-md bg-white border border-gray-300 hover:bg-gray-100 transition"
        >
          Refresh
        </button>
        <button
          onClick={() => setDeleteMode(!deleteMode)}
          className={`px-4 py-2 rounded-md border transition ${
            deleteMode
              ? "bg-red-500 text-white hover:bg-red-600"
              : "bg-white border-gray-300 hover:bg-gray-100"
          }`}
        >
          {deleteMode ? "Exit Delete Mode" : "Enter Delete Mode"}
        </button>
        {deleteMode && (
          <button
            onClick={() => setShowModal(true)}
            disabled={selectedIds.length === 0}
            className={`px-4 py-2 rounded-md border border-gray-300 ${
              selectedIds.length === 0
                ? "bg-white cursor-not-allowed"
                : "bg-red-500 text-white hover:bg-red-600"
            }`}
          >
            Delete Selected ({selectedIds.length})
          </button>
        )}
        <Input
          type="text"
          placeholder="Search by patient or doctor..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="rounded-md flex-1 min-w-[250px] focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>
      <AnimatePresence>
        {showModal && (
          <DeleteConfirmModal
            onClose={() => setShowModal(false)}
            onConfirm={handleDelete}
            count={selectedIds.length}
            deleting={deleting}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {reportData && (
          <ModalViewReport
            data={reportData}
            onClose={() => setReportData(null)}
          />
        )}
      </AnimatePresence>
      {loading ? (
        <div className="flex justify-center items-center h-full">
          <p className="text-lg font-medium animate-pulse">
            Loading appointment data...
          </p>
        </div>
      ) : filteredAppointments?.length ? (
        <div className="overflow-x-auto mt-6 flex-1">
          <table className="min-w-full text-sm border-collapse bg-white rounded-xl shadow-md overflow-hidden">
            <thead>
              <tr className="bg-gray-100 text-gray-700 text-left uppercase text-xs tracking-wider">
                {deleteMode && (
                  <th className="px-4 py-3 text-center">
                    <input
                      type="checkbox"
                      onChange={toggleSelectAll}
                      checked={
                        selectedIds.length > 0 &&
                        selectedIds.length === appointments.length
                      }
                      className="w-4 h-4 accent-blue-500 cursor-pointer"
                    />
                  </th>
                )}
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Patient</th>
                <th className="px-4 py-3">Doctor</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Time</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map((item: any, index: number) => (
                <tr
                  key={item.id}
                  onClick={() => !deleteMode && setReportData(item)}
                  className={`transition duration-200 cursor-pointer ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-blue-50 ${
                    deleteMode ? "cursor-default hover:bg-gray-100" : ""
                  }`}
                >
                  {deleteMode && (
                    <td className="px-4 py-3 text-center">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(item.id)}
                        onChange={() => toggleSelect(item.id)}
                        className="w-4 h-4 accent-red-500 cursor-pointer"
                      />
                    </td>
                  )}
                  <td className="px-4 py-3 font-medium text-gray-800">
                    {item.id}
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    {item.patient_name}
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    {item.doctor_name}
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    {item.appointment_datetime.split("T")[0]}
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    {item.appointment_datetime.split("T")[1].substring(0, 5)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.status === "Approved"
                          ? "bg-green-100 text-green-700"
                          : item.status === "Wait for confirmation"
                          ? "bg-blue-100 text-blue-700"
                          : item.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex justify-center items-center h-full">
          <p className="text-lg font-medium">No matching results found.</p>
        </div>
      )}
    </div>
  );
}
