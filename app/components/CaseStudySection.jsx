"use client";

import { useState } from "react";
import Modal from "./Modal";


export default function CaseStudySection({
  logo,
  image,
  title,
  content,
  bgColor = "#dff4fb",
}) {
  const [open, setOpen] = useState(false);

  return (
    <section className="bg-[#f7f9fc] py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">

        {/* MAIN CARD */}
        <div className="grid lg:grid-cols-2 rounded-[10px] overflow-hidden shadow-xl">

          {/* LEFT SIDE */}
          <div
            className="p-10 md:p-16 relative"
            style={{ backgroundColor: bgColor }}
          >

            {/* SMALL TOP BAR */}
            <div className="absolute left-0 top-14 w-3 h-28 bg-blue-500"></div>

            {/* LOGO */}
            <img
              src={logo}
              className="w-56 mb-16"
            />

            {/* HEADING */}
            <h2 className="text-3xl md:text-2xl font-bold text-[#111] mb-8">
              {title}
            </h2>

            {/* CONTENT */}
            <p className="text-gray-700 text-lg leading-10 max-w-xl mb-12">
              {content}
            </p>

            {/* BUTTON */}
            <button className="group relative overflow-hidden border-2 border-blue-500 rounded-lg px-10 py-5 font-semibold text-blue-600 text-xl"  onClick={() => setOpen(true)}>

              {/* BG SLIDE */}
              <span className="absolute inset-0 bg-blue-500 -translate-x-full transition-transform duration-500 group-hover:translate-x-0"></span>

              {/* TEXT */}
              <span className="relative z-10 group-hover:text-white transition duration-500">
                View Full Pages
              </span>

            </button>

          </div>

          {/* RIGHT SIDE */}
          <div className="bg-white relative flex justify-center items-center p-10 md:p-16 overflow-hidden">

            <img
              src={image}
              className="relative z-10 w-full max-w-md hover:scale-105 transition duration-700"
            />

          </div>

        </div>
      </div>
      <Modal
  open={open}
  setOpen={setOpen}
  logo="/assets/img/logo.png"
  image="/assets/img/course-popup.svg"
  title="Project Details"
  desc="Thank you for visiting this project. You can explore more details and full pages from here."
  buttonText="Download PDF"
/>
    </section>
    
  );
}