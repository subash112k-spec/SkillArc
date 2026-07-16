"use client";

import { useEffect, useRef, useState } from "react";

export default function GrowthSection() {
  const sectionRef = useRef(null);

  const [startCount, setStartCount] = useState(false);

  const [agency, setAgency] = useState(0);
  const [history, setHistory] = useState(0);
  const [success, setSuccess] = useState(0);

  // SCROLL ANIMATION
 useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          setStartCount(true);
        }
      });
    },
    { threshold: 0.3 }
  );

  if (sectionRef.current) {
    observer.observe(sectionRef.current);
  }

  return () => observer.disconnect();
}, []);

  // COUNTER
  useEffect(() => {
    if (!startCount) return;

    let a = 0;
    let h = 0;
    let s = 0;

    const interval = setInterval(() => {
      if (a < 20) {
        a += 1;
        setAgency(a);
      }

      if (h < 10) {
        h += 1;
        setHistory(h);
      }

      if (s < 99) {
        s += 1;
        setSuccess(s);
      }

      if (a >= 20 && h >= 10 && s >= 99) {
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [startCount]);

  return (
    <section
      ref={sectionRef}
      className="stats-section py-28 bg-[#f7f9fc] overflow-hidden"
    >
      <div className="max-w-8xl mx-auto px-6">

        {/* TOP CONTENT */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h2 className="text-5xl font-bold text-[#1d1734] leading-tight mb-6">
            Spend your time growing your business
          </h2>

          <p className="text-gray-500 text-lg leading-8">
            The making of WigWag. Exposing the secret behind the complex story
            behind the brand we all know and love.
          </p>
        </div>

        {/* BOTTOM CONTENT */}
        <div className="grid lg:grid-cols-2 gap-20">

          {/* LEFT SIDE */}
          <div className="slide-left opacity-0">
            <img
              src="/assets/serviceimg/icon-4.png"
              className="w-96 mb-10"
            />

            <h3 className="text-3xl font-semibold text-[#1d1734] leading-tight">
              Designed to help your <br />team collaborate better
            </h3>
          </div>

          {/* RIGHT SIDE CIRCLES */}
          <div className="relative min-h-[500px] flex flex-col md:block items-center gap-6">

            {/* CIRCLE 1 */}
            <div className="circle-item circle1 shadow-xl shadow-gray-300/30 relative md:absolute top-0 md:top-20 left-0">
              <p className="text-xl font-medium text-[#1d1734] mb-3">
                Agency Result
              </p>

              <h2 className="text-6xl font-bold text-cyan-400">
                {agency}k
              </h2>
            </div>

            {/* CIRCLE 2 */}
            <div className="circle-item circle2 shadow-xl shadow-gray-300/30 relative md:absolute top-0 md:top-0 left-0 md:left-60">
              <p className="text-xl font-medium text-[#1d1734] mb-3">
                Work history
              </p>

              <h2 className="text-6xl font-bold text-purple-400">
                {history}k
              </h2>
            </div>

            {/* CIRCLE 3 */}
            <div className="circle-item circle3 shadow-xl shadow-gray-300/30 relative md:absolute top-0 md:top-20 right-0">
              <p className="text-xl font-medium text-[#1d1734] mb-3">
                Success Rate
              </p>

              <h2 className="text-6xl font-bold text-pink-500">
                {success}%
              </h2>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}