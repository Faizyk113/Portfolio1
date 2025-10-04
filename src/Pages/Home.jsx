import { ThemeToggle } from "../components/Themetoggle";
import { StarBackground } from "../components/starBackground";
import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { SkillSection } from "../components/SkillsSection";
import { ProjectSection } from "../components/ProjectSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";

export default function Home() {
    return (
        <div className=" min-h-screen bg-background text-foreground overflow-x-hidden ">
          {/*....Theme Toggle..*/}
          <ThemeToggle />





          {/*.....Background...*/}
           <StarBackground />



          {/*.....NAvbar...*/}
          <Navbar />



          {/*.....Main Content...*/}
          <main>
             <HeroSection />
             <AboutSection />
             <SkillSection />
             <ProjectSection />
             <ContactSection />
          </main>


          {/*.....Footer...*/}
          <Footer />

        </div>
    );
}