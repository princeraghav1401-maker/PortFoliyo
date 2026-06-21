import { motion } from "framer-motion";
import { projects } from "../../data/projects";
import Card from "../ui/Card";

export default function Projects() {
    return (
        <section id="projects" className="section">
            <div className="sectionHead">
                <span>Portfolio</span>
                <h2>My Featured Work</h2>
            </div>

            <div className="projectGrid">
                {projects.map((project, i) => (
                    <motion.div
                        key={project.title}
                        initial={{ opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <Card className="projectCard">
                            <img src={project.image} alt={project.title} />

                            <div className="projectContent">
                                <h3>{project.title}</h3>

                                <p>{project.description}</p>

                                <div className="techList">
                                    {project.tech.map((tech) => (
                                        <span key={tech}>{tech}</span>
                                    ))}
                                </div>

                                <div className="projectLinks">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        View Code
                                    </a>

                                    <a
                                        href={project.live}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Live Demo
                                    </a>
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}