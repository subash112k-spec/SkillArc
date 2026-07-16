"use client";
import ThinkingSection from "../components/ThinkingSection";
import GallerySection from "../components/GallerySection";
import VideoSection from "../components/VideoSection";
import StatsSection from "../components/StatsSection";
import CollaborationSection from "../components/CollaborationSection";


export default function Project() {
  return (
    <div>
    <section className="relative overflow-hidden h-[850px]">

      

      {/* LEFT IMAGE 1 */}
      <img
        src="/assets/about-img/page-title-2.png"
        className="absolute left-10 top-[300px] hidden md:w-[400px] float-image md:block z-10"
      />

      {/* LEFT IMAGE 2 */}
      <img
        src="/assets/about-img/page-title-1.png"
        className="absolute left-[0%] bottom-[150px] hidden md:w-[200px] md:block"
      />

      {/* RIGHT IMAGE */}
      <img
        src="/assets/serviceimg/banner-img-10.png"
        className="absolute right-0 top-50 hidden md:w-[450px] float-image2 md:block"
      />

      {/* CENTER CONTENT */}
      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto pt-60">

        <h1 className="text-2xl md:text-5xl font-semibold text-black mb-8">
          Creative strategic & digital branding experience
        </h1>

        <p className="text-black/90 text-xl md:text-xl leading-relaxed max-w-3xl mx-auto">
          Home - About 
        </p>

      </div>
      

    </section>
   
    <ThinkingSection />
    <GallerySection />
    <VideoSection />
    <StatsSection />
    <CollaborationSection
      heading="Our modern and creative studio offers the perfect place to collaborate on your project with our team"
    
      cardTitle="Get Started Today"
    
      para1="Challenging work stimulates us. Building engaging digital experiences using the latest trends."
    
      para2="Building brands on the web Business runs on data."
    
      buttonText="Talk to our design team"
    
      showShape={false}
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