import {ArrowDown} from "lucide-react";

export const HeroSection = () => {
    return <section id="Hero" className="min-h-screen relative flex flex-col justify-center p-4 items-center">
      <div className="container max-w-4xl mx-auto text-center  z-10">
        <div className="space-y-6">
           <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="opacity-0 animate-fade-in">Hi, I am</span>
            <span className=" text-primary opacity-0 animate-fade-in-delay-1"> Tanveer </span>
            <span className=" text-gradient opactity-0 ml-2 animate-fade-in-delay-2">Ahmad Khan </span>
           </h1>

           <p className=" text-lg md:text-xl text-muted-foreground max-2-2xl max-auto opacity-0 animate-fade-in-delay-3">
           I am a software engineer specialising in the development of secure, scalable web applications and enterprise solutions using ASP.NET, Microsoft Dynamics CRM, SQL Server, Java Script and more. 
           My expertise spans system integration, CRM customisation, and full-stack application development across a range of modern technologies.
           </p>

           <div className="opacity-0 animate-fade-in-delay-4 pt-4">
            <a href="#Projects" className="cosmic-button">
                View My Work
            </a>
           </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
          <span className="text-sm text-muted-foreground mb-2"> Scroll </span>
          <ArrowDown className="h-5 w-5 text-primary"/>
      </div>
    </section>
}
