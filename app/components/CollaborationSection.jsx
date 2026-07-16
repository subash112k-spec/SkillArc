"use client";

import { IoMdCheckmark } from "react-icons/io";

export default function CollaborationSection({
  heading,
  cardTitle,
  para1,
  para2,
  buttonText = "Talk to our design team",
  showShape = true,
}) {

  return (
    <section className="relative mb-50">

      {/* MAIN BG */}
      <div className="relative py-28">

        <img
          src="/assets/serviceimg/cta-bg-3.png"
          className="absolute bg-center bg-no-repeat bg-cover md:h-[500px] h-full"
        />

        {/* LEFT BLOB */}
        <img
          src="/assets/serviceimg/cta-11.png"
          className="absolute left-0 top-40 hidden md:block md:w-[250px]"
        />

        {/* RIGHT BLOB */}
        <img
          src="/assets/serviceimg/cta-10.png"
          className="absolute right-0 top-40 hidden md:block md:w-[200px]"
        />

        <div className="max-w-8xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center relative z-10">

          {/* LEFT CONTENT */}
          <div>

            <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight mb-12 max-w-2xl mt-10 md:mt-0">
              {heading}
            </h2>

            {/* BUTTON */}
            <button className="group relative overflow-hidden rounded-lg px-10 py-4 font-semibold text-white shadow-2xl">

              <span className="absolute inset-0 bg-gradient-to-r from-pink-400 to-red-500 transition-all duration-1000 group-hover:translate-x-full"></span>

              <span className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 -translate-x-full transition-all duration-1000 group-hover:translate-x-0"></span>

              <span className="relative z-10 text-lg">
                {buttonText}
              </span>

            </button>

          </div>

          {/* RIGHT CARD */}
          <div className="relative md:top-80 md:-right-10 flex inset-0 md:justify-end">

            <div className="bg-white rounded-xl shadow-2xl p-10 md:p-14 max-w-lg w-full">

              <h3 className="text-3xl font-semibold text-[#ff4d5a] mb-7">
                {cardTitle}
              </h3>

              <p className="text-gray-500 text-lg leading-7 mb-5">
                {para1}
              </p>

              <p className="text-gray-500 text-lg leading-7 mb-10">
                {para2}
              </p>

              {/* LIST */}
              <div className="space-y-1">

                <div className="flex items-center gap-4">
                  <span className="text-red-500 text-xl">
                    <IoMdCheckmark />
                  </span>

                  <p className="text-gray-700 text-md">
                    Prospecting Toolkit
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-red-500 text-xl">
                    <IoMdCheckmark />
                  </span>

                  <p className="text-gray-700 text-md">
                    Mobile apps
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-red-500 text-xl">
                    <IoMdCheckmark />
                  </span>

                  <p className="text-gray-700 text-md">
                    VR, AR, IoT and Wearables
                  </p>
                </div>

              </div>

              <button className="bg-blue-600 text-white px-6 py-3 rounded-full shadow-md hover:bg-blue-700 transition text-lg mt-10 font-semibold">
                GET STARTED
              </button>

            </div>
          </div>

        </div>

        {/* BOTTOM SHAPE */}
        {showShape && (
          <div className="hidden md:flex absolute -bottom-30 left-20 gap-20">

            <img
              src="/assets/serviceimg/style-1.png"
              className="w-50 animate-pulse"
            />

          </div>
        )}

      </div>
    </section>
  );
}