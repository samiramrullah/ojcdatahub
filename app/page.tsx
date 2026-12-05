
import AiDataLandscape from "@/components/AiDataLandscape";
import DataGuide from "@/components/DataGuide";
import Hero from "@/components/Hero";
import HowLicensingWorks from "@/components/HowLicensingWorks";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero/>
      <DataGuide/>
      <HowLicensingWorks/>
      <AiDataLandscape/>
    </main>
  );
}
