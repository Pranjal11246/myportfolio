import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiLinkedin, FiGithub } from 'react-icons/fi';
import { personalDetails } from '../data.jsx';

const Contact = () => {
    return (
        <section className="section" id="contact">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-tag">05. Connect</span>
                    <h2 className="section-title">Get In <span className="gradient-text">Touch</span></h2>
                    <div className="section-line"></div>
                </motion.div>

                <div className="contact-grid">
                    <motion.div
                        className="contact-text"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <p>I'm currently looking for internship opportunities and exciting projects to collaborate on. Whether you have a question, a project idea, or just want to say hi — my inbox is always open!</p>
                    </motion.div>

                    <div className="contact-cards">
                        <motion.a
                            href={`mailto:${personalDetails.email}`}
                            className="contact-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                        >
                            <div className="contact-icon"><FiMail /></div>
                            <div>
                                <span className="contact-label">Email</span>
                                <span className="contact-value">{personalDetails.email}</span>
                            </div>
                        </motion.a>

                        <motion.a
                            href={`tel:${personalDetails.phone}`}
                            className="contact-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                        >
                            <div className="contact-icon"><FiPhone /></div>
                            <div>
                                <span className="contact-label">Phone</span>
                                <span className="contact-value">{personalDetails.phone}</span>
                            </div>
                        </motion.a>

                        <motion.a
                            href={personalDetails.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                        >
                            <div className="contact-icon"><FiLinkedin /></div>
                            <div>
                                <span className="contact-label">LinkedIn</span>
                                <span className="contact-value">LinkedIn Profile</span>
                            </div>
                        </motion.a>

                        <motion.a
                            href={personalDetails.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.6 }}
                        >
                            <div className="contact-icon"><FiGithub /></div>
                            <div>
                                <span className="contact-label">GitHub</span>
                                <span className="contact-value">GitHub Profile</span>
                            </div>
                        </motion.a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
