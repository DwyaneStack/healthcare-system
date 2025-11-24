"use client";
import { Hospital, LogOut, Menu } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { createClient } from "@/app/api/supabase/client";
import { redirect } from "next/navigation";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface SideNavbarItemsProps {
  label: string;
  href: string;
  icons: any;
}

interface SideNavbarProps {
  items: SideNavbarItemsProps[];
}

export default function SideNavbar({ items }: SideNavbarProps) {
  const [isOpen, setOpen] = useState(false);
  const router = useRouter();
  const supabase = createClient();
  const logout = async () => {
    localStorage.removeItem("admin");
    router.push("/auth");
  };
  return (
    <>
      <aside className="w-64 bg-gray-800 text-white flex-shrink-0 hidden rounded-r-xl lg:flex flex-col">
        <div className="flex items-center gap-2 py-3 px-5">
          <h1 className="text-lg font-medium">Admin Panel</h1>
          <Hospital className="text-teal-400" />
        </div>
        <hr className="border-t border-gray-700" />
        <h1 className="text-md font-medium px-5 mt-5">Navigations</h1>
        <ul className="mt-5 px-5 space-y-6 flex-1">
          {items.map((item, index) => (
            <li key={index}>
              <Link
                href={`/guard/admin/${item.href}`}
                className="font-medium text-gray-200 hover:text-teal-400 focus:text-teal-400 transition duration-300 flex items-center gap-2"
              >
                {item.icons}
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <hr className="border-t border-gray-700 my-3" />
        <button
          onClick={logout}
          className="flex items-center gap-2 text-gray-200 hover:text-teal-400 focus:text-teal-400 transition duration-300 mb-5 px-5 cursor-pointer"
        >
          <LogOut className="w-full h-auto max-w-[20px]" />
          Logout
        </button>
      </aside>
      <nav className="bg-gray-800 px-6 py-4 lg:hidden text-white sticky top-0 z-50 rounded-b-2xl">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-medium">Healthcare</h1>
            <Hospital className="text-teal-400" />
          </div>
          <button
            onClick={() => setOpen(!isOpen)}
            className="lg:hidden bg-teal-400 hover:bg-teal-500 focus:bg-teal-500 text-white rounded-md transition-colors duration-300 cursor-pointer p-2"
          >
            <Menu className="w-full h-auto max-w-[15px]" />
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ ease: "easeInOut", duration: 0.2 }}
            className="bg-slate-700 px-6 py-5 fixed w-full h-74 bottom-0 z-40 text-white rounded-t-xl lg:hidden"
          >
            <ul className="space-y-8 flex-1">
              {items.map((item, index) => (
                <li key={index}>
                  <Link
                    onClick={() => setOpen(false)}
                    href={`/guard/admin/${item.href}`}
                    className="font-medium text-gray-200 hover:text-teal-400 focus:text-teal-400 transition duration-300 flex items-center gap-2"
                  >
                    {item.icons}
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <button
              onClick={logout}
              className="mt-8 flex items-center gap-2 text-gray-200 hover:text-teal-400 focus:text-teal-400 transition duration-300 cursor-pointer"
            >
              <LogOut className="w-full h-auto max-w-[20px]" />
              Logout
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
