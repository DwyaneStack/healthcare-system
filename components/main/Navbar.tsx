"use client";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Hospital } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

/*
  Creating map instead of making a lot of li tags
*/
const navlinks = [
  { label: "Home", href: "/main/home" },
  { label: "About", href: "/main/about" },
  { label: "Gallery", href: "/main/gallery" },
  { label: "Contact", href: "/main/contact" },
];

export default function Navbar() {
  const [isOpen, setOpen] = useState(false);
  return (
    <>
      <header className="px-6 py-4 bg-slate-800 text-white sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center sm:px-6 md:px-10 lg:px-15">
          <Link
            href="/main/home"
            className="text-lg font-medium flex items-center gap-2"
          >
            Healthcare
            <Hospital className="text-teal-400" />
          </Link>
          <div className="flex items-center gap-8">
            <ul className="lg:flex space-x-8 hidden font-medium">
              {navlinks.map((link) => (
                <li
                  key={link.href}
                  className="hover:text-teal-400 focus:text-teal-400 transition-colors duration-300"
                >
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
            <Link
              href="/auth"
              className="px-4 py-2 bg-teal-400 hover:bg-teal-500 focus:bg-teal-500 text-white rounded-md transition-colors duration-300 cursor-pointer hidden lg:block"
            >
              Login
            </Link>
          </div>
          <button
            onClick={() => setOpen(!isOpen)}
            className="lg:hidden bg-teal-400 hover:bg-teal-500 focus:bg-teal-500 text-white rounded-md transition-colors duration-300 cursor-pointer p-2"
          >
            <Menu className="w-full h-auto max-w-[15px]" />
          </button>
        </div>
      </header>
      {/* animate presence and motion are just animation for navbar mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ ease: "easeInOut", duration: 0.2 }}
            className="bg-slate-800 px-6 py-6 fixed w-full top-15 z-40 text-white rounded-b-xl lg:hidden"
          >
            <div className="container mx-auto">
              <ul className="lg:flex space-y-5 font-medium">
                {navlinks.map((link) => (
                  <li
                    key={link.href}
                    className="hover:text-teal-400 focus:text-teal-400 transition-colors duration-300"
                  >
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
              <div className="block mt-5">
                <Link
                  href="/auth"
                  className="px-4 py-2 bg-teal-400 hover:bg-teal-500 focus:bg-teal-500 text-white rounded-md transition-colors duration-300 cursor-pointer"
                >
                  Login
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
