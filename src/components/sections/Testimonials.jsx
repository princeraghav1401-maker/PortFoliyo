import Card from "../ui/Card";
import { motion } from "framer-motion";

const highlights = [
    {
        title: "Problem Solver",
        description:
            "Passionate about solving real-world problems through code and building practical solutions that improve user experience and application performance.",
        icon: "🧠",
    },

    {
        title: "Full Stack Developer",
        description:
            "Skilled in both frontend and backend development using Java, Spring Boot, React, MySQL, HTML, CSS and JavaScript to create complete web applications.",
        icon: "⚡",
    },

    {
        title: "Project-Oriented Learning",
        description:
            "Hands-on experience developing real-world projects including FoodHub Ordering App, Portfolio Website and Skribble.io Multiplayer Drawing Game.",
        icon: "💻",
    },

    {
        title: "Quick Learner",
        description:
            "Able to quickly adapt to new technologies, frameworks and development tools while continuously improving technical and problem-solving skills.",
        icon: "📚",
    },

    {
        title: "Clean Code Approach",
        description:
            "Focused on writing maintainable, reusable and scalable code following modern development practices and industry standards.",
        icon: "✨",
    },

    {
        title: "Career Focused",
        description:
            "Currently pursuing MCA and actively seeking opportunities to contribute, learn and grow as a Java Full Stack Developer.",
        icon: "🚀",
    },
];

export default function Testimonials() {
    return (
        <section className="section" id="highlights">
            <div className="sectionHead">
                <span>Why Choose Me</span>
                <h2>What Sets Me Apart</h2>
            </div>

            <div className="testimonialGrid">
                {highlights.map((item, index) => (
                    <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                        <Card className="testimonialCard">
                            <div className="quoteIcon">
                                {item.icon}
                            </div>

                            <h3>{item.title}</h3>

                            <p>{item.description}</p>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <div className="testimonialStats">
                <div>
                    <h3>10+</h3>
                    <p>Projects Built</p>
                </div>

                <div>
                    <h3>6+</h3>
                    <p>Months Training</p>
                </div>

                <div>
                    <h3>MCA</h3>
                    <p>Currently Pursuing</p>
                </div>
            </div>
        </section>
    );
}