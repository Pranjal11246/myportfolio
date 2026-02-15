import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiUser, FiCalendar, FiMapPin } from 'react-icons/fi';
import { personalDetails } from '../data.jsx';

const About = () => {
    return (
        <section className="section" id="about">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="section-header"
                >
                    <span className="section-tag">01. Introduction</span>
                    <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
                    <div className="section-line"></div>
                </motion.div>

                <div className="about-grid">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="about-content"
                    >
                        <div className="about-text">
                            <p>
                                I'm <strong>{personalDetails.name}</strong>, a 2nd-year B.Tech Computer Science student at
                                <strong> {personalDetails.college}</strong>. I am an aspiring software developer
                                with a deep interest in <strong>Machine Learning</strong>, <strong>Backend Development</strong>,
                                and <strong>Competitive Programming</strong>.
                            </p>
                            <p>
                                My primary tech stack revolves around <strong>Java</strong> and <strong>Spring Boot</strong>,
                                and I love building robust backend systems. I'm also exploring <strong>Kotlin</strong> for
                                modern application development and actively sharpening my <strong>Data Structures &amp; Algorithms</strong>
                                skills across multiple coding platforms.
                            </p>
                            <p>
                                When I'm not coding, I'm exploring new technologies, contributing to open-source projects,
                                and writing about cybersecurity and tech trends.
                            </p>
                        </div>
                        <div className="about-info-grid">
                            <div className="info-item">
                                <span className="info-icon"><FiCode /></span>
                                <div>
                                    <span class="info-label">Degree</span>
                                    <span class="info-value">{personalDetails.degree}</span>
                                </div>
                            </div>
                            <div className="info-item">
                                <span className="info-icon"><FiUser /></span>
                                <div>
                                    <span class="info-label">College</span>
                                    <span class="info-value">KIET, Ghaziabad</span>
                                </div>
                            </div>
                            <div className="info-item">
                                <span className="info-icon"><FiCalendar /></span>
                                <div>
                                    <span class="info-label">Year</span>
                                    <span class="info-value">{personalDetails.year}</span>
                                </div>
                            </div>
                            <div className="info-item">
                                <span className="info-icon"><FiMapPin /></span>
                                <div>
                                    <span class="info-label">Location</span>
                                    <span class="info-value">{personalDetails.location}</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="about-visual"
                    >
                        <div className="code-card">
                            <div className="code-header">
                                <div className="code-dots">
                                    <span className="dot red"></span>
                                    <span className="dot yellow"></span>
                                    <span className="dot green"></span>
                                </div>
                                <span className="code-title">pranjal.java</span>
                            </div>
                            <pre className="code-body">
                                <code>
                                    <span className="code-keyword">public class</span> <span className="code-class">Pranjal</span> {'{'}
                                    {'\n'}
                                    {'  '}<span className="code-keyword">String</span> name = <span className="code-string">"Pranjal Srivastava"</span>;{'\n'}
                                    {'  '}<span className="code-keyword">String</span> role = <span className="code-string">"Software Developer"</span>;{'\n'}
                                    {'  '}<span className="code-keyword">String[]</span> skills = {'{'}{'\n'}
                                    {'    '}<span className="code-string">"Java"</span>, <span className="code-string">"Spring Boot"</span>,{'\n'}
                                    {'    '}<span className="code-string">"DSA"</span>, <span className="code-string">"Kotlin"</span>{'\n'}
                                    {'  '}{'}'};{'\n'}
                                    {'  '}<span className="code-keyword">boolean</span> hardWorker = <span className="code-literal">true</span>;{'\n'}
                                    {'  '}<span className="code-keyword">boolean</span> openToWork = <span className="code-literal">true</span>;{'\n'}
                                    {'\n'}
                                    {'  '}<span className="code-keyword">void</span> <span className="code-function">code</span>() {'{'}{'\n'}
                                    {'    '}<span className="code-keyword">while</span>(alive) {'{'}{'\n'}
                                    {'      '}eat();{'\n'}
                                    {'      '}sleep();{'\n'}
                                    {'      '}code();{'\n'}
                                    {'      '}repeat();{'\n'}
                                    {'    '}{'}'}{'\n'}
                                    {'  '}{'}'}{'\n'}
                                    {'}'}
                                </code>
                            </pre>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
