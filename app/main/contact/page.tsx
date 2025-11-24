export default function Page() {
  return (
    <div>
      <div className="relative bg-[url('/bg/main.png')] bg-cover bg-center text-white px-6 py-20 md:py-25 lg:py-30">
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative container mx-auto sm:px-5 md:px-10 lg:px-15">
          <h1 className="font-semibold text-4xl md:text-5xl mt-3">
            Contact Us
          </h1>
        </div>
      </div>
      <section className="px-6">
        <div className="container mx-auto sm:px-5 md:px-10 lg:px-15 mt-15 flex flex-col w-full">
          <h1 className="text-3xl font-medium">Reach Us</h1>
          <div className="flex flex-wrap items-center gap-5">
            <div className="mt-5 flex flex-col w-full max-w-[300px]">
              <label htmlFor="name" className="font-medium">
                Your name
              </label>
              <input
                suppressHydrationWarning
                id="name"
                className="w-full outline-none border border-gray-300 p-2 rounded-md"
                placeholder="yourname"
              />
            </div>
            <div className="mt-5 flex flex-col w-full max-w-[300px]">
              <label htmlFor="name" className="font-medium">
                Your email
              </label>
              <input
                suppressHydrationWarning
                id="name"
                className="w-full outline-none border border-gray-300 p-2 rounded-md"
                placeholder="email@example.com"
              />
            </div>
          </div>
          <div className="mt-5 flex flex-col w-full max-w-[300px]">
            <label htmlFor="name" className="font-medium">
              Subject
            </label>
            <input
              suppressHydrationWarning
              id="name"
              className="w-full outline-none border border-gray-300 p-2 rounded-md"
              placeholder="subject"
            />
          </div>
          <div className="mt-5 flex flex-col w-full max-w-[620px]">
            <label htmlFor="name" className="font-medium">
              Message
            </label>
            <textarea
              suppressHydrationWarning
              id="name"
              className="w-full outline-none border border-gray-300 p-2 rounded-md"
              placeholder="message"
            />
          </div>
          <div>
            <button
              suppressHydrationWarning
              className="px-8 py-2 bg-teal-400 hover:bg-teal-500 focus:bg-teal-500 text-white rounded-sm font-medium cursor-pointer mt-5 transition duration-300"
            >
              Send
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
