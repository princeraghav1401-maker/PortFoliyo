import { experience } from "../../data/experience";
import Card from "../ui/Card";
import { motion } from "framer-motion";

export default function Experience() {
    return (
        <section className="section" id="experience">
            <div className="sectionHead">
                <span>Journey</span>
                <h2>Training & Experience</h2>
            </div>

            <div className="timeline">
                {experience.map((item, index) => (
                    <motion.div
                        key={item.role}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Card className="timelineItem">
                            <span>{item.date}</span>
                            <h3>{item.role}</h3>
                            <h4>{item.company}</h4>
                            <p>{item.desc}</p>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <div className="experienceStats">
                <div>
                    <h3>6+</h3>
                    <p>Months Training</p>
                </div>

                <div>
                    <h3>10+</h3>
                    <p>Projects Built</p>
                </div>

                <div>
                    <h3>10+</h3>
                    <p>Technologies Learned</p>
                </div>
            </div>
        </section>
    );
}