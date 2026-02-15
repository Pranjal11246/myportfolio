import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { personalDetails } from '../data.jsx';
import { FiArrowDown } from 'react-icons/fi';

const Hero = () => {
    return (
        <section className="hero" id="hero">
            <div className="hero-bg-grid"></div>
            <motion.div
                className="hero-glow hero-glow-1"
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 5, repeat: Infinity }}
            ></motion.div>
            <motion.div
                className="hero-glow hero-glow-2"
                animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 7, repeat: Infinity, delay: 2 }}
            ></motion.div>

            <div className="hero-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="hero-badge"
                >
                    <span className="badge-dot"></span>
                    Available for Opportunities
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="hero-title"
                >
                    Hi, I'm <span className="hero-name">{personalDetails.name}</span>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="hero-subtitle"
                >
                    <TypeAnimation
                        sequence={[
                            ...personalDetails.roles.flatMap(role => [role, 2000]),
                        ]}
                        speed={50}
                        repeat={Infinity}
                        wrapper="span"
                        className="typewriter"
                    />
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="hero-description"
                >
                    {personalDetails.degree} — {personalDetails.year} at {personalDetails.college}.
                    Passionate about building scalable applications and solving complex problems.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="hero-cta"
                >
                    <a href="#projects" className="btn btn-primary">
                        <span>View My Work</span>
                    </a>
                    <a href="#contact" className="btn btn-outline">
                        <span>Get In Touch</span>
                    </a>
                </motion.div>
            </div>

            <motion.div
                className="scroll-indicator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
            >
                <div className="mouse">
                    <motion.div
                        className="wheel"
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    />
                </div>
                <span>Scroll Down</span>
            </motion.div>
        </section>
    );
};

export default Hero;
