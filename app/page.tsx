import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SocialProof } from "@/components/SocialProof";
import { ArtStatement } from "@/components/ArtStatement";
import { Gallery } from "@/components/Gallery";
import { RealismSpotlight } from "@/components/RealismSpotlight";
import { Specialties } from "@/components/Specialties";
import { Differentials } from "@/components/Differentials";
import { About } from "@/components/About";
import { Process } from "@/components/Process";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Testimonials } from "@/components/Testimonials";
import { LocationSection } from "@/components/LocationSection";
import { InstagramSection } from "@/components/InstagramSection";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <ArtStatement />
        <Gallery />
        <RealismSpotlight />
        <Specialties />
        <Differentials />
        <About />
        <Process />
        <BeforeAfter />
        <Testimonials />
        <LocationSection />
        <InstagramSection />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
