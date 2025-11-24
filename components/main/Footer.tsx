export default function Footer() {
  return (
    <footer className="bg-slate-800 px-6 py-10">
      <div className="flex justify-center items-center mx-auto container flex-col">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <div className="flex flex-col">
            <div className="text-lg font-medium text-white">
              Healthcare System
            </div>
            <hr className="border-t border-gray-600 my-5" />
            <div className="text-gray-300">
              lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </div>
          </div>
          <div className="flex flex-col">
            <div className="text-lg font-medium text-white">
              Our Departments
            </div>
            <hr className="border-t border-gray-600 my-5" />
            <div className="text-gray-300 grid grid-cols-2 gap-2">
              {[
                "Cardiology",
                "Dermatology",
                "Emergency",
                "Gynecology",
                "Internal Medicine",
                "Neurology",
                "Obstetrics and Gynecology",
                "Orthopedics",
                "Pediatrics",
                "Psychiatry",
                "Radiology",
                "Surgery",
              ].map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="hover:text-teal-400 focus:text-teal-400 transition duration-300"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-col">
            <div className="text-lg font-medium text-white">
              We're Available
            </div>
            <hr className="border-t border-gray-600 my-5" />
            <div className="text-gray-300 flex flex-col gap-3">
              <p>Monday - Friday: 9:00 AM - 5:00 PM</p>
              <p>Saturday: 10:00 AM - 2:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
          </div>
        </div>
        <hr className="border-t border-gray-600 my-10 w-full" />
        <div className="text-gray-300 text-center">
          &copy; {new Date().getFullYear()} Healthcare System. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
