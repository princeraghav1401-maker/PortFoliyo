import skribbleImg from "../assets/skribble.png";
import rivoraimage from "../assets/rivoraimage.png";

export const projects = [
    {
        title: "FoodHub Ordering App",
        description:
            "A modern food ordering web application designed to provide a seamless user experience. Features include restaurant listings, category-based filtering, interactive food cards, shopping cart functionality, responsive layouts, and a clean user interface optimized for both desktop and mobile devices.",
        tech: ["React", "CSS","Java","Spring Boot","MySQL",],
        image:
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
        github: "#",
        live: "#",
    },

    {
        title: "Portfolio Website",
        description:
            "A professional personal portfolio website built with React and Framer Motion to showcase projects, skills, certifications, and educational background. Includes smooth animations, modern glassmorphism design, responsive layouts, interactive sections, and a user-friendly experience across all screen sizes.",
        tech: ["React", "Framer Motion", "CSS","JavaScript"],
        image:
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
        github: "#",
        live: "#",
    },

    {
        title: "Skribble.io Multiplayer Drawing Game",
        description:
            "Real-time multiplayer drawing and guessing game inspired by Skribbl.io. Players can draw, guess words, compete with friends and enjoy interactive gameplay.",
        tech: ["React","Socket.IO","Node.js","Express.js","Canvas API","WebSockets","Talwind CSS",],
        image: skribbleImg,
        github: "https://github.com/princeraghav1401-maker/skribbl-clone",
        live: "https://skribbl-clone-snowy.vercel.app/",
    },
    {
        title: "RIVORA_FRONTEND",
        description:
             "Developed a modern, responsive e- commerce frontend using React, focused on delivering a smooth and engaging shopping experience.Features include dynamic product listings, reusable UI components, responsive design, intuitive navigation, and optimized performance for a seamless user experience across desktop and mobile devices.",
        tech: ["React", "VITE","Java Script","Framer Motion", "Talwind CSS",],
        image: rivoraimage,
        github: "https://github.com/princeraghav1401-maker/Rivora_Frontend",
        live: "https://rivora-frontend-zhfw.vercel.app/",
    },
];