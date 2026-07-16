"use client";
import CaseStudySection from "../components/CaseStudySection";


export default function Project() {
  return (
    <div>
    <section className="relative overflow-hidden h-[850px]">

      {/*BG IMAGE */}
      <img
        src="/assets/project-img/banner-4.png"
        className="absolute inset-0 w-full h-full object-cover -z-20"
      />

      {/*LEFT IMAGE 1 */}
      <img
        src="/assets/project-img/banner-img-5.png"
        className="absolute left-0 top-[400px] hidden md:w-[110px] float-image md:block"
      />

      {/*LEFT IMAGE 2 */}
      <img
        src="/assets/project-img/banner-img-6.png"
        className="absolute left-[10%] bottom-[150px] hidden md:w-[150px] md:block"
      />

      {/*LEFT IMAGE 3 */}
      <img
        src="/assets/project-img/banner-img-7.png"
        className="absolute left-[360px] bottom-[150px] hidden md:w-[200px] md:block"
      />

      {/*RIGHT IMAGE */}
      <img
        src="/assets/project-img/banner-img-8.png"
        className="absolute right-0 top-40 hidden md:w-[400px] float-image2 md:block"
      />

      {/*CENTER CONTENT */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-60">

        <h1 className="text-5xl md:text-6xl font-bold text-white mb-8">
          Our Projects
        </h1>

        <p className="text-white/90 text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto">
          We have successfully completed several projects related to iOS,
          Android and web development, which are listed below.
        </p>

      </div>
      

    </section>
    <CaseStudySection 
  logo="/assets/project-img/centercity.png"
  image="/assets/project-img/Group 10.png"
  title="Android App - UI Design"
  content="We provide lot of services like usbid clean & safe member services, ambassadors & overnight security, hospitality ambassadors, public space and environment, security and safety, cleaning and operators."
  bgColor="#dff4fb"
/>
   <CaseStudySection 
  logo="/assets/project-img/down.jpg.jpeg"
  image="/assets/project-img/downtown.png"
  title="Android App - UI Design"
  content="The Partnership is actually two entities working together as one: the Downtown Management Authority (DMA), which oversees a 106-block improvement district in the heart of Baltimore, and Downtown Partnership of Baltimore (DPOB), the non-profit that has successfully grown Baltimore�s economic and residential base. This dual structure allows for a bigger set of tools with which to solve problems and create new opportunities. "
  bgColor="#dff4fb"
/>
<CaseStudySection 
  logo="/assets/project-img/downtowncd.png"
  image="/assets/project-img/downtown dc.png"
  title="IOS App - UI Design"
  content="The Downtown DC BID provides services in the areas of safety, hospitality and maintenance through our red-uniformed Safety/Hospitality and Maintenance (SAM) employees, physical improvements, homeless services, transportation, marketing, special events, planning, economic development and environmental sustainability. "
  bgColor="#dff4fb"
/>
<CaseStudySection 
  logo="/assets/project-img/Group 54.png"
  image="/assets/project-img/d360.png"
  title="UI Design"
  content="District360 solves the specific challenges of Business Improvement Districts and delivers tailor-made CRM solutions to help BIDs streamline operations without the need for multiple spreadsheets, applications, and tools."
  bgColor="#dff4fb"
/>
<CaseStudySection 
  logo="/assets/project-img/Group 41.jpg.jpeg"
  image="/assets/project-img/vultr.png"
  title="UI Design"
  content="Our portal is designed for use by officially signed Vultr partners�your home for all partner-related content, marketing sales collateral, resources, a nd social media assets. We'll be working hard to update this portal monthly for you. "
  bgColor="#dff4fb"
/>
<CaseStudySection 
  logo="/assets/project-img/Group 54.png"
  image="/assets/project-img/downtown dallas.png"
  title="IOS App - UI Design"
  content="Downtown Dallas Inc. Experience � Guide to Downtown Businesses ... Follow us to keep up to date on the latest events happening in the Downtown Dallas area. The Dallas Downtown Improvement District (DID) was created by Downtown Dallas, Inc. (DDI) in June of 1992 to fund important "
  bgColor="#dff4fb"
/>
<CaseStudySection 
  logo="/assets/project-img/Group.jpg.jpeg"
  image="/assets/project-img/union square.png"
  title="IOS App - UI Design"
  content="Our app is not a third party application. We provide lot of services as a cleaning requests, quality of life calls, maintanence request, Graffiti removal, hospitality interactions. "
  bgColor="#dff4fb"
/>

    </div>
  );
}