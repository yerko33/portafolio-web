import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutSkills } from "@/components/AboutSkills";
import { Services } from "@/components/Services";
import { FunFacts } from "@/components/FunFacts";
import { Projects } from "@/components/Projects";
import { Approach } from "@/components/Approach";
import { MidCtaAndFaq } from "@/components/MidCtaAndFaq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main>
        <Hero />
        <AboutSkills />
        <Services />
        <FunFacts />
        <Projects />
        <Approach />
        <MidCtaAndFaq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
