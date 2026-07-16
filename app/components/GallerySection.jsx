"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

export default function OfficeGallery() {

  const images = [
    "/assets/about-img/portfolio-80.jpg",
    "/assets/about-img/portfolio-81.jpg",
    "/assets/about-img/portfolio-82.jpg",
    "/assets/about-img/portfolio-83.jpg",
    "/assets/about-img/portfolio-81.jpg",
  ];

  return (
    <section className="py-24 bg-[#f7f9fc] overflow-hidden">

      <div className="max-w-8xl mx-auto">

        {/* HEADING */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-[#1d1734]">
            There are some picture of our office
          </h2>
        </div>

        {/* SWIPER */}
        <Swiper
          modules={[Autoplay]}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          loop={true}
          speed={1200}
          spaceBetween={10}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            640: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 4,
            },
          }}
        >

          {images.map((img, index) => (
            <SwiperSlide key={index}>

              <div className="group overflow-hidden relative">

                <img
                  src={img}
                  className="w-full h-[350px] object-cover transition-all duration-700 group-hover:scale-110"
                />

                {/* DARK OVERLAY */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-all duration-700"></div>

              </div>

            </SwiperSlide>
          ))}

        </Swiper>

      </div>
    </section>
  );
}