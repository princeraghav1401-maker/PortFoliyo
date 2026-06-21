import Card from "../ui/Card";
import { motion } from "framer-motion";

const certifications = [
    {
        title: "Java Full Stack Development",
        issuer: "CodeSquadz",
        year: "2025",
        description:
            "Completed 6 months professional training in Core Java, Advanced Java, Spring Boot, React, MySQL and REST APIs."
    },

    {
        title: "React Development",
        issuer: "Self Learning & Projects",
        year: "2025",
        description:
            "Built responsive React applications with reusable components, routing and modern UI practices."
    },

    {
        title: "Responsive Web Design",
        issuer: "Practical Projects",
        year: "2025",
        description:
            "Developed mobile-first and fully responsive websites using modern CSS techniques."
    }
];

export default function Certifications() {
    return (
        <section className="section" id="certifications">
            <div className="sectionHead">
                <span>Certificates</span>
                <h2>Certifications & Achievements</h2>
            </div>

            <div className="certificationGrid">
                {certifications.map((item, index) => (
                    <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.15 }}
                    >
                        <Card className="certificationCard">
                            <div className="certificateBadge">
                                🏆
                            </div>

                            <h3>{item.title}</h3>

                            <h4>{item.issuer}</h4>

                            <span className="certificateYear">
                                {item.year}
                            </span>

                            <p>{item.description}</p>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <div className="achievementStats">
                <div>
                    <h3>10+</h3>
                    <p>Projects Completed</p>
                </div>

                <div>
                    <h3>6+</h3>
                    <p>Months Training</p>
                </div>

                <div>
                    <h3>15+</h3>
                    <p>Technologies Learned</p>
                </div>
            </div>
        </section>
    );
}