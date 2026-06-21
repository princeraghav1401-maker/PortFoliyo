import { education } from "../../data/education";
import Card from "../ui/Card";
import { motion } from "framer-motion";

export default function Education() {
    return (
        <section className="section" id="education">
            <div className="sectionHead">
                <span>Education</span>
                <h2>Academic Journey</h2>
            </div>

            <div className="educationGrid">
                {education.map((edu, index) => (
                    <motion.div
                        key={edu.degree}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.2 }}
                    >
                        <Card className="educationCard">
                            <span className="educationStatus">
                                {edu.status}
                            </span>

                            <h3>{edu.degree}</h3>

                            <p className="institute">
                                {edu.institute}
                            </p>

                            <p className="university">
                                {edu.university}
                            </p>

                            <span className="smallText">
                                {edu.date}
                            </span>

                            <p className="educationDesc">
                                {edu.desc}
                            </p>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}