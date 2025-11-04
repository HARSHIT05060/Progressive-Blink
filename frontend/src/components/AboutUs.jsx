import React, { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

const AboutUs = () => {
    const [activeTab, setActiveTab] = useState('history');
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const images = [
        {
            url: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=900&h=900&fit=crop',
            alt: 'Security collaboration'
        },
        {
            url: 'https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?w=900&h=900&fit=crop',
            alt: 'Security team meeting'
        },
        {
            url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&h=900&fit=crop',
            alt: 'Modern security operations'
        },
        {
            url: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=900&h=900&fit=crop',
            alt: 'Professional security staff'
        }
    ];

    const tabs = [
        { id: 'history', label: 'History' },
        { id: 'description', label: 'Description' },
        { id: 'reviews', label: 'Reviews' }
    ];

    const tabContent = {
        history: `Welcome to Secury Solutions, your partner in comprehensive security services. With a commitment to excellence and a focus on innovation, we're dedicated to safeguarding your world. Our mission is to provide top‑notch security solutions that empower you to live and work with confidence. Established in 2005, SecureGuard Solutions was born out of a vision to redefine security in a rapidly changing world. Founded by Jane Anderson, a security industry veteran with a passion for protecting communities, our company has grown to become a trusted name in security services.`,
        description: `We deliver end‑to‑end protection across people, assets, and data. From on‑site presence to intelligent monitoring and rapid incident response, our teams pair modern technology with experienced professionals to create safer environments for organizations of all sizes.`,
        reviews: `"Professional, proactive, and reliable. Our risk profile improved within weeks." — Operations Director\n"Their team blends seamlessly with ours and their reporting is best‑in‑class." — Head of Facilities`
    };

    const progressData = [
        { label: 'Risk Reduction', value: 95 },
        { label: 'Incident Prevention', value: 90 },
        { label: 'Data Protection', value: 100 }
    ];

    const handlePrevImage = () => {
        setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const handleNextImage = () => {
        setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    return (
        <div className="bg-white text-slate-900 min-h-screen">
            {/* Header / Title */}
            <section className="w-full pt-14 pb-10 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-start justify-between">
                        <div className="overflow-hidden">
                            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight">
                                <span className="inline-block animate-fade-in">Company</span>
                                <span className="inline-block ml-3 animate-fade-in">Overview</span>
                            </h1>
                        </div>

                        <div className="mt-3 animate-fade-in">
                            <a href="#" className="group inline-flex items-center gap-2 text-sm font-medium text-slate-800 hover:text-slate-900 relative">
                                <span className="relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-current after:transition-all after:duration-300 group-hover:after:w-full">
                                    About Us
                                </span>
                                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-[3px]" strokeWidth={1.5} />
                            </a>
                        </div>
                    </div>

                    <div className="mt-6 border-t border-slate-200"></div>

                    <div className="mt-8 animate-fade-in">
                        <h2 className="text-xl sm:text-2xl md:text-3xl font-normal tracking-tight text-slate-600">
                            Discover Our Security Story
                        </h2>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="w-full pb-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                        {/* Left: Image with offset backdrop + arrows */}
                        <div className="relative w-full max-w-xl">
                            <div className="absolute -top-6 -left-6 w-3/4 h-3/4 bg-[#203556] rounded-sm"></div>
                            <div className="relative overflow-hidden  w-3/4 h-3/4">
                                <img
                                    src={images[currentImageIndex].url}
                                    alt={images[currentImageIndex].alt}
                                    className="w-full aspect-square object-cover rounded-sm shadow-sm transition-opacity duration-500"
                                />
                            </div>

                            <div className="mt-6 flex items-center gap-6 text-slate-800">
                                <button
                                    onClick={handlePrevImage}
                                    className="group inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-300 hover:bg-slate-50 transition"
                                    aria-label="Previous image"
                                >
                                    <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
                                </button>
                                <button
                                    onClick={handleNextImage}
                                    className="group inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-300 hover:bg-slate-50 transition"
                                    aria-label="Next image"
                                >
                                    <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
                                </button>
                                <span className="text-sm text-slate-500 ml-2">
                                    {currentImageIndex + 1} / {images.length}
                                </span>
                            </div>
                        </div>

                        {/* Right: Tabs, content, progress */}
                        <div className="w-full">
                            <div className="flex flex-col sm:flex-row gap-10">
                                {/* Tabs list */}
                                <div className="sm:w-48 shrink-0 space-y-4">
                                    {tabs.map((tab) => (
                                        <div
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`cursor-pointer text-base underline underline-offset-[3px] transition-colors duration-200 ${activeTab === tab.id
                                                    ? 'text-slate-900 font-semibold'
                                                    : 'text-slate-700 hover:text-slate-900'
                                                }`}
                                        >
                                            {tab.label}
                                        </div>
                                    ))}
                                </div>

                                {/* Tab content */}
                                <div className="flex-1 space-y-10">
                                    <div>
                                        <p className="text-slate-600 leading-7 whitespace-pre-line">
                                            {tabContent[activeTab]}
                                        </p>
                                    </div>

                                    {/* Progress */}
                                    <div className="space-y-7">
                                        {progressData.map((item, index) => (
                                            <div key={index} className="space-y-3">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm font-medium text-slate-700">{item.label}</span>
                                                    <span className="text-sm font-medium text-[#203556]">{item.value}%</span>
                                                </div>
                                                <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-[#203556] transition-all duration-1000 ease-out rounded-full"
                                                        style={{ width: `${item.value}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <style>{`
                @keyframes fade-in {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
                }
                .animate-fade-in {
                animation: fade-in 0.8s ease forwards;
                }
            `}</style>
        </div>
    );
};

export default AboutUs;