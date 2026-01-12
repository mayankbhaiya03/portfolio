import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Zap } from "lucide-react";

const roles = [
    "MERN Stack Web Developer",
    "Data Analysis Enthusiast"
];

const Hero = () => {
    return (
        <section className="min-h-[90vh] flex items-center justify-center relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[120px]" />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="z-10 w-full max-w-5xl px-4"
            >
                <motion.div
                    className="glass p-10 md:p-16 rounded-3xl border border-white/10 shadow-2xl relative backdrop-blur-xl text-center"
                    animate={{ y: [0, -12, 0] }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                >
                    <div className="absolute top-0 right-0 p-6 opacity-20">
                        <Zap size={120} />
                    </div>

                    <h2 className="text-lg md:text-xl text-primary font-medium mb-4 tracking-wider uppercase flex items-center justify-center gap-3">
                        <span className="w-12 h-[1px] bg-primary"></span>
                        Welcome to my world
                    </h2>

                    {/* NAME */}
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight whitespace-nowrap">
                        I'm <TypingText text="Mayank Bhaiya" />
                    </h1>

                    {/* ROLE (TYPING LOOP) */}
                    <h3 className="text-xl md:text-2xl text-gray-300 mb-8 h-[32px]">
                        <RoleTyping />
                    </h3>

                    <div className="flex flex-wrap justify-center gap-4">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() =>
                                document
                                    .getElementById("projects")
                                    ?.scrollIntoView({ behavior: "smooth" })
                            }
                            className="bg-primary hover:bg-secondary text-white px-8 py-3 rounded-full font-medium transition-colors shadow-lg shadow-primary/25"
                        >
                            View Projects
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() =>
                                document
                                    .getElementById("contact")
                                    ?.scrollIntoView({ behavior: "smooth" })
                            }
                            className="px-8 py-3 rounded-full font-medium border border-white/20 hover:bg-white/5 transition-colors text-white"
                        >
                            Contact Me
                        </motion.button>
                    </div>
                </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 animate-bounce cursor-pointer"
                onClick={() =>
                    window.scrollTo({
                        top: window.innerHeight,
                        behavior: "smooth"
                    })
                }
            >
                <ArrowDown
                    className="text-gray-400 hover:text-white transition-colors"
                    size={32}
                />
            </motion.div>
        </section>
    );
};

/* NAME TYPING */
const TypingText = ({ text }) => {
    const container = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.08 }
        }
    };

    const child = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100
            }
        }
    };

    return (
        <motion.span
            className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600"
            variants={container}
            initial="hidden"
            animate="visible"
        >
            {Array.from(text).map((letter, index) => (
                <motion.span key={index} variants={child} className="inline-block">
                    {letter === " " ? "\u00A0" : letter}
                </motion.span>
            ))}
        </motion.span>
    );
};

/* ROLE TYPING LOOP */
const RoleTyping = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timeout = setTimeout(() => {
            setIndex((prev) => (prev + 1) % roles.length);
        }, 4500); // 👈 LONG PAUSE (4.5 seconds)

        return () => clearTimeout(timeout);
    }, [index]);

    return (
        <TypingText
            key={roles[index]} // forces re-typing animation
            text={roles[index]}
        />
    );
};

export default Hero;
