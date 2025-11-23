import { Code, Database, Globe, Layers, LucideIcon, Rocket, Server } from "lucide-react";

export const skills = [
  {
    category: "Frontend",
    icon: Layers,
    list: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend",
    icon: Server,
    list: ["Node.js", "Express", "Python", "Firebase", "REST APIs", "GraphQL"],
  },
  {
    category: "Databases",
    icon: Database,
    list: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Firestore"],
  },
  {
    category: "DevOps & Tools",
    icon: Rocket,
    list: ["Docker", "Git & GitHub", "Vercel", "Netlify", "CI/CD", "Webpack"],
  },
  {
    category: "AI & Machine Learning",
    icon: Code,
    list: ["Genkit", "LangChain", "Gemini", "OpenAI API", "TensorFlow.js"],
  },
    {
    category: "Web3",
    icon: Globe,
    list: ["Solidity", "Hardhat", "Ethers.js", "Web3.js", "IPFS"],
  },
];

export const projects = [
  {
    id: "project1",
    title: "AI-Powered Analytics Dashboard",
    description: "A comprehensive dashboard that leverages AI to provide deep insights into user behavior and business metrics. Built with Next.js and a Python backend.",
    techStack: ["Next.js", "React", "Tailwind CSS", "Recharts", "Python", "Gemini API"],
    liveLink: "#",
    githubLink: "#",
  },
  {
    id: "project2",
    title: "Decentralized E-commerce Platform",
    description: "A mobile-first e-commerce app built on blockchain technology, enabling secure and transparent transactions between buyers and sellers.",
    techStack: ["React Native", "Solidity", "Ethers.js", "IPFS", "The Graph"],
    liveLink: "#",
    githubLink: "#",
  },
  {
    id: "project3",
    title: "Real-time Code Collaboration Tool",
    description: "A web-based platform for developers to collaborate on code in real-time, featuring a shared editor, chat, and project management tools.",
    techStack: ["React", "Node.js", "WebSocket", "MongoDB", "Docker"],
    liveLink: "#",
    githubLink: "#",
  },
  {
    id: "project4",
    title: "Gokul Bala S Portfolio",
    description: "A sleek, modern portfolio website to showcase projects and skills, built with the latest web technologies for a fast and interactive user experience.",
    techStack: ["Next.js", "React", "Tailwind CSS", "Three.js"],
    liveLink: "https://web-aura-phi.vercel.app/",
    githubLink: "#",
  },
  {
    id: "project5",
    title: "3D Solar System",
    description: "An interactive 3D model of the solar system, built with Three.js and React, showcasing planetary orbits and information.",
    techStack: ["React", "Three.js", "Tailwind CSS"],
    liveLink: "https://space-x-lovat-three.vercel.app/",
    githubLink: "#",
  },
  {
    id: "project6",
    title: "PromoSnap",
    description: "A web app to generate promotional materials for events and marketing campaigns.",
    techStack: ["React", "Firebase", "Tailwind CSS"],
    liveLink: "https://promosnap.netlify.app/",
    githubLink: "#",
  },
];

export const timeline = [
    {
        date: "2021 - Present",
        title: "Senior Full Stack Developer",
        company: "Innovatech Solutions",
        description: "Leading development of scalable web applications using MERN stack and AI integrations. Mentoring junior developers and driving architectural decisions."
    },
    {
        date: "2019 - 2021",
        title: "Mid-level Software Engineer",
        company: "CodeCrafters Inc.",
        description: "Developed and maintained client-side and server-side logic for various projects. Specialized in building responsive UIs with React and robust APIs with Node.js."
    },
    {
        date: "2018 - 2019",
        title: "Junior Frontend Developer",
        company: "Web Wizards Agency",
        description: "Translated UI/UX design wireframes to actual code that will produce visual elements of the application. Worked with senior developers to build features."
    },
    {
        date: "2014 - 2018",
        title: "Bachelor of Science in Computer Science",
        company: "University of Technology",
        description: "Graduated with honors, focusing on software engineering, algorithms, and artificial intelligence. Active member of the coding club."
    }
]
