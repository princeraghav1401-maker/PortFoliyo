import { motion } from "framer-motion";
import Card from "../ui/Card";

export default function About() {
    return (
        <section id="about" className="section">
            <motion.div className="sectionHead" whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 30 }}>
                <span>About Me</span>
                <h2>Who I Am</h2>
            </motion.div>

            <Card className="aboutCard">
                <p>
                    I'm a passionate web developer focused on building real-world,
                    professional and visually impressive websites. I love creating clean
                    layouts, smooth animations and user-friendly interfaces.
                </p>

                <div className="stats">
                    <div><h3>10+</h3><p>Projects</p></div>
                    <div><h3>1+</h3><p>Years Learning</p></div>
                    <div><h3>100%</h3><p>Dedication</p></div>
                </div>
            </Card>
        </section>
    );
}