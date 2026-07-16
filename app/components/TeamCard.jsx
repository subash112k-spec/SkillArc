"use client";
import { BiSolidUserPlus } from "react-icons/bi";

export default function TeamCard({ name, role, image, socials }) {
  return (
    <div className="group bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-xl transition duration-300">

      <div className="relative w-40 h-40 mx-auto mb-4 overflow-hidden">

        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover rounded-xl"
        />

        {/*  PLUS */}
        <div className="absolute bottom-2 right-2 w-7 h-7 bg-blue-600 text-white flex items-center justify-center rounded-full transition-all duration-300 group-hover:translate-x-10 group-hover:opacity-0">
          <BiSolidUserPlus />
        </div>

        {/*  SOCIAL ICONS */}
        <div className="absolute bottom-2 left-2 flex gap-2  transform -translate-x-20 opacity-0  transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">

          {socials.map((item, i) => (
            <a
              key={i}
              href={item.link}
              target="_blank"
              className={`w-7 h-7 flex items-center justify-center rounded-full text-white ${item.bg}`}
            >
              {item.icon}
            </a>
          ))}

        </div>

      </div>

      <h3 className="font-semibold text-2xl text-black">{name}</h3>
      <p className="text-blue-500 text-sm font-semibold">{role}</p>

    </div>
  );
}