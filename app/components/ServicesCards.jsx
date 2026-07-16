"use client";
import { useEffect, useRef } from "react";

export default function ServicesSection() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    cardsRef.current.forEach((el) => el && observer.observe(el));
  }, []);

  return (
    <section className="py-20 bg-white my-15">
      <div className="max-w-8xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/*  LEFT SIDE */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

          {/* CARD 1 */}
          <div
            ref={(el) => (cardsRef.current[0] = el)}
            className="card group opacity-0 translate-y-50 px-8 py-15 rounded-2xl bg-white relative overflow-hidden transition-all duration-500 shadow-xl"
          >
            <div className="circle small"></div>
            <div className="circle medium"></div>
            <div className="circle big"></div>
            {/* <span className="absolute inset-0 bg-gradient-to-br from-purple-500 to-purple-600 opacity-0 group-hover:opacity-100 transition duration-500"></span> */}
            <div className="text-center relative z-10">
              <img src="/assets/serviceimg/feature-icon-2.png" className="w-18 mb-4" />
              <h3 className="text-2xl font-semibold mb-3 text-black group-hover:text-white transition duration-300">Creative Branding</h3>
              <p className="text-gray-600 group-hover:text-white transition duration-300 leading-7">
                Our creativity is driven by data in an effort to give you the best possible result and position your brand for success.
              </p>
            </div>
             <div className="dott absolute z-10 rounded-full h-2 w-2 top-5 left-30"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 top-5 left-60"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 top-20 left-40"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 top-30 left-60"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 bottom-20 left-45"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 bottom-8 left-35"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 bottom-8 left-60"></div>
          </div>

          {/* CARD 2 (TOP RIGHT) */}
          <div
            ref={(el) => (cardsRef.current[1] = el)}
            className="card group opacity-0 translate-y-20 py-15 rounded-2xl bg-white sm:-translate-y-12 relative overflow-hidden transition-all duration-500 shadow-xl"
          >
            <div className="circle small"></div>
            <div className="circle medium"></div>
            <div className="circle big"></div>
            {/* <span className="absolute inset-0 bg-gradient-to-br from-purple-500 to-purple-600 opacity-0 group-hover:opacity-100 transition duration-500"></span> */}
            <div className="text-center relative z-10">
              <img src="/assets/serviceimg/feature-icon-4.png" className="w-18 mb-4 ms-5" />
              <h3 className="text-2xl font-semibold mb-3 text-black group-hover:text-white transition duration-300 px-3">Illustration & Animation</h3>
              <p className="text-gray-600 group-hover:text-white transition duration-300 leading-7 px-8">
                Our creativity is driven by data in an effort to give you the best possible result and position your brand for success.
              </p>
            </div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 top-5 left-30"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 top-5 left-60"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 top-20 left-40"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 top-30 left-60"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 bottom-20 left-45"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 bottom-8 left-35"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 bottom-8 left-60"></div>
          </div>

          {/*  CARD 3 (RIGHT BOTTOM - PURPLE) */}
          <div
            ref={(el) => (cardsRef.current[2] = el)}
            className="card group opacity-0 translate-y-20 sm:col-start-2 sm:mt-[-60px] rounded-2xl relative overflow-hidden transition-all duration-500 shadow-xl py-15 px-8"
          >
            <div className="circle small"></div>
            <div className="circle medium"></div>
            <div className="circle big"></div>
            {/* <span className="absolute inset-0 bg-gradient-to-br from-purple-500 to-purple-600 opacity-0 group-hover:opacity-100 transition duration-500"></span> */}
            <div className=" text-center relative z-10">

              <img src="/assets/serviceimg/feature-icon-3.png" className="w-18 mb-4" />

              <h3 className="text-2xl font-semibold mb-3 text-black group-hover:text-white transition duration-300">Mobile Application</h3>

              <p className="text-gray-600 group-hover:text-white transition duration-300 leading-7">
                Our creativity is driven by data in an effort to give you the best possible result and position your brand for success.
              </p>

            </div>
             <div className="dott absolute z-10 rounded-full h-2 w-2 top-5 left-30"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 top-5 left-60"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 top-20 left-40"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 top-30 left-60"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 bottom-20 left-45"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 bottom-8 left-35"></div>
            <div className="dott absolute z-10 rounded-full h-2 w-2 bottom-8 left-60"></div>
          </div>

        </div>

        {/*  RIGHT SIDE CONTENT */}
        <div>
          <h2 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
            What's on <br /> our minds
          </h2>

          <p className="text-gray-600 mb-8 max-w-xl text-lg">
            We build unique digital products that help brands grow, attract new
            customers, and reach new markets with outstanding graphic design
          </p>

          <button className="bg-blue-600 text-white px-8 py-3 rounded-full shadow-lg hover:bg-blue-700 transition font-semibold">
            INSIGHTS SERVICES
          </button>
        </div>

      </div>
    </section>
  );
}