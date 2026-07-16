"use client";

import { FaPaintBrush, FaGem, FaAndroid } from "react-icons/fa";

export default function ThinkingSection() {
  return (
    <section className="bg-[#f7f9fc] py-24 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6">

        {/*  MAIN GRID */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">

          {/* LEFT SIDE */}
          <div className="flex flex-col gap-8">

            {/* CONTENT */}
            <div className="max-w-md mb-[68px]">

              <h2 className="text-5xl font-semibold text-[#1d1734] leading-tight mb-8">
                We motivate people <br /> to think
              </h2>

              <p className="text-gray-600 text-lg leading-10">
               We build unique digital products that help brands grow, attract new customers, and reach new markets with outstanding graphic design 
              </p>

            </div>

            {/*  BOTTOM CARD */}
            <div className="card group show bg-white rounded-3xl p-12 shadow-sm hover:shadow-xl transition-all duration-500 relative overflow-hidden group-hover opacity-0">
                <div className="circle small"></div>
            <div className="circle medium"></div>
            <div className="circle big"></div>

              {/* ICON */}
              <div className="relative mb-10">

                {/* BG SHAPE */}
                <div className="absolute left-5 -top-4 w-16 h-16 bg-purple-200 group-hover:hidden rotate-45 rounded-2xl opacity-60"></div>

                {/* ICON BOX */}
                <div className="relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-700 to-fuchsia-500 flex items-center justify-center text-white text-2xl">
                  <FaPaintBrush />
                </div>

              </div>
              <div className="z-10 relative">

              {/* TITLE */}
              <h3 className="text-2xl font-bold text-[#1d1734] mb-6 group-hover:text-white transition duration-300">
                Digital Communication
              </h3>

              {/* DESC */}
              <p className="text-gray-600 text-md leading-10 group-hover:text-white transition duration-300">
                We keep things straightforward, using simplicity to create
                powerful brands, and our unique creative vision to create
                campaigns
              </p>
              </div>
              <div className="dott absolute z-10 rounded-full h-2 w-2 top-5 right-40"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 top-5 left-60"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 top-20 left-80"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 top-30 right-20"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 bottom-20 right-35"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 bottom-8 right-60"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 bottom-8 right-10"></div>

            </div>

          </div>

          {/*  RIGHT SIDE */}
          <div className="flex flex-col gap-8">

            {/* CARD 1 */}
            <div className="card group show bg-white rounded-3xl p-12 shadow-sm hover:shadow-xl transition duration-500 overflow-hidden group-hover opacity-0 relative">
            <div className="circle small"></div>
            <div className="circle medium"></div>
            <div className="circle big"></div>

              {/* ICON */}
              <div className="relative mb-10">

                <div className="absolute left-5 -top-4 w-16 h-16 bg-purple-200 rotate-45 rounded-2xl opacity-60 group-hover:hidden"></div>

                <div className="relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-700 to-fuchsia-500 flex items-center justify-center text-white text-2xl">
                  <FaAndroid />
                </div>

              </div>
              <div className="z-10 relative">

              {/* TITLE */}
              <h3 className="text-2xl font-bold text-[#1d1734] mb-6 group-hover:text-white transition duration-300">
                Creative Branding
              </h3>

              {/* DESC */}
              <p className="text-gray-600 text-md leading-10 group-hover:text-white transition duration-300">
                Our creativity is driven by data in an effort to give you
                the best possible result and position your brand for success.
              </p>
              </div>
              <div className="dott absolute z-10 rounded-full h-2 w-2 top-5 right-40"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 top-5 left-60"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 top-20 left-80"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 top-30 right-20"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 bottom-20 right-35"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 bottom-8 right-60"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 bottom-8 right-10"></div>

            </div>

            {/* CARD 2 */}
            <div className="card group show bg-white rounded-3xl p-12 shadow-sm hover:shadow-xl transition duration-500 overflow-hidden group-hover opacity-0 relative">
              <div className="circle small"></div>
            <div className="circle medium"></div>
            <div className="circle big"></div>

              {/* ICON */}
              <div className="relative mb-10">

                <div className="absolute left-5 -top-4 w-16 h-16 bg-purple-200 rotate-45 rounded-2xl opacity-60 group-hover:hidden"></div>

                <div className="relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-700 to-fuchsia-500 flex items-center justify-center text-white text-2xl">
                  <FaGem />
                </div>

              </div>
              <div className="z-10 relative">

              {/* TITLE */}
              <h3 className="text-2xl font-bold text-[#1d1734] mb-6 group-hover:text-white transition duration-300">
                Mobile apps
              </h3>

              {/* DESC */}
              <p className="text-gray-600 text-md leading-10 group-hover:text-white transition duration-300">
                We’re an international branding & communications agency.
                We've grown from a local business to a global partner.
              </p>
              </div>
              <div className="dott absolute z-10 rounded-full h-2 w-2 top-5 right-40"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 top-5 left-60"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 top-20 left-80"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 top-30 right-20"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 bottom-20 right-35"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 bottom-8 right-60"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 bottom-8 right-10"></div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}