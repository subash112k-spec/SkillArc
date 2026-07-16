"use client";
import { RxLinkedinLogo } from "react-icons/rx";
import { FaSquareInstagram } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-r from-blue-800 to-blue-600 text-white overflow-hidden">

      {/* FLOATING SHAPES */}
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

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-6 gap-10">

        {/*  LEFT */}
        <div className="md:col-span-2">
          <img src="/assets/img/logowhite.svg" className="w-16 mb-4" />

          <p className="text-md leading-8 text-white">
          We provide career-focused IT jobs, international job opportunities, and online learning programs designed to build in-demand skills. we help individuals upskill, gain global exposure, and move forward with confidence in today’s competitive job market. 
          </p>

          <p className="mt-6 font-semibold text-lg">Follow Us On :</p>

          <div className="flex gap-4 mt-4">
            <a href="#" className="w-10 h-10 bg-white text-blue-600 flex items-center justify-center rounded-lg hover:scale-110 transition text-2xl">
              <FaSquareInstagram />
            </a>
            <a href="#" className="w-10 h-10 bg-white text-blue-600 flex items-center justify-center rounded-lg hover:scale-110 transition text-2xl">
              <RxLinkedinLogo />
            </a>
          </div>
        </div>

        {/* USEFUL LINKS */}
        <div>
          <h3 className="font-bold text-xl mb-4">Useful Links</h3>
          <ul className="space-y-4 text-white">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="#">Courses</a></li>
            <li><a href="#">Categories</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/*  RESOURCES */}
        <div>
          <h3 className="font-bold text-xl mb-4">Resources</h3>
          <ul className="space-y-4 text-white">
            <li>Community</li>
            <li>Support</li>
            <li>Video Guides</li>
            <li>Terms and Conditions</li>
            <li>Blog</li>
            <li>Security</li>
          </ul>
        </div>

        {/*  CONTACT */}
        <div className="md:col-span-2"> 
          <h3 className="font-bold text-xl mb-4">Contact Us</h3>

          <p className="text-white mb-3">
             Karkad road, Suchindram, Nagercoil - 629704
          </p>

          <p className="text-white mb-3">
             +91 9363537240
          </p>

          <p className="text-white">
            info@skillarc.net
          </p>
        </div>

      </div>

      {/*  BOTTOM */}
      <div className="border-t border-white/20 text-center py-4 text-white/100 text-md">
        Copyright © 2026 Skillarc. All rights reserved.
      </div>

    </footer>
  );
}