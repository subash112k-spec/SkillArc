"use client";

import { CgCloseR } from "react-icons/cg";
import Button from "./slide.button";

export default function Modal({
  open,
  setOpen,
  logo,
  image,
  title,
  desc,
  buttonText = "Download PDF",
  onButtonClick,
}) {

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      {/*  Modal Box */}
      <div className="bg-white rounded-2xl p-8 w-[90%] max-w-2xl text-center relative animate-slideDown">

        {/*  Close */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-4 right-4 text-2xl text-blue-600"
        >
          <CgCloseR />
        </button>

        {/*  Logo */}
        {logo && (
          <img
            src={logo}
            alt="logo"
            className="mx-auto w-20 mb-4"
          />
        )}

        {/*  Image */}
        {image && (
          <img
            src={image}
            alt="modal"
            className="mx-auto mb-4"
          />
        )}

        {/*  Title */}
        <h2 className="text-2xl font-bold mb-2 text-black">
          {title}
        </h2>

        {/*  Desc */}
        <p className="text-gray-600 mb-6">
          {desc}
        </p>

        {/*  Button */}
        <Button
          text={buttonText}
          onClick={onButtonClick}
        />

      </div>

    </div>
  );
}