import React from "react";
import { Parallax } from "react-parallax";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ContactUs = () => {
    return (
        <section className="bg-black text-white overflow-hidden">
            {/* --- Top Section --- */}
            <div className="max-w-6xl mx-auto px-6 py-24 relative">
                {/* Contact link top right */}
                <div className="absolute right-6 top-6">
                    <a
                        href="https://themes.pixelwars.org/secury/demo-01/services/"
                        className="text-sm font-medium text-blue-400 hover:text-blue-300 border-b border-blue-400 pb-[1px] transition"
                    >
                        Contact Us
                    </a>
                </div>

                {/* Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-6xl font-bold mb-4"
                >
                    Connect <span className="text-blue-400">Today</span>
                </motion.h1>

                {/* Subheading */}
                <motion.h2
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.7 }}
                    className="text-gray-400 text-xl border-t border-gray-700 pt-6"
                >
                    Connecting You to Protection
                </motion.h2>
            </div>

            {/* --- Parallax Section --- */}
            <Parallax
                strength={500}
                bgImage="https://themes.pixelwars.org/secury/demo-01/wp-content/uploads/sites/2/2023/09/set-security-cameras-watching-different-dirtections-3d-rendering.jpg"
                bgImageAlt="Security camera background"
            >
                <div className="relative bg-black/60">
                    <div className="max-w-5xl mx-auto px-6 py-36 text-center space-y-6">
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-4xl md:text-5xl font-semibold"
                        >
                            Have a project in mind?
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                            className="text-gray-300 text-lg"
                        >
                            Do not hesitate to say <span className="text-blue-400">Hello</span>
                        </motion.p>

                        <motion.a
                            href="#"
                            whileHover={{ scale: 1.05 }}
                            className="inline-flex items-center gap-2 border border-white text-white px-8 py-3 rounded-full hover:bg-blue-500 hover:border-blue-500 hover:text-white transition-all duration-300"
                        >
                            Let's Talk <ArrowRight className="w-4 h-4" />
                        </motion.a>
                    </div>
                </div>
            </Parallax>
        </section>
    );
};

export default ContactUs;
