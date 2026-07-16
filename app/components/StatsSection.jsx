"use client";

import { useEffect, useRef, useState } from "react";

export default function StatsSection() {

  const sectionRef = useRef(null);

  const [active, setActive] = useState(false);

  // COUNTS
  const [experience, setExperience] = useState(0);
  const [history, setHistory] = useState(0);
  const [employee, setEmployee] = useState(0);
  const [hours, setHours] = useState(0);

  //  SCROLL ANIMATION
  useEffect(() => {

    const observer = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {
            setActive(true);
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

  //  COUNTER
  useEffect(() => {

    if (!active) return;

    let exp = 0;
    let his = 0;
    let emp = 0;
    let hr = 0;

    const interval = setInterval(() => {

      if (exp < 3) {
        exp += 1;
        setExperience(exp);
      }

      if (his < 10) {
        his += 1;
        setHistory(his);
      }

      if (emp < 67) {
        emp += 1;
        setEmployee(emp);
      }

      if (hr < 9) {
        hr += 1;
        setHours(hr);
      }

      if (exp >= 3 && his >= 10 && emp >= 67 && hr >= 9) {
        clearInterval(interval);
      }

    }, 50);

    return () => clearInterval(interval);

  }, [active]);

  return (
    <section
      ref={sectionRef}
      className="bg-[#f7f9fc] py-28 overflow-hidden"
    >

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/*  LEFT CONTENT */}
          <div
            className={`
              transition-all duration-1000
              ${active
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-20"}
            `}
          >

            <h2 className="text-5xl font-bold text-[#1d1734] leading-tight mb-8">
              Spend your time growing your business
            </h2>

            <p className="text-gray-600 text-xl leading-10 mb-10">
              The making of WigWag. Exposing the secret behind the complex story
              behind the brand we all know and love.
            </p>

            <p className="text-gray-600 text-xl leading-10">
              Ready to solve problems and eager to apply new ideas. This is the
              brave territory where we come together, and it’s hard to get there
              if you’re not having fun.
            </p>

          </div>

          {/*  RIGHT CIRCLES */}
          <div className="relative min-h-[500px] flex justify-center items-center">

            {/*  CIRCLE 1 */}
            <div
              className={`relative md:absolute w-48 h-48 md:w-56 md:h-56 rounded-full bg-cyan-100 flex flex-col items-center justify-center shadow-xl md:left-0 md:top-32 transition-all duration-1000 delay-100

                ${active
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-50"}
              `}
            >

              <p className="text-lg text-[#1d1734] mb-3">
                Experience
              </p>

              <h2 className="text-5xl font-bold text-cyan-400">
                {experience}Y
              </h2>

            </div>

            {/*  CIRCLE 2 */}
            <div
              className={`relative md:absolute w-52 h-52 md:w-60 md:h-60 rounded-full bg-purple-100 flex flex-col items-center justify-center shadow-xl md:top-10 md:left-44 transition-all duration-1000 delay-300

                ${active
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-50"}
              `}
            >

              <p className="text-lg text-[#1d1734] mb-3">
                Work history
              </p>

              <h2 className="text-5xl font-bold text-purple-400">
                {history}k+
              </h2>

            </div>

            {/*  CIRCLE 3 */}
            <div
              className={`relative md:absolute w-48 h-48 md:w-56 md:h-56 rounded-full bg-pink-100 flex flex-col items-center justify-center shadow-xl md:bottom-10 md:right-28 transition-all duration-1000 delay-500

                ${active
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-50"}
              `}
            >

              <p className="text-lg text-[#1d1734] mb-3">
                Employee
              </p>

              <h2 className="text-5xl font-bold text-pink-500">
                {employee}
              </h2>

            </div>

            {/*  CIRCLE 4 */}
            <div
              className={`relative md:absolute w-48 h-48 md:w-56 md:h-56 rounded-full bg-green-100 flex flex-col items-center justify-center shadow-xl md:top-24 md:right-0 transition-all duration-1000 delay-700

                ${active
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-50"}
              `}
            >

              <p className="text-lg text-[#1d1734] mb-3">
                Project hours
              </p>

              <h2 className="text-5xl font-bold text-green-400">
                {hours}k+
              </h2>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}