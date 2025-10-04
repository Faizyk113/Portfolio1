import { ThemeToggle } from "../Components/Themetoggle";
import { StarBackground } from "../Components/starBackground";
import { Navbar } from "../Components/Navbar";
import { HeroSection } from "../Components/HeroSection";
import { AboutSection } from "../Components/AboutSection";
import { SkillSection } from "../Components/SkillsSection";
import { ProjectSection } from "../Components/ProjectSection";
import { ContactSection } from "../Components/ContactSection";
import { Footer } from "../Components/Footer";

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