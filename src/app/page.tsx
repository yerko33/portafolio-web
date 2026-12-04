import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { AboutSkills } from "@/components/AboutSkills";
import { Process } from "@/components/Process";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#140E18] text-[#FAF8FB]">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Services />
        <AboutSkills />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
