"use client";
import { useEffect, useRef } from "react";
import { FaCrown } from "react-icons/fa6";

export default function HeroSection() {
  const itemsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show-item");
          }
        });
      },
      { threshold: 0.2 }
    );

    itemsRef.current.forEach((el) => el && observer.observe(el));
  }, []);

  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-8xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/*  LEFT CONTENT */}
        <div>

          {/* small label */}
          <div className="mb-4">
            <div className="relative ">
              <img
      src="/assets/serviceimg/icon-3.png"
      className="absolute -top-5 -left-2 w-30"
    />
    <div className="w-10 relative z-10 text-4xl mb-6 ms-8 text-pink-400"><FaCrown /></div>
            </div>
            <p className="font-semibold text-2xl  bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent animate-pulse">
              Get connected with Skillarc
            </p>
          </div>

          {/* heading */}
          <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
            Building engaging digital Experiences
          </h1>

          {/* desc */}
          <p className="text-gray-600 mb-10 max-w-xl">
            We’re on a mission to start a conversation with your customers in this fast connected world. Let’s discover, build and grow your digital business.
          </p>

          {/*  POINTS */}
          <div className="grid md:grid-cols-2 gap-8">

            {/* ITEM 1 */}
            <div
              ref={(el) => (itemsRef.current[0] = el)}
              className="item opacity-0 -translate-x-0 transition-all duration-700"
            >
              <h4 className="font-semibold mb-2 text-black text-xl hover:text-purple-500"><a href="#">Strategy</a></h4>
              <p className="text-gray-600 text-md">
                Brand strategy Communications strategy Content and social strategy
              </p>
            </div>

            {/* ITEM 2 */}
            <div
              ref={(el) => (itemsRef.current[1] = el)}
              className="item opacity-0 translate-x-0 transition-all duration-700 md:translate-x-20"
            >
              <h4 className="font-semibold mb-2 text-black text-xl hover:text-purple-500"><a href="#">Brand design</a></h4>
              <p className="text-gray-600 text-md">
                Brand design Digital/web design Communication design
              </p>
            </div>

            {/* ITEM 3 */}
            <div
              ref={(el) => (itemsRef.current[2] = el)}
              className="item opacity-0 -translate-x-0 transition-all duration-700"
            >
              <h4 className="font-semibold mb-2 text-black text-xl hover:text-purple-500"><a href="#">Illustration</a></h4>
              <p className="text-gray-600 text-md">
                3D rendering Film and photography Post-production
              </p>
            </div>

            {/* ITEM 4 */}
            <div
              ref={(el) => (itemsRef.current[3] = el)}
              className="item opacity-0 translate-x-0 transition-all duration-700 md:translate-x-20"
            >
              <h4 className="font-semibold mb-2 text-black text-xl hover:text-purple-500"><a href="#">Influencer recruitment</a></h4>
              <p className="text-gray-600 text-md">
                Influencer recruitment Influencer activations Social community
              </p>
            </div>

          </div>
        </div>

        {/*  RIGHT IMAGE */}
        <div className="relative flex justify-center">
          <img
            src="/assets/serviceimg/about-4.png"
            className="w-[400px] animate-float"
          />
        </div>

      </div>
    </section>
  );
}