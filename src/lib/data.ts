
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
    id: "project4",
    title: "WebAura",
    description: "A sleek, modern portfolio website to showcase projects and skills, built with the latest web technologies for a fast and interactive user experience.",
    techStack: ["Next.js", "React", "Tailwind CSS", "Three.js"],
    liveLink: "https://web-aura-phi.vercel.app/",
    githubLink: "#",
  },
  {
    id: "project5",
    title: "AuraX",
    description: "A cutting-edge platform for real-time data visualization and analytics, leveraging AI to provide deep insights.",
    techStack: ["Next.js", "TypeScript", "GraphQL", "D3.js"],
    liveLink: "#",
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
        date: "05/2025 – 06/2025",
        title: "Full Stack Developer - Intern",
        company: "8Queens Software and Technologies, Chennai, Tamilnadu",
        description: "Designed and developed web application modules using Vite, ReactJs, TailwindCSS, and modern frontend practices. Worked on backend components using FireBase, contributing to API development and server-side logic. Integrated RESTful APIs and worked with FireBase for handling data operations. Collaborated with senior developers on real-time client projects, following agile and version-control workflows using Git. Assisted in debugging, testing, and optimizing application performance for smoother user experience. Gained strong hands-on exposure to full stack development and real-world software engineering standards."
    },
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
        date: "2022 - 2026",
        title: "B.E Computer Science and Engineering",
        company: "Rohini College of Engineering and Technology, Kanniya Kumari, Tamilnadu",
        description: "Currently pursuing a degree in Computer Science and Engineering with a focus on software development and artificial intelligence. Achieved a GPA of 8.2."
    }
]
