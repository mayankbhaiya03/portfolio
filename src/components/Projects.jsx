import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Folder } from "lucide-react";

const projects = [
    {
        title: "Expense Tracker",
        description:
            "A full-stack expense tracking application with JWT-based authentication and strict user data isolation, ensuring users can securely manage their own expenses.",
        tags: ["React", "Node.js", "Express", "MongoDB", "JWT"],
        links: {
            demo: "https://expense-tracker-brown-kappa.vercel.app",
            code: "https://github.com/mayankbhaiya03/EXPENSE_TRACKER"
        },
        color: "from-blue-500 to-cyan-500"
    },
    {
        title: "Wanderlust",
        description:
            "A travel listing platform inspired by Airbnb, featuring user authentication, property listings, reviews, and image uploads with a secure backend architecture.",
        tags: ["Node.js", "Express", "MongoDB", "EJS", "Cloudinary"],
        links: {
            demo: "https://project2-t75p.onrender.com",
            code: "https://github.com/mayankbhaiya03/WanderLust"
        },
        color: "from-purple-500 to-pink-500"
    },
    {
        title: "Book Recommendation System",
        description:
            "A recommendation system that suggests books based on user preferences and similarity logic, built to explore data handling and analytical thinking.",
        tags: ["Python", "Pandas", "Streamlit", "Data Analysis"],
        links: {
            demo: "https://bookrecommendationsystem-4qc6cwmazsyj2sfdzpvswp.streamlit.app/",
            code: "https://github.com/mayankbhaiya03/Book_Recommendation_System"
        },
        color: "from-green-500 to-emerald-500"
    },
    {
        title: "Spotify UI Clone",
        description:
            "A responsive frontend clone of Spotify focusing on modern UI design, layout structure, and clean styling practices.",
        tags: ["HTML", "CSS", "JavaScript"],
        links: {
            demo: null,
            code: "https://github.com/mayankbhaiya03/Spotify-Clone"
        },
        color: "from-indigo-500 to-violet-500"
    },
    {
        title: "Simon Says Game",
        description:
            "An interactive browser-based game built using JavaScript to strengthen logic building, event handling, and DOM manipulation skills.",
        tags: ["JavaScript", "DOM", "Game Logic"],
        links: {
            demo: null,
            code: "https://github.com/mayankbhaiya03/Simon-Says-Game"
        },
        color: "from-orange-500 to-red-500"
    },
    {
        title: "Weather Widget",
        description:
            "A lightweight weather widget that fetches real-time weather data using public APIs and displays it in a clean UI.",
        tags: ["JavaScript", "API", "React"],
        links: {
            demo: null,
            code: "https://github.com/mayankbhaiya03/weather-widget"
        },
        color: "from-rose-500 to-orange-500"
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 }
    }
};

const Projects = () => {
    return (
        <section className="py-20" id="projects">
            <div className="container mx-auto px-4">
                <div className="mb-16 text-center">
                    <span className="text-primary font-medium tracking-wider uppercase text-sm">
                        Portfolio
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold mt-2 mb-6 text-white">
                        Featured Projects
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg whitespace-nowrap">
                        A collection of projects built while learning, experimenting, and improving as a developer.
                    </p>

                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ y: -10 }}
                            className="group relative bg-white/5 border border-white/5 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300"
                        >
                            <div className={`h-2 w-full bg-gradient-to-r ${project.color}`} />

                            <div className="p-8">
                                <div className="flex justify-between items-start mb-6">
                                    <div
                                        className={`p-3 rounded-lg bg-gradient-to-br ${project.color} bg-opacity-10 text-white`}
                                    >
                                        <Folder size={24} />
                                    </div>

                                    <div className="flex gap-4">
                                        {/* GitHub always visible */}
                                        <a
                                            href={project.links.code}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-gray-400 hover:text-white transition-colors"
                                        >
                                            <Github size={20} />
                                        </a>

                                        {/* Demo ONLY if deployed */}
                                        {project.links.demo && (
                                            <a
                                                href={project.links.demo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-gray-400 hover:text-white transition-colors"
                                            >
                                                <ExternalLink size={20} />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-gray-400 mb-6 line-clamp-3">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag, tagIndex) => (
                                        <span
                                            key={tagIndex}
                                            className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 text-gray-300 border border-white/5"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
