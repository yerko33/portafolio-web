import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { Pricing } from "@/components/Pricing";
import { AboutSkills } from "@/components/AboutSkills";
import { Process } from "@/components/Process";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { portfolioData, type ProjectItem } from "@/data/portfolio";

const ADMIN_API_URL =
  process.env.PORTFOLIO_ADMIN_URL || "https://portafolio-admin-mu.vercel.app";

async function getPublishedProjects(): Promise<ProjectItem[]> {
  try {
    const res = await fetch(`${ADMIN_API_URL}/api/public/projects`, {
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return portfolioData.portfolio.projects;
    const data = await res.json();
    if (Array.isArray(data?.projects) && data.projects.length > 0) {
      return data.projects;
    }
  } catch {
    // Fallback to static projects if admin API is unreachable
  }
  return portfolioData.portfolio.projects;
}

export const dynamic = "force-dynamic";

export default async function Home() {
  const projects = await getPublishedProjects();

  return (
    <div className="min-h-screen bg-[#140E18] text-[#FAF8FB]">
      <Navbar />
      <main>
        <Hero />
        <Projects projects={projects} />
        <Services />
        <Pricing />
        <AboutSkills />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
