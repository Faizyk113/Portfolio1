import React from 'react'
import { cn } from '@/lib/utils'
import { useEffect, useState } from "react"
import {X, Menu} from "lucide-react";


const navItems = [
        {name: "Home", href: "#Hero"},
        {name: "About", href: "#about"},
        {name: "Skills", href: "#skills"},
        {name: "Projects", href: "#Projects"},
        {name: "Contact", href: "#Contact"},  
    ]

export const Navbar = () => {
    const[isScrolled, setisScrolled] = useState(false);
    const[isMenuOpen, setisMenuOpen] = useState(false);
    useEffect(() =>{
        const handleScroll = () => {
            setisScrolled(window.screenY > 10)
        }
        window.addEventListener("sroll", handleScroll)
        return () => {
            window.removeEventListener("sroll", handleScroll)
        }
    },[]);

  return (
    <nav className={cn("fixed w-full z-40 transition-all duration-300", isScrolled ? "py-3 bg-background/80 backdrop-blur-md shadow-xs" : "py-5")}>
        <div className="container flex items-center justify-between">
            <a className="text-xl font-bold text-primary flex items-center" href="#Hero">
                <span className="relative z-10">
                    <span className="text-glow text-foreground">Tanveer</span>Portfolio
                </span>
            </a>

            <div className='hidden space-x-8 md:flex'>
                {navItems.map((item, key)=> 
                <a key={key} href={item.href} className='text-foreground/80 hover:text-primary transition-colors duration-300'>{item.name}</a>
                )}
            </div>

           <button onClick={()=> setisMenuOpen((prev) => !prev)} className='md:hidden z-50 text-foreground p-2' aria-label={isMenuOpen? "Close Menu" : "Open Menu"}>{isMenuOpen? <X size={24}/> : <Menu size={24}/>}</button>


            <div className={cn("fixed inset-0 backdrop-blur-md bg-background/95 z-40 flex flex-col items-center justify-center", "transition-all duration-300 md:hidden", isMenuOpen? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none")}>
                 <div className='flex flex-col space-y-8 text-xl'>
                     {navItems.map((item, key)=> 
                    <a key={key} href={item.href} className='text-foreground/80 hover:text-primary transition-colors duration-300' onClick={() => setisMenuOpen(false)}>{item.name}</a>
                    )}
                </div>
            </div>

        </div>
    </nav>
  );
};
