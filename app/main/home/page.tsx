"use client";
import { CircleCheck, User, PhoneCall, BriefcaseMedical } from "lucide-react";
import Link from "next/link";
import Card from "@/components/main/card/Card";
export default function Page() {
  return (
    <div>
      <div className="relative bg-[url('/bg/main.png')] bg-cover bg-center text-white px-6 py-20 md:py-25 lg:py-30">
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative container mx-auto sm:px-5 md:px-10 lg:px-15">
          <h1 className="font-medium text-md md:text-lg">
            THE BEST MEDICAL CENTER
          </h1>
          <h1 className="font-bold text-4xl md:text-5xl mt-3">
            Bringing health
          </h1>
          <h1 className="text-4xl md:text-5xl mt-3">
            to life for the whole family
          </h1>
          <div className="mt-10">
            <Link
              href="/main/about"
              className="border py-4 px-10 rounded-md hover:border-teal-400 hover:bg-teal-400 focus:border-teal-400 focus:bg-teal-400 transition duration-300 cursor-pointer font-medium"
            >
              LEARN MORE
            </Link>
          </div>
        </div>
      </div>
      <section className="px-6 py-20 md:py-30 lg:py-40">
        <div className="container mx-auto flex flex-wrap items-center justify-center gap-20 sm:px-5 md:px-10 lg:px-15">
          <img
            src="/img/about.jpg"
            alt="About"
            className="w-full h-auto max-w-[250px] md:max-w-[300px] rounded-lg shadow-[-10px_20px_0px_theme(color.teal.400)]"
          />
          <div className="text-center lg:text-left">
            <h1 className="text-3xl md:text-4xl">Welcome to</h1>
            <h1 className="font-bold text-3xl md:text-4xl">
              Healthcare Clinic
            </h1>
            <p className="mt-3 whitespace-pre-line">
              {
                "lorem ipsum dolor sit amet, consectetur adipiscing elit.\nSed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
              }
            </p>
            <div className="mt-3 flex flex-col gap-3 items-center justify-center lg:items-start">
              <div className="flex items-center gap-2">
                <CircleCheck className="w-5 h-5 text-teal-400" />
                <p>lorem ipsum dolor sit amet</p>
              </div>
              <div className="flex items-center gap-2">
                <CircleCheck className="w-5 h-5 text-teal-400" />
                <p>lorem ipsum dolor sit amet</p>
              </div>
              <div className="flex items-center gap-2">
                <CircleCheck className="w-5 h-5 text-teal-400" />
                <p>lorem ipsum dolor sit amet</p>
              </div>
            </div>
            <div className="mt-10">
              <Link
                href="/main/about"
                className="px-10 py-3 bg-teal-400 hover:bg-teal-500 focus:bg-teal-500 transition duration-300 text-white rounded-md font-medium cursor-pointer"
              >
                ABOUT US
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="px-6 py-40 bg-gray-50">
        <div className="container mx-auto flex items-center justify-center flex-col">
          <div className="text-center">
            <h1 className="text-2xl md:text-4xl font-semibold">
              Quality Health
            </h1>
            <p className="mt-3 whitespace-pre-line">
              {
                "lorem ipsum dolor sit amet, consectetur adipiscing elit.\nSed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
              }
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {/*Component from components > card > Card to make it shorter*/}
            <Card
              icons={<BriefcaseMedical className="w-5 h-5 lg:w-8 lg:h-8" />}
              title="Quality Health"
              description="lorem ipsum dolor sit amet, consectetur adipiscing elit."
            />
            <Card
              icons={<PhoneCall className="w-5 h-5 lg:w-8 lg:h-8" />}
              title="Quality Health"
              description="lorem ipsum dolor sit amet, consectetur adipiscing elit."
            />
            <Card
              icons={<User className="w-5 h-5 lg:w-8 lg:h-8" />}
              title="Quality Health"
              description="lorem ipsum dolor sit amet, consectetur adipiscing elit."
            />
          </div>
        </div>
      </section>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 text-white">
        <div className="relative bg-[url('/img/grid-1.jpg')] bg-cover bg-center h-[200px] md:h-[300px] flex items-center justify-center px-6">
          <div className="absolute inset-0 bg-teal-700/95 md:bg-teal-700/80 lg:bg-teal-700/60" />
          <div className="relative container mx-auto text-center md:text-right lg:text-right">
            <h1 className="font-medium text-base md:text-md">
              WE ARE HERE FOR YOUR
            </h1>
            <h1 className="font-semibold text-3xl md:text-4xl mt-2">
              Book Appointment
            </h1>
          </div>
        </div>
        <div className="relative bg-[url('/img/grid-2.jpg')] bg-cover bg-center h-[200px] md:h-[300px] flex items-center justify-center px-6">
          <div className="absolute inset-0 bg-teal-900/95 md:bg-teal-900/80  lg:bg-teal-900/60" />
          <div className="relative container mx-auto flex items-center justify-center lg:justify-start gap-5 text-center md:text-left lg:text-left">
            <PhoneCall className="text-3xl md:text-4xl lg:text-5xl" />
            <div>
              <h1 className="font-medium text-base md:text-md">
                Emergency Call
              </h1>
              <h1 className="font-semibold text-3xl md:text-4xl mt-2">
                {"+021-123-4567"}
              </h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
