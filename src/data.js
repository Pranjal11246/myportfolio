import {
    FiGithub, FiLinkedin, FiMail, FiPhone, FiCode, FiCpu, FiDatabase, FiSmartphone, FiLayers, FiGitBranch
} from 'react-icons/fi';
import { SiLeetcode, SiGeeksforgeeks, SiCodechef, SiCodeforces, SiHackerrank } from 'react-icons/si';

export const personalDetails = {
    name: "Pranjal Srivastava",
    role: "Software Developer",
    tagline: "Aspiring Software Developer | ML Enthusiast | SpringBoot Developer",
    email: "pranjal11246@gmail.com",
    phone: "+91 8090865568",
    linkedin: "https://www.linkedin.com/in/pranjal-srivastava-9a1a17328",
    github: "https://github.com/Pranjal11246",
    college: "KIET Group of Institutions, Ghaziabad",
    degree: "B.Tech Computer Science",
    year: "2nd Year (2024–2028)",
    location: "Ghaziabad, India",
    roles: [
        'Aspiring Software Developer',
        'Spring Boot Developer',
        'ML Enthusiast',
        'Competitive Programmer',
        'Java & Kotlin Developer'
    ]
};

export const skills = [
    { name: "Java", level: 90, icon: <FiCode /> },
    { name: "Spring Boot", level: 80, icon: <FiLayers /> },
    { name: "DSA", level: 85, icon: <FiCpu /> },
    { name: "Kotlin", level: 70, icon: <FiSmartphone /> },
    { name: "Machine Learning", level: 65, icon: <FiDatabase /> },
    { name: "Git & GitHub", level: 80, icon: <FiGitBranch /> }
];

export const projects = [
    {
        title: "MINIPROJECT",
        desc: "A comprehensive web-based mini project built with HTML, demonstrating frontend development skills and responsive design principles.",
        tags: ["HTML", "CSS", "Web Dev"],
        link: "https://github.com/Pranjal11246/MINIPROJECT"
    },
    {
        title: "Java OOP Concepts",
        desc: "A structured collection of Object-Oriented Programming concepts implemented in Java — covering inheritance, polymorphism, abstraction, and encapsulation.",
        tags: ["Java", "OOP", "Core Concepts"],
        link: "https://github.com/Pranjal11246/Java_OOPS"
    },
    {
        title: "ML Projects",
        desc: "Machine Learning projects exploring various algorithms and data science techniques using Python, Jupyter Notebooks, and scikit-learn.",
        tags: ["Python", "ML", "Jupyter"],
        link: "https://github.com/Pranjal11246/ml-projects"
    },
    {
        title: "Algorithms in Java",
        desc: "Comprehensive collection of all major algorithms implemented in Java — sorting, searching, graphs, dynamic programming, and more.",
        tags: ["Java", "Algorithms", "DSA"],
        link: "https://github.com/Pranjal11246/Algorithms_in_Java"
    },
    {
        title: "NLP Course Work",
        desc: "Natural Language Processing coursework and projects — exploring text processing, sentiment analysis, and language models.",
        tags: ["NLP", "Python", "AI"],
        link: "https://github.com/Pranjal11246/KU_NLP_B1_Jan26"
    }
];

export const codingProfiles = [
    {
        name: "LeetCode",
        handle: "@pranjal_11246",
        url: "https://leetcode.com/u/pranjal_11246/",
        icon: <SiLeetcode />,
        color: "#FFA116",
        bg: "linear-gradient(135deg, #FFA116, #FF8C00)"
    },
    {
        name: "GeeksForGeeks",
        handle: "@pranjalbceu",
        url: "https://www.geeksforgeeks.org/user/pranjalbceu/",
        icon: <SiGeeksforgeeks />,
        color: "#2F8D46",
        bg: "linear-gradient(135deg, #2F8D46, #1a6b30)"
    },
    {
        name: "CodeChef",
        handle: "@pranjal_11246",
        url: "https://www.codechef.com/users/pranjal_11246",
        icon: <SiCodechef />,
        color: "#5B4638",
        bg: "linear-gradient(135deg, #5B4638, #8B6F5C)"
    },
    {
        name: "Codeforces",
        handle: "@pranjal_25",
        url: "https://codeforces.com/profile/pranjal_25",
        icon: <SiCodeforces />,
        color: "#1890FF",
        bg: "linear-gradient(135deg, #1890FF, #0050b3)"
    },
    {
        name: "HackerRank",
        handle: "@pranjal11246",
        url: "https://www.hackerrank.com/profile/pranjal11246",
        icon: <SiHackerrank />,
        color: "#00EA64",
        bg: "linear-gradient(135deg, #00EA64, #00b84c)"
    },
    {
        name: "GitHub",
        handle: "@Pranjal11246",
        url: "https://github.com/Pranjal11246",
        icon: <FiGithub />,
        color: "#8B5CF6",
        bg: "linear-gradient(135deg, #8B5CF6, #6D28D9)"
    }
];
