"use client";
import { useState } from "react";
import { FaPlay } from "react-icons/fa6";
import ServicesCards from "../components/ServicesCards";
import ServicesBuilding from "../components/ServicesBuilding";
import GrowthSection from "../components/GrowthSection";
import CreativeSection from "../components/CreativeSection";
import CollaborationSection from "../components/CollaborationSection";

export default function Services() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white">
    <section className="bg-white py-20 overflow-hidden relative mt-15">

      <div className="max-w-8xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/*LEFT SIDE */}
        <div>
          {/* PLAY BUTTON */}
          <div
            onClick={() => setOpen(true)}
            className="w-18 h-18 flex items-center justify-center rounded-full bg-gradient-to-r from-pink-400 to-purple-500 cursor-pointer mb-6 shadow-lg text-xl"
          >
            <FaPlay />
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-black">
            Creative, strategic <br /> digital agency
          </h1>

          <p className="text-gray-600 mb-6 text-xl">
            Get connected with the people who value what you value
          </p>

          <button className="bg-blue-600 text-white px-6 py-3 rounded-full shadow-md hover:bg-blue-700 transition text-lg mt-10 font-semibold">
            SEE OUR APPROACH
          </button>
        </div>

        {/*RIGHT SIDE IMAGE */}
        <div className="relative flex justify-center">
          <img
            src="/assets/serviceimg/banner-img-10.png"
            className="w-[80%] animate-float"
          />
        </div>

      </div>

      {/*VIDEO MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl overflow-hidden relative w-[90%] md:w-[600px]">

            {/* CLOSE */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-2 right-3 text-black text-xl"
            >
              ✕
            </button>

            {/* VIDEO */}
            <iframe
              width="100%"
              height="350"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="video"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
     

    </section>
     <ServicesCards />
      <ServicesBuilding />
      <GrowthSection />
      <CreativeSection />
      <CollaborationSection
  heading="Our modern and creative studio offers the perfect place to collaborate on your project with our team"

  cardTitle="Get Started Today"

  para1="Challenging work stimulates us. Building engaging digital experiences using the latest trends."

  para2="Building brands on the web Business runs on data."

  buttonText="Talk to our design team"

  showShape={true}
/>
      <div className="max-w-8xl mx-auto px-6 md:py-50 py-20">
        <h1 className="text-4xl font-medium text-red-500">Get Subscribed Now!</h1>
        <p className="text-gray-600 mt-4">
          The latest Skillarc news, articles, and resources, sent straight to your inbox every month.
        </p>
        <div className="my-5">
          <form>
            <div className="gruop-input flex flex-col md:flex-row mt-5">
            <input
              type="email"
              placeholder="Enter your email"
              className="border border-gray-100 rounded-lg px-4 md:w-[75%] shadow-xl text-black"
            />
            <button className="bg-blue-600 text-white px-8 py-4 rounded-xl shadow-md hover:bg-blue-700 transition text-lg mt-4 font-semibold">
              Subscribe Now
            </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}