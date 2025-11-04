import { useEffect, useState } from 'react';
import {
    ArrowUpRight,
    Plus,
    Globe2,
    Activity,
    ScanLine,
    ShieldAlert
} from 'lucide-react';

export default function Service() {
    const [parallaxOffset, setParallaxOffset] = useState({ bg: 0, banner: 0 });

    useEffect(() => {
        let ticking = false;

        const updateParallax = () => {
            const scrolled = window.pageYOffset;

            // First parallax section
            const parallaxBg = document.getElementById('parallaxBg');
            if (parallaxBg) {
                const parentTop = parallaxBg.parentElement.offsetTop;
                const parentHeight = parallaxBg.parentElement.offsetHeight;
                const relativeScroll = scrolled - parentTop;

                if (relativeScroll > -parentHeight && relativeScroll < window.innerHeight + parentHeight) {
                    const offset = relativeScroll * 0.4;
                    setParallaxOffset(prev => ({ ...prev, bg: offset }));
                }
            }

            // Second parallax section
            const parallaxBanner = document.getElementById('parallaxBanner');
            if (parallaxBanner) {
                const parentTop = parallaxBanner.parentElement.offsetTop;
                const parentHeight = parallaxBanner.parentElement.offsetHeight;
                const relativeScroll = scrolled - parentTop;

                if (relativeScroll > -parentHeight && relativeScroll < window.innerHeight + parentHeight) {
                    const offset = relativeScroll * 0.3;
                    setParallaxOffset(prev => ({ ...prev, banner: offset }));
                }
            }

            ticking = false;
        };

        const requestTick = () => {
            if (!ticking) {
                window.requestAnimationFrame(updateParallax);
                ticking = true;
            }
        };

        window.addEventListener('scroll', requestTick, { passive: true });
        updateParallax();

        return () => window.removeEventListener('scroll', requestTick);
    }, []);

    const services = [
        'Security Consulting',
        'Alarm Systems and Monitoring',
        'Access Control',
        'E-Video Surveillance',
        'Security Training',
        'Retail Security'
    ];

    const stats = [
        { value: '100%', title: 'Assessment and Analysis' },
        { value: '95%', title: 'Strategy Development' },
        { value: '90%', title: 'Ongoing Improvement' }
    ];

    const processSteps = [
        {
            icon: Globe2,
            number: '1.',
            title: 'Identification of Assets',
            description: 'The first step is to identify what needs protection. This includes physical assets like buildings, equipment, and inventory, as well as digital assets like data, networks, and software, and human assets such as employees or VIPs.'
        },
        {
            icon: Activity,
            number: '2.',
            title: 'Threat Assessment',
            description: 'Evaluate potential threats that could harm the identified assets. Threats can be natural (e.g., earthquakes, floods), human (e.g., theft, cyberattacks), or environmental (e.g., fires, chemical spills).'
        },
        {
            icon: ScanLine,
            number: '3.',
            title: 'Vulnerability Assessment',
            description: 'Determine the weaknesses or vulnerabilities in the security of the assets. This involves assessing how susceptible each asset is to the identified threats.'
        },
        {
            icon: ShieldAlert,
            number: '4.',
            title: 'Risk Analysis',
            description: 'Calculate the level of risk by combining the likelihood of a threat occurring with the potential impact it would have on the asset. This helps prioritize security measures.'
        }
    ];

    const marqueeItems = [
        'Residential Security',
        'Transportation Security',
        'Fire and Life Safety',
        'Cybersecurity'
    ];

    return (
        <div className="antialiased bg-neutral-950 text-white selection:bg-white/10">
            {/* Services Overview */}
            <section className="w-full">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        {/* Left column */}
                        <div className="lg:col-span-6">
                            <div className="flex items-center gap-2 mb-6">
                                <a href="#" className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors group">
                                    <span className="border-b border-white/30 group-hover:border-white/60">All Services</span>
                                    <ArrowUpRight className="w-4 h-4" />
                                </a>
                            </div>

                            <h1 className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight">Protection Services</h1>

                            <div className="mt-6">
                                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Our Services, Your Peace of Mind</h2>
                                <p className="mt-3 text-white/70">
                                    At Secury, we offer a comprehensive range of security solutions designed to protect you, your assets, and your peace of mind.
                                </p>
                            </div>

                            {/* Lists */}
                            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {[0, 1].map((colIndex) => (
                                    <ul key={colIndex} className="space-y-3">
                                        {services.slice(colIndex * 3, (colIndex + 1) * 3).map((service, idx) => (
                                            <li key={idx}>
                                                <a href="#" className="flex items-start gap-3 group">
                                                    <Plus className="w-5 h-5 mt-0.5 text-white/70 group-hover:text-white transition-colors" strokeWidth={1.5} />
                                                    <span className="text-white/90 group-hover:text-white transition-colors">{service}</span>
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                ))}
                            </div>
                        </div>

                        {/* Right column (counters) */}
                        <div className="lg:col-span-6">
                            <div className="space-y-10">
                                {stats.map((stat, idx) => (
                                    <div key={idx}>
                                        <div
                                            className="text-5xl sm:text-8xl md:text-8xl font-semibold leading-none"
                                            style={{
                                                WebkitTextStroke: '2px rgba(255,255,255,0.28)',
                                                color: 'transparent'
                                            }}
                                        >
                                            {stat.value}
                                        </div>
                                        <div className="mt-4 border-t border-white/10 pt-4">
                                            <h3 className="text-lg font-medium text-white/90">{stat.title}</h3>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Parallax Background Marquee Section */}
            <section className="relative w-full h-[500px] overflow-hidden">
                {/* Background Image with Parallax */}
                <div
                    id="parallaxBg"
                    className="absolute inset-0 bg-cover bg-center h-[120%] top-[-10%] transition-transform duration-100 ease-out"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?auto=format&fit=crop&w=2000&q=80')",
                        transform: `translateY(${parallaxOffset.bg}px)`,
                        willChange: 'transform'
                    }}
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/50 to-black/60 z-[1]" />

                {/* Marquee Text */}
                <div className="relative z-[2] flex items-center h-full whitespace-nowrap overflow-hidden">
                    <div
                        className="inline-flex text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white/90"
                        style={{
                            animation: 'marquee 30s linear infinite',
                            willChange: 'transform'
                        }}
                    >
                        {[...marqueeItems, ...marqueeItems].map((item, idx) => (
                            <span key={idx} className="inline-flex items-center">
                                <span className="mx-8 drop-shadow-lg">{item}</span>
                                <span className="text-white/40">•</span>
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Parallax banner with process cards */}
            <section className="relative w-full h-auto border-t border-white/10 overflow-hidden">
                {/* Background image */}
                <div
                    id="parallaxBanner"
                    className="absolute inset-0 bg-center bg-cover h-[130%] top-[-15%] transition-transform duration-100 ease-out"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=2000&auto=format&fit=crop')",
                        transform: `translateY(${parallaxOffset.banner}px)`,
                        willChange: 'transform'
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/40 via-neutral-950/50 to-neutral-950" />

                {/* Content container */}
                <div className="relative w-full">
                    {/* Spacer for image visibility */}
                    <div className="h-[40vh] sm:h-[48vh] lg:h-[56vh]" />

                    {/* Process cards */}
                    <div className="w-full pb-16 pt-8">
                        <div className="max-w-7xl mx-auto px-6 sm:px-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                                {processSteps.map((step, idx) => {
                                    const Icon = step.icon;
                                    return (
                                        <div
                                            key={idx}
                                            className="relative rounded-2xl border border-white/10 p-6 bg-neutral-950/80 backdrop-blur-sm hover:bg-neutral-950/90 transition-colors"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                                                        <Icon className="w-5 h-5" strokeWidth={1.5} />
                                                    </div>
                                                    <span className="text-white/70 text-sm">{step.number}</span>
                                                </div>
                                            </div>
                                            <h3 className="mt-4 text-xl font-semibold tracking-tight">{step.title}</h3>
                                            <p className="mt-2 text-sm text-white/70">{step.description}</p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <style jsx>{`
            @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
            }
        `}</style>
        </div>
    );
}