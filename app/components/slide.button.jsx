"use client";

export default function Button({ text, onClick }) {
  return (
        <button onClick={onClick} className="relative overflow-hidden bg-blue-600 text-white px-8 py-3 rounded-full group border border-blue-600 font-semibold">
  
  <span className="relative z-10 group-hover:text-blue-600 duration-900 transition-colors">{text}</span>

  <span className="absolute left-0 top-0 w-0 h-full bg-white transition-all duration-800 group-hover:w-full hover:text-blue-600"></span>

</button>
  );
}