"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { SlMenu } from "react-icons/sl";
import { RiCloseLargeFill } from "react-icons/ri";
import { usePathname } from "next/navigation";
import { HiOutlineSquaresPlus } from "react-icons/hi2";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState("Services");
  const pathname = usePathname();

  return (
    <header className="bg-white shadow-md fixed top-0 w-full z-50">
      <div className="flex justify-between items-center px-6 py-4">
        
        {/*  Logo */}
        <Link href="/">
          <Image
            src="/assets/img/logo.svg"
            alt="logo"
            width={200}
            height={200}
            className="h-auto"
          />
        </Link>

        {/*  Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6 text-black text-md font-semibold">
           <Link
    href="/"
    className={`transition duration-300 hover:text-blue-600 ${
      pathname === "/" ? "text-blue-600" : "text-black"
    }`}
  >
    Home
  </Link>

  <Link
    href="/ourservices"
    className={`transition duration-300 hover:text-blue-600 ${
      pathname === "/ourservices" ? "text-blue-600" : "text-black"
    }`}
  >
    Our Services
  </Link>

  <Link
    href="/project"
    className={`transition duration-300 hover:text-blue-600 ${
      pathname === "/project" ? "text-blue-600" : "text-black"
    }`}
  >
    Our Projects
  </Link>

  <Link
    href="/about"
    className={`transition duration-300 hover:text-blue-600 ${
      pathname === "/about" ? "text-blue-600" : "text-black"
    }`}
  >
    About Us
  </Link>

  <Link
    href="/contact"
    className={`transition duration-300 hover:text-blue-600 ${
      pathname === "/contact" ? "text-blue-600" : "text-black"
    }`}
  >
    Contact
  </Link>

  <Link
    href="/team"
    className={`transition duration-300 hover:text-blue-600 ${
      pathname === "/team" ? "text-blue-600" : "text-black"
    }`}
  >
    Team Members
  </Link>

  <Link
    href="/Certificate"
    className={`transition duration-300 hover:text-blue-600 ${
      pathname === "/Certificate" ? "text-blue-600" : "text-black"
    }`}
  >
    Verify Certificate
  </Link>
  <div className="relative">

     <span className="absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none text-xl">

    <HiOutlineSquaresPlus />

  </span>
          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            className="
            appearance-none
    px-8 py-2 
    rounded-full
    border border-gray-300
    outline-none
    cursor-pointer

    transition-all duration-300

    hover:border-blue-500
    hover:text-blue-600

    focus:border-blue-500
    focus:text-blue-600
  "
          >
              <option value={selected}>Category</option>
              <option>Full Stack</option>
              <option>UI/UX</option>
              <option>Salesforce</option>
              <option>Wordpress</option>
              <option>React</option>
              <option>Java</option>
              <option>PHP</option>
              <option>Python</option>

          </select>
          </div>
        </nav>

        {/*  Mobile Button */}
        <button
          className="md:hidden text-black text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <RiCloseLargeFill /> : <SlMenu />}
        </button>
      </div>

      {/*  Mobile Menu with Animation */}
      <div
        className={`md:hidden bg-white text-black flex flex-col items-center gap-4 overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-100 py-4" : "max-h-0"
        }`}
      >
        <Link href="/">Home</Link>
          <Link href="/ourservices">Our Services</Link>
          <Link href="/project">Our Projects</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/team">Team Members</Link>
          <Link href="/Certificate">Verify Certificate</Link>
         <select
          className="border px-2 py-1 rounded"
        >
          <option>Full Stack</option>
          <option>UI/UX</option>
          <option>Salesforce</option>
          <option>Wordpress</option>
          <option>React</option>
          <option>Java</option>
          <option>PHP</option>
          <option>Python</option>
        </select>
      </div>
    </header>
  );
}