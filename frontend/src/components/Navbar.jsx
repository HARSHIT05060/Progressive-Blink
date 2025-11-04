import React, { useState, useEffect } from "react";
import { Search, Menu, X } from "lucide-react";
import logo from "../assets/logo.png"; // change filename as per your actual logo name


const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { name: "HOME", active: true },
        { name: "ABOUT US", active: false },
        { name: "SERVICES", active: false },
        { name: "PROJECTS", active: false },
        { name: "NEWS", active: false },
        { name: "CONTACT", active: false },
    ];

    return (
        <>
            {/* Fixed Navbar */}
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${isScrolled
                    ? "bg-black/90 backdrop-blur-md shadow-2xl border-b border-white/10"
                    : "bg-black/20 backdrop-blur-sm"
                    }`}
            >
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <div className="flex-shrink-0">
                            <img
                                src={logo}
                                alt="Progressive Blink"
                                className="h-14 md:h-[9rem] lg:h-18 w-auto object-contain cursor-pointer transition-transform duration-300 hover:scale-105"
                                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            />

                        </div>


                        {/* Navigation Items - Desktop */}
                        <div className="hidden lg:flex items-center">
                            {navItems.map((item, index) => (
                                <div key={index} className="relative group h-20 flex items-center">
                                    <a
                                        href="#"
                                        className={`relative z-10 text-sm font-semibold tracking-wider px-6 py-4 transition-all duration-300 ${item.active
                                            ? "text-white"
                                            : "text-gray-300 group-hover:text-white"
                                            }`}
                                    >
                                        {item.name}
                                    </a>

                                    {/* Active state background - keeps red */}
                                    <div
                                        className={`absolute top-0 left-0 right-0 px-1 h-full bg-red-600 transition-all duration-300 ease-in-out ${item.active ? "opacity-100" : "opacity-0"
                                            }`}
                                        style={{
                                            clipPath: "polygon(100% 0, 100% 100%, 0 calc(100% - 15px), 0 0)",
                                        }}
                                    ></div>

                                    {/* Hover state background - dark theme */}
                                    <div
                                        className="absolute top-0 left-0 right-0 px-1 h-full bg-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out transform -translate-y-full group-hover:translate-y-0"
                                        style={{
                                            clipPath: "polygon(100% 0, 100% 100%, 0 calc(100% - 15px), 0 0)",
                                        }}
                                    ></div>
                                </div>
                            ))}
                            <button
                                className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white transition-all duration-300 hover:scale-110"
                                aria-label="Search"
                            >
                                <Search size={20} />
                            </button>
                        </div>

                        {/* Right side actions */}
                        <div className="flex items-center space-x-4">
                            {/* Mobile Menu Toggle */}
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="lg:hidden p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white transition-all duration-300"
                                aria-label="Toggle menu"
                            >
                                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div
                    className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
                        }`}
                >
                    <div className="px-6 py-6 bg-black/95 backdrop-blur-xl border-t border-white/10">
                        <div className="space-y-2">
                            {navItems.map((item, index) => (
                                <a
                                    key={index}
                                    href="#"
                                    className={`block px-4 py-3 rounded-lg text-sm font-semibold tracking-wider transition-all duration-300 ${item.active
                                        ? "bg-red-600 text-white"
                                        : "text-gray-300 hover:bg-white/10 hover:text-white"
                                        }`}
                                >
                                    {item.name}
                                </a>
                            ))}
                        </div>
                        <button className="mt-6 w-full px-6 py-3 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-full transition-all duration-300">
                            Get Started
                        </button>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;