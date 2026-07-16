"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Testimonial() {
  const data = [
    {
      name: "Gokul",
      text: "Thanks to this institute, I gained skills that truly boosted my career	opportunities.",
      img: "/assets/img/Gokul.svg",
    },
    {
      name: "Priya",
      text: "The support team is fantastic-quick responses and always encouraging.",
      img: "/assets/img/Priya.svg",
    },
    {
      name: "Madhavan",
      text: "I highly recommend this institute to anyone serious about advancing their educationand skills.",
      img: "/assets/img/Madhavan.svg",
    },
    {
      name: "Darshan",
      text: "The courses here are well-structured and easy to follow, making learning enjoyableand effective.",
      img: "/assets/img/Darshan.svg",
    },
    {
      name: "Priyanka",
      text: "The instructors are knowledgeable and always ready to help whenever I had questions.",
      img: "/assets/img/Priyanka.svg",
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden bg-gradient-to-r from-blue-900 to-blue-500">

      {/*  FLOATING SHAPES */}
     {/*  Floating Diamonds */}
<div className="absolute inset-0 overflow-hidden pointer-events-none">

  {/* SMALL */}
  <span className="diamond small left-[10%] rounded-sm"></span>
  <span className="diamond small left-[80%] delay-2000 rounded-sm"></span>

  {/* MEDIUM */}
  <span className="diamond medium left-[20%] delay-1000 rounded-md"></span>
  <span className="diamond medium left-[70%] delay-3000 rounded-md"></span>
  <span className="diamond medium left-[90%] delay-2000 rounded-md"></span>

  {/* BIG */}
  <span className="diamond big left-[40%] delay-1000 rounded-lg"></span>
  <span className="diamond big left-[85%] delay-3000 rounded-lg"></span>

</div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/*  TITLE */}
        <p className="text-white/70 mb-2">Our Students Review</p>
        <h2 className="text-4xl text-white font-bold mb-10">
          What Our Students Are Say's
        </h2>

        <div className="flex justify-end gap-4 mb-10">

  {/* PREV */}
  <button
    className="
      testimonial-prev
      w-14 h-14
      rounded-full

      bg-white/10
      backdrop-blur-md

      border border-white/20

      text-white

      flex items-center justify-center

      transition-all duration-500

      hover:bg-white
      hover:text-blue-600
      hover:scale-110
      hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]
    "
  >
    <FiArrowLeft size={22} />
  </button>

  {/* NEXT */}
  <button
    className="
      testimonial-next
      w-14 h-14
      rounded-full

      bg-white/10
      backdrop-blur-md

      border border-white/20

      text-white

      flex items-center justify-center

      transition-all duration-500

      hover:bg-white
      hover:text-blue-600
      hover:scale-110
      hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]
    "
  >
    <FiArrowRight size={22} />
  </button>

</div>

        <Swiper
  modules={[Autoplay, Navigation, Pagination]}
  
  breakpoints={{
    0: { slidesPerView: 1 },
    640: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  }}

  centeredSlides={true}
  loop={true}
  spaceBetween={20}
  autoplay={{ delay: 3000 }}

  navigation={{
  prevEl: ".testimonial-prev",
  nextEl: ".testimonial-next",
}}

  pagination={{
    clickable: true,
    el: ".custom-pagination",   //  external dots
  }}
>
          {data.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="cards px-10 py-15 rounded-2xl text-center transition-all duration-300 border-white/50 border h-110">

                {/* IMAGE */}
                <div className="relative w-29 h-29 mx-auto mb-10">
                  <div className="absolute inset-0 border-2 border-black/20 rotate-45 rounded-xl">
                  <div className=" w-full h-full rounded-xl overflow-hidden rotate-[-45deg]">
                  <img
                    src={item.img}
                    className="w-full h-full rounded-xl object-cover"
                  />
                 
                  </div>

                  
                  </div>
                   {/*  RATING BADGE */}
                  <div className="absolute -right-5 top-11 bg-blue-600 text-white text-xs px-1 pt-2  rounded-full w-8 h-8 border">
                    5.00
                  </div>
                </div>

                <h3 className="text-2xl font-semibold mb-2">{item.name}</h3>
                <p className="text-md mb-4 leading-8">{item.text}</p>

                {/*  STARS */}
                <div className="text-yellow-400 text-xl">
                  ★★★★★
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="custom-pagination mt-10 flex justify-center"></div>

      </div>
    </section>
  );
}