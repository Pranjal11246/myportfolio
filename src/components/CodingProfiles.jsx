import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink } from 'react-icons/fi';
import { codingProfiles } from '../data.jsx';

const CodingProfiles = () => {
    return (
        <section className="section section-alt" id="coding">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="section-header"
                >
                    <span className="section-tag">04. Competitive</span>
                    <h2 className="section-title">Coding <span className="gradient-text">Profiles</span></h2>
                    <div className="section-line"></div>
                </motion.div>

                <div className="coding-grid">
                    {codingProfiles.map((profile, index) => (
                        <motion.a
                            key={index}
                            href={profile.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="coding-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            style={{ '--accent': profile.color }}
                        >
                            <div className="coding-icon" style={{ background: profile.bg }}>
                                {profile.icon}
                            </div>
                            <div className="coding-info">
                                <h3>{profile.name}</h3>
                                <span className="coding-handle">{profile.handle}</span>
                            </div>
                            <div className="coding-arrow">
                                <FiExternalLink />
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CodingProfiles;
