import {Briefcase, Code, User} from "lucide-react";

export const AboutSection  = () => {
    return <section id="about" className="px-4 py-24 relative">
        <div className="container mx:auto max-w-5xl">
            <h2 className="text-3xl font-bold md:text-4xl mb-12 text-center">
                About <span className="text-primary"> Me </span>
            </h2>
            <div  className=" grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className=" space-y-6">
                    <h3 className=" text-2xl font-semibold">Full-Stack Software Engineer</h3>
                    <p className="text-muted-foreground">
                        I am a full-stack developer skilled in designing and building robust software applications using technologies like C#, .NET, JavaScript, and cloud platforms. 
                        Experienced in integrating AI techniques to develop innovative and scalable solutions.
                    </p>

                    <p className="text-muted-foreground">
                        I possess strong proficiency in agile methodologies, effective collaboration, and analytical problem-solving.
                        I am dedicated to delivering user-focused, high-quality digital solutions while continuously advancing my technical skills and industry knowledge.
                    </p>

                    <div className=" flex flex-col sm:flex-row pt-4 gap-4 justify-center">
                        <a href="#contact" className="cosmic-button">
                            Get in touch
                        </a>
                        <a href="/Tanveer_Resume(Full Time).pdf" className="px-6 py-2 rounded-full  border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">
                            Download CV
                        </a>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <Code className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">Full-Stack Developer</h4>
                                <p className=" text-muted-foreground">
                                    Develop comprehensive digital solutions that integrate advanced technologies to streamline processes,
                                    elevate user experiences, and deliver measurable business impact.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="gradient-border p-6 card-hover">
                    <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <User className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">User-Centric Software Engineer</h4>
                                <p className=" text-muted-foreground">
                                    Showcase thoughtful design by delivering intuitive, accessible,
                                    and scalable solutions that prioritize user experience and adapt to evolving needs.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="gradient-border p-6 card-hover">
                    <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <Briefcase className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">SQL & Data Architecture</h4>
                                <p className=" text-muted-foreground">
                                    Designed and optimized a relational database for an enterprise application, 
                                    improving query performance by 40% and ensuring data consistency across multiple modules.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
}