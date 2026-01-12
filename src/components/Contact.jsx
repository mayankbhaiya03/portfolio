import React from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, Github, Linkedin, Twitter } from "lucide-react";

const Contact = () => {
    return (
        <section id="contact" className="py-20 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute inset-0 bg-primary/5 blur-[120px] -z-10" />

            <div className="container mx-auto px-4 max-w-4xl">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-primary font-medium tracking-wider uppercase text-sm">
                        Get in Touch
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold mt-2 mb-6 text-white">
                        Let’s Work Together
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto text-lg">
                        Have a project in mind or just want to say hi? I’d love to hear from you.
                    </p>
                </motion.div>

                {/* Contact Card */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="glass p-10 rounded-3xl border border-white/10 shadow-xl"
                >
                    <div className="space-y-8">
                        {/* Email */}
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary">
                                <Mail size={20} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Email</p>
                                <a
                                    href="mailto:mayankbhaiya6@gmail.com"
                                    className="text-white font-medium hover:text-primary transition-colors"
                                >
                                    mayankbhaiya6@gmail.com
                                </a>
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary">
                                <Phone size={20} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Phone</p>
                                <a
                                    href="tel:+918767716639"
                                    className="text-white font-medium hover:text-primary transition-colors"
                                >
                                    +91 87677 16639
                                </a>
                            </div>
                        </div>

                        {/* Location */}
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary">
                                <MapPin size={20} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Location</p>
                                <p className="text-white font-medium">
                                    Nagpur, Maharashtra, India
                                </p>
                            </div>
                        </div>

                        {/* Send Message */}
                        <div className="pt-6">
                            <a href="mailto:mayankbhaiya6@gmail.com">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex items-center gap-2 bg-primary hover:bg-secondary text-white px-8 py-3 rounded-full font-medium transition-colors shadow-lg shadow-primary/25"
                                >
                                    Send Message
                                    <Send size={18} />
                                </motion.button>
                            </a>
                        </div>

                        {/* Social Links */}
                        <div className="pt-8 border-t border-white/10">
                            <p className="text-gray-400 mb-4">I hang out here too</p>
                            <div className="flex gap-6">
                                <a
                                    href="https://www.linkedin.com/in/mayank-bhaiya-004662290"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-white transition-colors"
                                    aria-label="LinkedIn"
                                >
                                    <Linkedin size={26} />
                                </a>

                                <a
                                    href="https://github.com/mayankbhaiya03"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-white transition-colors"
                                    aria-label="GitHub"
                                >
                                    <Github size={26} />
                                </a>

                                <a
                                    href="https://x.com/mayank_bhaiya03"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-white transition-colors"
                                    aria-label="X (Twitter)"
                                >
                                    <Twitter size={26} />
                                </a>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
