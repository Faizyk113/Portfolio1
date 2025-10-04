import {Github, ArrowRight} from "lucide-react";

const projects = [
    {
        id:1,
        title: "AI-Dating App",
        description: "An AI-powered dating app that matches you based on your interests and have multiple AI features",
        image: "/Projects/Project1.png",
        tags: ["React", "Tailwind", "Node.js", "Express", "PostgreSQL"],
        Git: "https://github.com/Faizyk113/Dating-Application",
    },
    {
        id:2,
        title: "Shelby's Restaurant",
        description: "Restaurant Menu and Booking System with staff support and contact form for customers. Feel free to try.",
        image: "/Projects/Project2.png",
        tags: ["React", "Tailwind", "JavaScript", "CSS", "HTML" ],
        Git: "https://github.com/Faizyk113/Faizyk113/tree/Shelby's-website",
    },
    {
        id:3,
        title: "Nike-website-Clone",
        description: "Nike website clone with showacasing all the products and their details. All new products also updated",
        image: "/Projects/Project3.jpeg",
        tags: ["React", "Tailwind", "JavaScript", "CSS", "HTML"],
        Git: "https://github.com/Faizyk113/Nike--landing-page",
    }
]


export const ProjectSection = () => {
    return <section id="Projects" className="py-24 px-4 relative">
        <div className="mx-auto container max-w-5xl">
            <h2 className="text-3xl md:4xl  font-bold mb-4 text-center "> Featured <span className="text-primary"> Projects </span></h2>
            <p className="text-muted-foreground mb-12 text-center max-w-2xl mx-auto">
                Here are some of the projects I have worked on. Feel free to explore and get in touch if you have any questions.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, key) =>(
                    <div key={key} className="group bg-card card-hover p-6 overflow-hidden rounded-lg shadow-xs">
                        <div className="h-48 overflow-hidden rounded-lg" >
                            <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                        </div>  
                        <div className= "p-6 ">
                            <div className="flex flex-wrap gap-2 mb-4">
                                 {project.tags.map((tag) => (
                                    <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">{tag}</span>
                                 ))}
                            </div>    
                        <h3 className="text-xl font-bold mb-1">
                            {project.title}
                        </h3>
                        <p className="text-muted-foreground mb-4 text-sm">
                            {project.description}
                        </p>
                        <div className="flex justify-between items-center ">
                           <div className="flex space-x-3 ">
                                 <a target="_blank" href={project.Git} className="text-foreground/80 hover:text-primary transition-colors duration-300 ">
                                    <Github size={20}/>
                                 </a>
                            </div>
                        </div> 
                        </div>       
                    </div>    
                ))}
            </div>
            <div className="text-center mt-12">
                <a className="cosmic-button w-fit flex items-center mx-auto gap-2" href="https://github.com/Faizyk113" target="_blank">
                    Check My Github <ArrowRight size={16} />
                </a>
            </div>
        </div>
    </section>
}