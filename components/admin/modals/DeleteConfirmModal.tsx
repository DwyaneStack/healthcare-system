"use client";
import { motion } from "motion/react";
import { AlertTriangle } from "lucide-react";

interface DeleteConfirmModalProps {
  onClose: () => void;
  onConfirm: () => void;
  count: number;
  deleting: boolean;
}

export default function DeleteConfirmModal({
  onClose,
  onConfirm,
  count,
  deleting,
}: DeleteConfirmModalProps) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
      />
      <div className="fixed inset-0 flex items-center justify-center z-60 px-3">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 10 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 border border-gray-200"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-red-100 text-red-600 rounded-full">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-semibold text-gray-800">
              Confirm Deletion
            </h2>
          </div>
          <p className="text-gray-600 leading-relaxed mb-6">
            Are you sure you want to permanently delete{" "}
            <span className="font-semibold text-gray-800">{count}</span>{" "}
            appointment{count > 1 ? "s" : ""}? <br />
            This action cannot be undone.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={onClose}
              disabled={deleting}
              className="px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-100 text-gray-700 font-medium w-full transition duration-200"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={deleting}
              className={`px-4 py-2 rounded-md text-white font-medium w-full transition duration-200 ${
                deleting
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-red-500 hover:bg-red-600 focus:ring-2 focus:ring-red-300"
              }`}
            >
              {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </motion.div>
      </div>
    </>
  );
}
