import { Mail, MapPin, Phone, Send } from "lucide-react"
import { cn } from '@/lib/utils'
import { useToast } from "../hook/use-toast";
import { useState } from "react";



export const ContactSection = () => {
        const { toast } = useToast();
        const[isSubmitting, setIsSubmitting] = useState(false);
        const handleSubmmit = (e) => {
                e.preventDefault()
                setIsSubmitting(true);
                setTimeout(() => {
                        toast({
                                title: "Message Sent",
                                description: "Thank you for Meassge. I will get back to you",
                        })
                        setIsSubmitting(false);
                }, 1500)
                
        }

        return <section id="Contact" className="py-24 px-4 bg-secondary/30 relative">
                <div className="container max-w-5xl mx-auto">
                         <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                                Get In <span className="text-primary"> Touch </span>
                        </h2>
                        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                                Have a project in mind or want to know more about me? Feel free to reach out to me.
                                I am open to all new opportunities
                        </p>

                        <div className=" grid grid-cols-1 md:grid-cols-2 gap-13">
                                <div className="space-y-8">
                                        <h3 className="text-2xl font-semibold mb-6">
                                                Contact Information
                                        </h3>
                                        <div className="space-y-6 justify-center">
                                                <div className="flex items-start space-x-4">
                                                        <div className="p-3 rounded-full bg-primary/10"><Mail className="h-6 w-6 text-primary" /></div>
                                                        <div className>
                                                                <h4 className="font-medium">Email</h4>
                                                                <a href="mailto:faizykhanfzk@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                                                                         faizykhanfzk@gmail.com
                                                                </a>
                                                        </div>
                                                </div>
                                                <div className="flex items-start space-x-4">
                                                        <div className="p-3 rounded-full bg-primary/10"><Phone className="h-6 w-6 text-primary" /></div>
                                                        <div className>
                                                                <h4 className="font-medium">Phone</h4>
                                                                <a href="tel:+447825027467" className="text-muted-foreground hover:text-primary transition-colors">
                                                                        +44 7825027467
                                                                </a>
                                                        </div>
                                                </div>
                                                <div className="flex items-start space-x-4">
                                                        <div className="p-3 rounded-full bg-primary/10"><MapPin className="h-6 w-6 text-primary" /></div>
                                                        <div className>
                                                                <h4 className="font-medium">Location</h4>
                                                                <a className="text-muted-foreground hover:text-primary transition-colors">
                                                                        Newcastle, UK
                                                                </a>
                                                        </div>
                                                </div>
                                        </div>
                                </div>
                                <div className="bg-card p-8 rounded-lg shadow-xs " onSubmit={handleSubmmit}>
                                        <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>


                                        <form className="space-y-6">
                                                <div>
                                                        <label htmlFor="name" className="block text-sm font-meduim mb-2">Your Name </label>
                                                        <input type="text" id="name" name="name" required className="w-full px-4 py-3 rounded-md borded border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary " placeholder="Enter your Name...."/>
                                                </div>
                                                <div>
                                                        <label htmlFor="email" className="block text-sm font-meduim mb-2">Your Email </label>
                                                        <input type="email" id="email" name="email" required className="w-full px-4 py-3 rounded-md borded border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary " placeholder="YourEmail@Gmail.com..."/>
                                                </div>
                                                <div>
                                                        <label htmlFor="message" className="block text-sm font-meduim mb-2">Your Message </label>
                                                        <textarea type="text" id="message" name="message" required className="w-full px-4 py-3 rounded-md borded border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary resize-none" placeholder="Type what you want to say..."/>
                                                </div>
                                                
                                                <button type="submit" disabled={isSubmitting} className={cn("cosmic-button w-full flex items-center justify-center gap-2", )}>
                                                         {isSubmitting? "Sending...." : "Send Message"}
                                                        <Send size={16}/>
                                                </button>
                                        </form>
                                </div>
                                
                        </div>
                </div>
        </section>
}