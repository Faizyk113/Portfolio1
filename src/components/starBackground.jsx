import { useEffect, useState } from "react"

export const StarBackground = () => {

    const [star, setStar] = useState([]);
    const [meteors, setMeteor] = useState([]);
    useEffect(() => {
        starCount();
        meteorCount();
    }, []);

    const starCount = () => {
        const numberOfStar = Math.floor((window.innerHeight * window.innerWidth) / 10000
    );

    const newStars = [];

    for(let i = 0; i <= numberOfStar; i++)
    {
        newStars.push({
            id: 1,
            size: Math.random() * 3 + 1,
            x: Math.random() * 100,
            y : Math.random() * 100,
            opacity: Math.random() * 0.5 + 0.5,
            animationDuration: Math.random() * 4 + 2,
        });

    }

        setStar(newStars);
    };

    const meteorCount = () => {
        const numberOfMeteor = 5;

        const newMeteor = [];

        for(let i = 0; i <=  numberOfMeteor; i++)
        {
            newMeteor.push({
                id: i,
                size: Math.random() * 2 + 1,
                x: Math.random() * 100,
                y: Math.random() * 20,
                delay: Math.random() * 15,
                animationDuration: Math.random() * 3 + 3,
            });
        }
        setMeteor(newMeteor);
    }

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            {star.map((star) => (
                <div key={star.id} className="star animate-pulse-subtle" style={{
                    width: star.size + "px",
                    height: star.size + "px",
                    left: star.x + "%",
                    top: star.y + "%",
                    opacity: star.opacity,
                    animationDuration: star.animationDuration + "s",
                }}/>
            ))}

            {meteors.map((meteor) => (
                <div key={meteor.id} className="meteor animate-meteor" style={{
                    width: meteor.size * 40 + "px",
                    height: meteor.size * 2 + "px",
                    left: meteor.x + "%",
                    top: meteor.y + "%",
                    animationDelay: meteor.delay, // Fix: add 's' for seconds
                    animationDuration: meteor.animationDuration + "s",
                }}/>
            ))}
        </div>
    );
}