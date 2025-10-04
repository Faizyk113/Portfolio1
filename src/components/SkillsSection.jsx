import { useState } from "react"
import { cn } from "../lib/utils";

const skills = [
    {name: "C#", level: 95, category: "Languages"},
    {name: "C", level: 80, category: "Languages"},
    {name: "Java", level: 85, category: "Languages"},
    {name: "Python", level: 60, category: "Languages"},
    {name: "Microsft X++", level: 70, category: "Languages"},

    {name: "HTML/CSS", level: 95, category: "Frontend"},
    {name: "Tailwind CSS", level: 87, category: "Frontend"},
    {name: "Javascript", level: 80, category: "Frontend"},
    {name: "ASP.NET MVC", level: 75, category: "Frontend"},
    {name: "React", level: 85, category: "Frontend"},
    {name: "Next.js", level: 25, category: "Frontend"},

    {name: "ASP.NET Core", level: 80, category: "Backend"},
    {name: "ASP.NET Web API", level: 75, category: "Backend"},
    {name: "Entity Framework", level: 80, category: "Backend"},
    {name: "Nodejs", level: 60, category: "Backend"},
    {name: "Express", level: 50, category: "Backend"},
    {name: "MongoDB", level: 60, category: "Backend"},
    {name: "SQL Sever", level: 67, category: "Backend"},

    {name: "Microsoft Dynamics CRM", level: 80, category: "Tools"},
    {name: "Microsoft Power Platform", level: 80, category: "Tools"},
    {name: "Git/GitHub", level: 74, category: "Tools"},
    {name: "VS CODE", level: 97, category: "Tools"},
    {name: "Figma", level: 60, category: "Tools"},
    {name: "CURSOR", level: 60, category: "Tools"},
]

const categories =  ["All", "Frontend", "Backend", "Languages", "Tools" ]

export const SkillSection = () => {

    const [activeCategory, setActiveCategory] = useState("All");
    const filterSkills = skills.filter((skill) => activeCategory === "All" || skill.category === activeCategory);

    return <section id="skills" className="py-24 px-4 relative bg-secondary/30">

        <div className="container mx:auto max-w-5xl">   
            <h2 className="font-bold text-3xl md:text-4xl mb-12 text-center">
                My <span className="text-primary"> Skills </span>
            </h2>

            <div className="flex flex-wrap justify-center mb-12 gap-4">
                    {categories.map((category, key) => (
                        <button key={key} onClick={() => setActiveCategory(category)} className={cn("px-5 py-2 rounded-full transition-colors duration-300 capitalize ", activeCategory === category ? "bg-primary text-primary-foreground" : "bg-seconday/70 text-foreground  hover:bg-secondary")}>{category}</button>
                    ))}
            </div>

            <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filterSkills.map((skill, key) => (
                    <div key={key} className="bg-card card-hover p-6 rounded-lg shadow-xs">
                        <div className="text-left mb-4">
                            <h3 className="font-semibold text-lg">{skill.name}</h3>
                        </div>
                        <div className="w-full bg-seconday/50 h-2 rounded-full overflow-hidden"> 
                            <div className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]" style={{width: skill.level + "%"}}/>    
                        </div>  
                        <div className="text-right mt-1">
                            <span className="text-sm text-muted-foreground">{skill.level}%</span>
                        </div>          
                    </div>   
                ))}
            </div>
        </div>

    </section>
}