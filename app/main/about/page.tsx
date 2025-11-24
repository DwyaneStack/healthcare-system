"use client";
import { CircleCheck, User, PhoneCall, BriefcaseMedical } from "lucide-react";
import Card from "@/components/main/card/Card";
import CardImage from "@/components/main/card/CardImage";
export default function Page() {
  return (
    <div>
      <div className="relative bg-[url('/bg/main.png')] bg-cover bg-center text-white px-6 py-20 md:py-25 lg:py-30">
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative container mx-auto sm:px-5 md:px-10 lg:px-15">
          <h1 className="font-semibold text-4xl md:text-5xl mt-3">About Us</h1>
        </div>
      </div>
      <section className="px-6 py-20 md:py-25 lg:py-30">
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
          </div>
        </div>
      </section>
      <section className="px-6 py-20 md:py-30 lg:py-40 bg-gray-100">
        <div className="container mx-auto flex justify-center items-center flex-col">
          <div className="text-center">
            <h1 className="text-2xl md:text-4xl font-semibold">Our Doctors</h1>
            <p className="mt-3 whitespace-pre-line">
              {
                "lorem ipsum dolor sit amet, consectetur adipiscing elit.\nSed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
              }
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
            <CardImage
              src="/img/doctor-1.jpg"
              alt="Doctor-1"
              name="Dr. John Doe"
              specialist="Dentist"
            />
            <CardImage
              src="/img/doctor-2.jpg"
              alt="Doctor-2"
              name="Dr. John Doe"
              specialist="Dentist"
            />
            <CardImage
              src="/img/doctor-3.jpg"
              alt="Doctor-3"
              specialist="Dentist"
              name="Dr. John Doe"
            />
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
    </div>
  );
}
