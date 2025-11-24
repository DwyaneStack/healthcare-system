import { motion } from "motion/react";
import { X } from "lucide-react";

interface ModalViewReportProps {
  onClose: () => void;
  data: any;
}

export default function ModalViewReport({ onClose, data }: ModalViewReportProps) {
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
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 10 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-gray-200"
        >
          <div className="flex items-center justify-between px-5 py-4 bg-gray-100 border-b border-gray-200">
            <h1 className="text-lg font-semibold text-gray-700">
              View Appointment
            </h1>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="px-5 py-5 space-y-4 text-gray-700">
            <div>
              <h2 className="font-medium text-sm text-gray-500 uppercase tracking-wide">
                Title
              </h2>
              <p className="text-base font-semibold text-gray-800 mt-1">
                {data.title || "No title provided"}
              </p>
            </div>
            <div>
              <h2 className="font-medium text-sm text-gray-500 uppercase tracking-wide">
                From
              </h2>
              <p className="text-base font-semibold text-gray-800 mt-1">
                {data.patient_name || "Unknown patient"}
              </p>
            </div>
            <div>
              <h2 className="font-medium text-sm text-gray-500 uppercase tracking-wide">
                Reason
              </h2>
              <p className="text-gray-600 text-sm mt-1 leading-relaxed bg-gray-50 p-3 rounded-md border border-gray-200">
                {data.reason || "No reason specified."}
              </p>
            </div>
          </div>
          <div className="px-5 py-4 bg-gray-50 border-t border-gray-200 flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-teal-500 hover:bg-teal-600 focus:bg-teal-600 text-white font-medium rounded-md transition duration-300"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </>
  );
}
