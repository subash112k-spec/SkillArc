"use client";
import TeamCard from "../components/TeamCard";
import { FaLinkedinIn } from "react-icons/fa";
import { FiDribbble } from "react-icons/fi";
import { FaBehance } from "react-icons/fa6";


export default function Team() {
  return(<div>
    <section className="relative overflow-hidden h-[400px] md:h-[850px]">

      {/*LEFT IMAGE  */}
      <img
        src="/assets/serviceimg/banner-img-10.png"
        className="absolute left-[0%] top-[200px] hidden md:w-[400px] md:block"
      />

      {/*RIGHT IMAGE */}
      <img
        src="/assets/about-img/page-title-2.png"
        className="absolute right-[0%] top-[200px] hidden md:w-[400px] md:block"
      />

      {/*CENTER CONTENT */}
      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto pt-60">

        <h1 className="text-2xl md:text-5xl font-bold text-black mb-8">
          Creative teams use to share ideas
        </h1>

        <p className="text-black/90 text-xl md:text-xl leading-relaxed max-w-3xl mx-auto">
          home - Team Members
        </p>

      </div>
      

    </section>
    <section className="py-20 bg-white">
        <div className="grid md:grid-cols-2 mb-12 max-w-7xl mx-auto px-6">
    
            <div className=""> 
              <p className="text-xl text-blue-500 font-semibold">Talented Team</p>
              <h2 className="md:text-4xl text-2xl font-bold text-black">Our Team Members</h2>
            </div>
            
            </div>
    
            <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-6 px-6">
              
              <TeamCard 
                name="Manikandan"
                role="UI / UX Designer"
                image="/assets/img/mani.svg"
                socials={[
        {
          link: "https://www.linkedin.com/in/mani-kandan-704220138/",
          bg: "bg-blue-700",
          icon: <span><FaLinkedinIn /></span>,
        },
        {
          link: "https://dribbble.com/Manick-4283",
          bg: "bg-pink-500",
          icon: <span><FiDribbble /></span>,
        },
        {
          link: "https://www.behance.net/Manick4283",
          bg: "bg-indigo-600",
          icon: <span><FaBehance /></span>,
        },
      ]}
              />
    
              <TeamCard 
                name="Archana"
                role="Human Resource"
                image="/assets/img/Archana.jpg.jpeg"
               socials={[
        {
          link: "https://linkedin.com",
          bg: "bg-blue-700",
          icon: <span><FaLinkedinIn /></span>,
        },
        {
          link: "https://dribbble.com",
          bg: "bg-pink-500",
          icon: <span><FiDribbble /></span>,
        },
        {
          link: "https://behance.net",
          bg: "bg-indigo-600",
          icon: <span><FaBehance /></span>,
        },
      ]}
              />
    
              <TeamCard 
                name="Jelina Sri"
                role="Full Stack Developer"
                image="/assets/img/jelinasri.svg"
                socials={[
        {
          link: "https://www.linkedin.com/in/jelinasri-m-817158b5?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
          bg: "bg-blue-700",
          icon: <span><FaLinkedinIn /></span>,
        },
        {
          link: "https://dribbble.com",
          bg: "bg-pink-500",
          icon: <span><FiDribbble /></span>,
        },
        {
          link: "https://behance.net",
          bg: "bg-indigo-600",
          icon: <span><FaBehance /></span>,
        },
      ]}
              />
    
              <TeamCard 
                name="Abinash G"
                role="Flutter Developer"
                image="/assets/img/abi.svg"
                socials={[
        {
          link: "https://www.linkedin.com/in/abinash1505/",
          bg: "bg-blue-700",
          icon: <span><FaLinkedinIn /></span>,
        }
        // {
        //   link: "https://dribbble.com",
        //   bg: "bg-pink-500",
        //   icon: <span>D</span>,
        // },
        // {
        //   link: "https://behance.net",
        //   bg: "bg-indigo-600",
        //   icon: <span>B</span>,
        // },
      ]}
              />
               <TeamCard 
                name="Manikandan"
                role="UI / UX Designer"
                image="/assets/img/hari.svg"
                socials={[
        {
          link: "https://www.linkedin.com/in/mani-kandan-704220138/",
          bg: "bg-blue-700",
          icon: <span><FaLinkedinIn /></span>,
        },
        {
          link: "https://dribbble.com/Manick-4283",
          bg: "bg-pink-500",
          icon: <span><FiDribbble /></span>,
        },
        {
          link: "https://www.behance.net/Manick4283",
          bg: "bg-indigo-600",
          icon: <span><FaBehance /></span>,
        },
      ]}
              />
    
            </div>
    
          </section>

  </div>);
}