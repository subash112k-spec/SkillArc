"use client";

import { useEffect, useRef } from "react";
import { FaCompass } from "react-icons/fa";

export default function CreativeSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="creative-section relative overflow-hidden bg-[#f7f9fc] py-24"
    >

      {/*  BG SHAPE */}
      <img
        src="/assets/serviceimg/cloud-icon-4.png"
        className="absolute left-0 top-20 w-[500px] opacity-90 -z-0"
      />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">

        {/* LEFT SIDE IMAGE */}
        <div className="relative flex justify-start">

          <img
            src="/assets/serviceimg/creative-img-3.png"
            className="main-image w-full max-w-[400px]"
          />

        </div>

        {/* RIGHT SIDE CONTENT */}
        <div className="mx-auto px-6">

          {/* TOP ICON */}
          <div className="relative ">
                       <img
               src="/assets/serviceimg/icon-3.png"
               className="absolute -top-5 -left-2 w-30"
             />
             <div className="w-10 relative z-10 text-4xl mb-6 ms-8 text-pink-400"><FaCompass /></div>
                     </div>

          {/* HEADING */}
          <h2 className="text-5xl md:text-6xl font-bold text-[#1d1734] leading-tight mb-8">
            Good design isn’t enough
          </h2>

          {/* CONTENT */}
          <p className="text-gray-600 text-xl leading-9 max-w-lg mb-10">
            Creative Labs is a startup incubator focused on innovation and
            technology
          </p>

          {/* BUTTON */}
          <button className="bg-blue-600 text-white px-6 py-3 rounded-full shadow-md hover:bg-blue-700 transition text-lg mt-10 font-semibold">
            MORE ASSIGNMENT
          </button>

          {/*  BOTTOM FLOATING SHAPES */}
          <div className="zoom-shapes mt-24 relative hidden md:block">

            <img
              src="/assets/serviceimg/style-1.png"
              className=" absolute -bottom-5 right-0 opacity-80"
            />

            

          </div>

        </div>
      </div>
    </section>
  );
}