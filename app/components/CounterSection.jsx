"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;

          let start = 0;
          const duration = 2000; // 2 sec
          const increment = target / (duration / 16);

          const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [target]);

  return (
    <h3 ref={ref} className="text-4xl font-bold text-black">
      {count}
      {suffix}
    </h3>
  );
}

export default function CounterSection() {
  return (
    <section className="py-20 bg-white">

      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* TITLE */}
        <h2 className="text-3xl font-bold mb-12 text-black">
          Trusted by <span className="text-blue-600">Companies</span> Achievements
        </h2>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-6">

          {/* CARD 1 */}
          <div className="relative p-10 border-2 border-dashed rounded-2xl">
            <div className="absolute -top-5 -left-4 transform  bg-blue-100 p-4 rounded-full w-17 h-17">
              <Image
                src="/assets/icons/people.svg"
                alt="mission"
                width={35}
                height={35}
              />
            </div>
            <Counter target={100} suffix="+" />
            <p className="text-gray-500 mt-2">Our Happy Students</p>
          </div>

          {/* CARD 2 */}
          <div className="relative p-10 border-2 border-dashed rounded-2xl">
            <div className="absolute -top-5 -left-4 transform  bg-blue-100 p-4 rounded-full w-17 h-17">
              <Image
                src="/assets/icons/expert.svg"
                alt="mission"
                width={35}
                height={35}
              />
            </div>
            <Counter target={26} suffix="+" />
            <p className="text-gray-500 mt-2">Expert Instructor</p>
          </div>

          {/* CARD 3 */}
          <div className="relative p-10 border-2 border-dashed rounded-2xl">
            <div className="absolute -top-5 -left-4 transform  bg-blue-100 p-4 rounded-full w-17 h-17">
              <Image
                src="/assets/icons/satisfaction.svg"
                alt="mission"
                width={35}
                height={35}
              />
            </div>
            <Counter target={98} suffix="%" />
            <p className="text-gray-500 mt-2">Satisfaction Rate</p>
          </div>

        </div>

      </div>
    </section>
  );
}