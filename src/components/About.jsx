import React from "react";
import { motion } from "framer-motion";
import { Code, Server, Layers, Globe } from "lucide-react";

const About = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 }
        }
    };

    const skills = [
        {
            icon: <Code size={24} />,
            title: "Frontend",
            desc: "HTML, CSS, JavaScript, React, Tailwind CSS"
        },
        {
            icon: <Server size={24} />,
            title: "Backend",
            desc: "Node.js, Express.js, REST APIs, JWT"
        },
        {
            icon: <Layers size={24} />,
            title: "Databases",
            desc: "MongoDB, MySQL"
        },
        {
            icon: <Globe size={24} />,
            title: "Languages & Tools",
            desc: "Java, Python, Git, GitHub"
        }
    ];


    return (
        <section className="py-20 relative" id="about">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="container mx-auto px-4"
            >
                {/* Heading */}
                <motion.div variants={itemVariants} className="text-center mb-16">
                    <span className="text-primary font-medium tracking-wider uppercase text-sm">
                        About Me
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold mt-2 mb-6 text-white">
                        Behind the Code
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <motion.div
                        variants={itemVariants}
                        className="space-y-6 text-gray-300 text-lg leading-relaxed"
                    >
                        <p>
                            I am a B.Tech student in Electronics & Computer Science with a strong
                            interest in MERN stack web development and data analysis. I focus on
                            building full-stack applications with clean architecture, user-centric
                            design, and secure backend logic.
                        </p>

                        <p>
                            I have experience developing REST APIs, implementing JWT-based
                            authentication, and designing responsive frontends using React.
                            Alongside web development, I actively explore data analysis using
                            Python libraries and continuously improve my problem-solving skills
                            through Data Structures and Algorithms.
                        </p>
                    </motion.div>

                    {/* Skills Grid */}
                    <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
                        {skills.map((skill, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ y: -5 }}
                                className="p-6 bg-white/5 rounded-2xl border border-white/5 transition-colors hover:bg-white/10"
                            >
                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-primary mb-4">
                                    {skill.icon}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">
                                    {skill.title}
                                </h3>
                                <p className="text-sm text-gray-400">
                                    {skill.desc}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
