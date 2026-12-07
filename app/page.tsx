
import AboutSection from "@/components/AboutSection";
import AiDataLandscape from "@/components/AiDataLandscape";
import ApplySection from "@/components/ApplySection";
import DataGuide from "@/components/DataGuide";
import Hero from "@/components/Hero";
import HowLicensingWorks from "@/components/HowLicensingWorks";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero/>
       <AboutSection/>
      <DataGuide/>
      <HowLicensingWorks/>
     
      <AiDataLandscape/>
<ApplySection/>
    </main>
  );
}
