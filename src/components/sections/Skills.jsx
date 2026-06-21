import { motion } from "framer-motion";
import { skills } from "../../data/skills";
import Badge from "../ui/Badge";

export default function Skills() {
    return (
        <section id="skills" className="section">
            <div className="sectionHead">
                <span>My Skills</span>
                <h2>Tech Stack</h2>
            </div>

            <motion.div className="skillsGrid">
                {skills.map((skill, i) => (
                    <motion.div
                        key={skill}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.06 }}
                    >
                        <Badge>{skill}</Badge>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}