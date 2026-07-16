"use client";

export default function Preloader() {

  return (

    <div className="fixed inset-0 z-[9999] bg-blue-700 flex items-center justify-center">

      {/*  SPINNER */}
      <div className="relative w-30 h-30">

        <div className="absolute inset-0 rounded-full border-4 border-t-red-500 border-b-sky-400 border-l-transparent border-r-transparent animate-spin"></div>
        <div><img src="/assets/img/logowhite.svg" alt="loading..." className="w-20 h-20 mx-auto mt-4" /></div>

        <div className="absolute inset-3 rounded-full border-4 border-t-green-400 border-b-yellow-200 border-l-transparent border-r-transparent animate-spin"></div>

      </div>

    </div>
  );
}