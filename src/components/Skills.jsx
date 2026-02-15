import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data.jsx';

const Skills = () => {
    return (
        <section className="section section-alt" id="skills">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="section-header"
                >
                    <span className="section-tag">02. Expertise</span>
                    <h2 className="section-title">Skills & <span className="gradient-text">Technologies</span></h2>
                    <div className="section-line"></div>
                </motion.div>

                <div className="skills-grid">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="skill-card"
                        >
                            <div className="skill-icon-wrap">
                                {skill.icon}
                            </div>
                            <h3 className="skill-title">{skill.name}</h3>
                            <div className="skill-level">
                                <div className="skill-bar">
                                    <motion.div
                                        className="skill-fill"
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${skill.level}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                    ></motion.div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
