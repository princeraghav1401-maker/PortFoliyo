import { motion } from "framer-motion";
import profilePic from "../../assets/pic.jpeg";
import github1 from "../../assets/github.png";
import linkedin1 from "../../assets/linkedin (1).png";
import email1 from "../../assets/email.png";

import Button from "../ui/Button";

export default function Hero() {
    return (
        <section id="home" className="hero section">
            <motion.div
                className="heroText"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <span className="tag">Java Full-Stack Developer</span>

                <h1>
                    Hi, I'm <span>Prince Raghav</span>
                </h1>

                <p>
                    I create premium, responsive and high-performance websites using
                    React, clean UI, modern animations and real-world user experience.
                </p>

                <div className="heroBtns">
                    <Button href="#projects">View Projects</Button>
                    <Button href="#contact" variant="outline">Contact Me</Button>
                </div>

                <div className="socials">
                    <a href="https://github.com/princeraghav1401-maker"><img src={github1} alt="Github" className="github" /></a>
                    <a href="https://www.linkedin.com/in/prince-raghav-944a9b3a9/"><img src={linkedin1} alt="LinkedIn" className="linkedin" /></a>
                    <a href="prince.raghav1401@gmail.com"><img src={email1} alt="Email" className="email" /></a>
                </div>
            </motion.div>

            <motion.div
                className="heroCard"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
            >
                <div className="profileCircle"><img src={profilePic} alt="Prince Raghav" className="profileImg" /></div>
                <h2>Full Stack Developer</h2>
                <p>Clean Code • Smooth UI • Responsive Design</p>
            </motion.div>
        </section>
    );
}