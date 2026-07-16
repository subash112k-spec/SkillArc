"use client";
import ContactCards from "../components/ContactCards";

export default function Contact() {
  return(
    <div>
      <section className="relative overflow-hidden h-[400px] md:h-[850px]">

      {/*LEFT IMAGE*/}
      <img
        src="/assets/about-img/page-title-1.png"
        className="absolute left-[10%] top-[200px] hidden md:w-[250px] md:block"
      />

      {/*RIGHT IMAGE*/}
      <img
        src="/assets/about-img/page-title-2.png"
        className="absolute right-[10%] top-[150px] hidden md:w-[400px] md:block"
      />

      {/* CENTER CONTENT */}
      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto pt-60">

        <h1 className="text-2xl md:text-6xl font-bold text-black mb-8">
          Contact Us
        </h1>

        <p className="text-black/90 text-xl md:text-xl leading-relaxed max-w-3xl mx-auto">
          Home - Contact
        </p>

      </div>
      

    </section>

    <ContactCards />
    <section className="py-24 bg-white max-w-7xl mx-auto px-6"> 
      <form>
        <div className="grid md:grid-cols-2 gap-6">
        <div className="mb-6">
          <label className="block text-md font-medium text-gray-400" htmlFor="name">
            Name
          </label>
          <input
            type="text"
            id="name"
            className="border-b w-full border-black/50 focus:outline-none focus:border-red-500"
            required
            
          />
        </div>
        <div className="mb-6">
          <label className="block text-md font-medium text-gray-400" htmlFor="email">
            Email
          </label>
          <input
            type="email"
            id="email"
            className="border-b w-full border-black/50 focus:outline-none focus:border-red-500"
            required
          />
        </div>
        <div className="mb-6">
          <label className="block text-md font-medium text-gray-400" htmlFor="phone">
            Phone
          </label>
          <input
            type="text"
            id="phone"
            className="border-b w-full border-black/50 focus:outline-none focus:border-red-500"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-md font-medium text-gray-400" htmlFor="subject">
            Subject
          </label>
          <input
            type="text"
            id="subject"
            className="border-b w-full border-black/50 focus:outline-none focus:border-red-500"
            required
          />
        </div>
        </div>

        <div className="mb-6">
          <label className="block text-md font-medium text-gray-400" htmlFor="message">
            Message
          </label>
          <textarea
            id="message"
            rows="4"
            className="border-b w-full border-black/50 focus:outline-none focus:border-red-500"
            required
          ></textarea>
        </div>

        <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-full shadow-md hover:bg-blue-700 transition text-lg mt-10 font-semibold">
            SUBMIT MESSAGE
          </button>
      </form>
    </section>

    </div>
  );
}