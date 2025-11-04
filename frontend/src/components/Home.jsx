import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, Facebook, Twitter, Instagram, ArrowDown } from "lucide-react";

const slides = [
    {
        id: 1,
        subtitle: "Peaceful Living Starts Here",
        title: "Experience the Confidence of Security",
        description:
            "Information Security: Information security is the practice of protecting sensitive data from unauthorized access, disclosure, or alteration.",
        image:
            "https://themes.pixelwars.org/secury/demo-01/wp-content/uploads/sites/2/2023/09/team-professional-cyber-security-guards-working-computers-surveillance-room.jpg",
    },
    {
        id: 2,
        subtitle: "Your Trusted Security Partner",
        title: "Empowering Security, Ensuring Trust",
        description:
            "Network Security: Network security focuses on securing communication networks to prevent unauthorized access and data breaches.",
        image:
            "https://themes.pixelwars.org/secury/demo-01/wp-content/uploads/sites/2/2023/09/security-camera-building-with-blur-city-background.jpg",
    },
    {
        id: 3,
        subtitle: "Ensuring Your Safety",
        title: "Experience Security Like Never Before!",
        description:
            "Physical Security: Physical security involves measures taken to protect physical assets, premises, and people.",
        image:
            "https://themes.pixelwars.org/secury/demo-01/wp-content/uploads/sites/2/2023/09/3d-internet-secuirty-badge.jpg",
    },
    {
        id: 4,
        subtitle: "Security Solutions for Every Need",
        title: "Fortifying Your Future with Security",
        description:
            "Social Engineering: This involves manipulating individuals into divulging confidential information or taking specific actions.",
        image:
            "https://themes.pixelwars.org/secury/demo-01/wp-content/uploads/sites/2/2023/09/businessman-scan-fingerprint-biometric-identity-approval-business-technology-safety-concept.jpg",
    },
];

const Home = () => {
    const [current, setCurrent] = useState(0);
    const containerRef = useRef(null);
    
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    // Parallax transforms
    const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
    const prevSlide = () =>
        setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 6000);
        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <div ref={containerRef} className="relative w-full h-screen overflow-hidden">
                {/* Background with Parallax */}
                <motion.div 
                    style={{ y: backgroundY }}
                    className="absolute inset-0 w-full h-[120%] -top-[10%] bg-black"
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={slides[current].id}
                            className="absolute inset-0 w-full h-full bg-cover bg-center"
                            initial={{ scale: 1.1, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            transition={{ duration: 1.2, ease: "easeInOut" }}
                            style={{
                                backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${slides[current].image})`,
                            }}
                        />
                    </AnimatePresence>
                </motion.div>

                {/* Content with Parallax */}
                <motion.div 
                    style={{ y: contentY, opacity }}
                    className="relative z-20 flex items-center h-full px-6 md:px-20"
                >
                    <div className="max-w-3xl">
                        <motion.p
                            key={slides[current].subtitle}
                            initial={{ y: 40, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-blue-300 text-lg mb-4"
                        >
                            {slides[current].subtitle}
                        </motion.p>

                        <motion.h1
                            key={slides[current].title}
                            initial={{ x: 100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.9, delay: 0.4 }}
                            className="text-white text-5xl md:text-7xl font-bold leading-tight mb-6"
                        >
                            {slides[current].title}
                        </motion.h1>

                        <motion.p
                            key={slides[current].description}
                            initial={{ y: 40, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.9, delay: 0.6 }}
                            className="text-white text-lg leading-relaxed"
                        >
                            <span className="font-semibold text-blue-300">
                                {slides[current].description.split(":")[0]}:
                            </span>{" "}
                            {slides[current].description.split(":")[1]}
                        </motion.p>
                    </div>
                </motion.div>

                {/* Social Icons */}
                <motion.div 
                    style={{ opacity }}
                    className="absolute left-6 top-1/2 transform -translate-y-1/2 flex flex-col space-y-4 z-30"
                >
                    <a href="#" className="text-white hover:text-blue-400 transition-colors">
                        <Facebook size={20} />
                    </a>
                    <a href="#" className="text-white hover:text-blue-400 transition-colors">
                        <Twitter size={20} />
                    </a>
                    <a href="#" className="text-white hover:text-blue-400 transition-colors">
                        <Instagram size={20} />
                    </a>
                </motion.div>

                {/* Scroll Down Indicator */}
                <motion.div 
                    style={{ opacity }}
                    className="absolute right-6 top-1/2 transform -translate-y-1/2 flex flex-col items-center z-30"
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                        className="flex flex-col items-center"
                    >
                        <span className="text-white text-xs tracking-widest mb-2 vertical-text">
                            SCROLL DOWN
                        </span>
                        <ArrowDown className="text-white" size={16} />
                    </motion.div>
                    <div className="w-px h-16 bg-white opacity-50 mt-4"></div>
                </motion.div>

                {/* Navigation */}
                <motion.button
                    style={{ opacity }}
                    onClick={prevSlide}
                    className="absolute left-8 bottom-8 z-30 w-12 h-12 rounded-full border border-white text-white hover:bg-white hover:text-black flex items-center justify-center transition-colors"
                >
                    <ChevronLeft size={24} />
                </motion.button>
                <motion.button
                    style={{ opacity }}
                    onClick={nextSlide}
                    className="absolute right-8 bottom-8 z-30 w-12 h-12 rounded-full bg-black text-white hover:bg-white hover:text-black flex items-center justify-center transition-colors"
                >
                    <ChevronRight size={24} />
                </motion.button>

                {/* Dots */}
                <motion.div 
                    style={{ opacity }}
                    className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-30"
                >
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrent(index)}
                            className={`w-3 h-3 rounded-full border transition-all duration-300 ${
                                current === index
                                    ? "bg-white border-white scale-125"
                                    : "bg-transparent border-gray-400"
                            }`}
                        />
                    ))}
                </motion.div>

                <style jsx>{`
                    .vertical-text {
                        writing-mode: vertical-rl;
                        text-orientation: mixed;
                        transform: rotate(180deg);
                    }
                `}</style>
            </div>


        </>
    );
};

export default Home;