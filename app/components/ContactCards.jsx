"use client";

import { HiOutlineHome } from "react-icons/hi";
import { HiOutlineEnvelope } from "react-icons/hi2";
import { FiPhoneCall } from "react-icons/fi";

export default function ContactCards() {

  const cards = [
    {
      icon: <HiOutlineHome />,
      title: "Address",
      content: "Karkad road, Suchindram, Tamil Nadu 603202",
    },

    {
      icon: <HiOutlineEnvelope />,
      title: "Email Address",
      content: "info@skillarc.net",
    },

    {
      icon: <FiPhoneCall />,
      title: "Office phone number",
      content: "Free +91 9363537240",
    },
  ];

  return (
    <section className="py-24 bg-[#f7f9fc]">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-20 md:gap-10">

          {cards.map((card, index) => (

            <div
              key={index}
              className="group relative bg-white shadow-lg rounded-xl pt-28 pb-14 px-10 text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >

              {/* ICON BOX */}
              <div className="absolute -top-15 left-1/2 -translate-x-1/2 [perspective:1000px]">

                <div className="w-28 h-28 rounded-full bg-white shadow-xl flex items-center justify-center transition-all duration-700 [transform-style:preserve-3d] group-hover:bg-purple-400 group-hover:[transform:rotateY(180deg)]">

                  {/* ICON */}
                  <span className="inline-block text-4xl text-gray-400 transition-all duration-700 group-hover:text-white ">

                    {card.icon}

                  </span>

                </div>

              </div>

              {/* CONTENT */}
              <h3 className="text-xl font-semibold text-[#1d1734] mb-6">
                {card.title}
              </h3>

              <p className="text-gray-500 text-lg leading-9">
                {card.content}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}