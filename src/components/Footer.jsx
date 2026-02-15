import React from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { personalDetails } from '../data.jsx';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <p className="footer-text">
                        Designed & Built by <strong>{personalDetails.name}</strong>
                    </p>
                    <div className="footer-socials">
                        <a href={personalDetails.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                            <FiGithub />
                        </a>
                        <a href={personalDetails.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            <FiLinkedin />
                        </a>
                        <a href={`mailto:${personalDetails.email}`} aria-label="Email">
                            <FiMail />
                        </a>
                    </div>
                    <p className="footer-copy">&copy; {new Date().getFullYear()} {personalDetails.name}. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
