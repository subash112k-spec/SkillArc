"use client";

import { useState } from "react";
import { FaPlay } from "react-icons/fa";
import { CgClose } from "react-icons/cg";

export default function VideoSection() {

  const [open, setOpen] = useState(false);

  return (
    <>
      {/*  SECTION */}
      <section className="bg-[#f7f9fc] py-32 overflow-hidden">

        <div className="max-w-5xl mx-auto px-6 text-center">

          {/*  PLAY BUTTON */}
          <div onClick={() => setOpen(true)} className="relative flex w-23 h-23 items-center justify-center mx-auto mb-16">
  <div className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-100 opacity-75"></div>
  <div className="relative inline-flex w-23 h-23 rounded-full bg-red-500"><button
            
            className=""
          >
            <FaPlay className="text-white text-2xl ml-9" />
          </button></div>
</div>
          
          
          

          {/*  TEXT */}
          <h2 className="text-xl md:text-3xl font-semibold text-[#1d1734] leading-tight w-4xl text-center mx-auto">

            <span className="text-purple-500">
              Skillarc
            </span>

            {" "}is a startup incubator focused on innovation and technology

          </h2>

        </div>
      </section>

      {/* VIDEO POPUP */}
      {open && (

        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center px-4">

          {/*  CLOSE BUTTON */}
          <button
            onClick={() => setOpen(false)}
            className="absolute top-6 right-6 text-white text-2xl hover:rotate-90 transition duration-300"
          >
            <CgClose />
          </button>

          {/*  VIDEO */}
          <div className="w-full max-w-2xl aspect-video rounded-2xl overflow-hidden shadow-2xl">

            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="YouTube video"
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>

          </div>

        </div>
      )}
    </>
  );
}