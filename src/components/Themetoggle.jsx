import { useEffect, useState } from "react";
import {Sun, Moon} from "lucide-react";
import { cn } from "../lib/utils";

export const ThemeToggle = () => {
       const [isDarkMode, setIsDarkMode] = useState(false);

       useEffect(()=> {
          const localtheme = localStorage.getItem("theme");
          if(localtheme === "dark"){
              setIsDarkMode(true);
              document.documentElement.classList.add("dark");
          }else{
              localStorage.setItem("theme", "light");
              setIsDarkMode(false);
          }
       }, []);

       const ToggleTheme = () => {
            if(isDarkMode){
                document.documentElement.classList.remove("dark");
                localStorage.setItem("theme", "light");
                setIsDarkMode(false);
            }else{
              document.documentElement.classList.add("dark");
              localStorage.setItem("theme", "dark");
              setIsDarkMode(true);
            }
       }

       return<button onClick={ToggleTheme} className={cn("fixed top-4 left-5 z-50 p-3 rounded-full transition-colors duration-300 focus:outline-none",
      "max-sm:left-1/2 max-sm:transform max-sm:-translate-x-1/2", "focus-outlin:hidden")}>{
        isDarkMode? <Sun className="h-4 w-4 text-yellow-300"/> : <Moon className="h-4 w-4 text-blue-900"/>}
            </button>
}
