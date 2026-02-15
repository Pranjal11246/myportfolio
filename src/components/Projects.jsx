import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiFolder } from 'react-icons/fi';
import { projects } from '../data.jsx';

const Projects = () => {
    return (
        <section className="section" id="projects">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="section-header"
                >
                    <span className="section-tag">03. Portfolio</span>
                    <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
                    <div className="section-line"></div>
                </motion.div>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="project-card"
                            whileHover={{ y: -10 }}
                        >
                            <div className="project-header">
                                <div className="project-folder">
                                    <FiFolder size={28} />
                                </div>
                                <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                                    <FiGithub size={20} />
                                </a>
                            </div>
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-desc">{project.desc}</p>
                            <div className="project-tags">
                                {project.tags.map((tag, i) => (
                                    <span key={i} className="tag">{tag}</span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="projects-cta">
                    <a href="https://github.com/Pranjal11246" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                        <FiGithub size={20} />
                        <span style={{ marginLeft: '10px' }}>View All on GitHub</span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
