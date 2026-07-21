import { useEffect, useState } from "react";
import CountUp from "react-countup";
import meghsikshak from "./images/hero/meghsikshak210720261209.png";
import siteData from "../../../../data.json";

/* ─────────────────────────────────────────────
   Aurora Background — pure CSS, zero canvas
   Smooth flowing indigo/blue/violet blobs only
───────────────────────────────────────────── */
const AuroraBackground = ({ darkMode }) => {
    const blobs = [
        {
            size: 700,
            top: "-20%", left: "-15%",
            color: darkMode ? "rgba(79,70,229,0.35)" : "rgba(99,102,241,0.45)",
            anim: "aurora1 22s ease-in-out infinite",
        },
        {
            size: 600,
            top: "40%", left: "60%",
            color: darkMode ? "rgba(37,99,235,0.28)" : "rgba(59,130,246,0.38)",
            anim: "aurora2 28s ease-in-out infinite",
        },
        {
            size: 500,
            top: "-10%", left: "50%",
            color: darkMode ? "rgba(109,40,217,0.22)" : "rgba(139,92,246,0.32)",
            anim: "aurora3 20s ease-in-out infinite",
        },
        {
            size: 450,
            top: "55%", left: "-10%",
            color: darkMode ? "rgba(29,78,216,0.2)" : "rgba(96,165,250,0.28)",
            anim: "aurora1 26s ease-in-out infinite reverse",
        },
        {
            size: 350,
            top: "20%", left: "30%",
            color: darkMode ? "rgba(67,56,202,0.18)" : "rgba(129,140,248,0.25)",
            anim: "aurora2 18s ease-in-out infinite reverse",
        },
        {
            size: 300,
            top: "70%", left: "75%",
            color: darkMode ? "rgba(91,33,182,0.16)" : "rgba(167,139,250,0.22)",
            anim: "aurora3 24s ease-in-out infinite",
        },
    ];

    return (
        <>
            {/* Solid base */}
            <div className="absolute inset-0 pointer-events-none" style={{
                background: darkMode
                    ? "linear-gradient(135deg,#0f0a1e 0%,#1e1b4b 45%,#0f172a 100%)"
                    : "linear-gradient(135deg,#312e81 0%,#3730a3 40%,#1e40af 100%)",
            }} />

            {/* Subtle dot grid */}
            <div className="absolute inset-0 pointer-events-none" style={{
                backgroundImage: darkMode
                    ? "radial-gradient(rgba(129,140,248,0.08) 1px, transparent 1px)"
                    : "radial-gradient(rgba(165,180,252,0.12) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
            }} />

            {/* Aurora blobs */}
            {blobs.map((b, i) => (
                <div key={i} className="absolute pointer-events-none" style={{
                    width: b.size,
                    height: b.size,
                    top: b.top,
                    left: b.left,
                    borderRadius: "50%",
                    background: `radial-gradient(circle, ${b.color} 0%, transparent 68%)`,
                    filter: "blur(60px)",
                    animation: b.anim,
                    willChange: "transform",
                }} />
            ))}
        </>
    );
};

/* ─────────────────────────────────────────────
   Animated Badge
───────────────────────────────────────────── */
const AnimatedBadge = ({ darkMode }) => (
    <div className="inline-flex items-center gap-2 mb-6">
        <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-semibold tracking-wider uppercase backdrop-blur-sm ${darkMode
            ? "bg-indigo-900/50 border-indigo-500/40 text-indigo-300"
            : "bg-white/15 border-white/30 text-white"
            }`} style={{ animation: "badgePulse 3s ease-in-out infinite" }}>
            <span className="w-2 h-2 rounded-full bg-emerald-400"
                style={{ animation: "dotBlink 1.5s ease-in-out infinite" }} />
            Enterprise Learning Platform
        </div>
    </div>
);

/* ─────────────────────────────────────────────
   Product Image Card
───────────────────────────────────────────── */
const ProductImageCard = ({ darkMode }) => {
    const pills = [
        { icon: "fa-solid fa-bolt", label: "Fast", top: "25%", left: "100%", delay: "0s" },
        { icon: "fa-solid fa-globe", label: "Multilingual", top: "5%", left: "90%", delay: "0.6s" },
        { icon: "fa-solid fa-cloud", label: "Cloud Ready", top: "88%", left: "82%", delay: "1.2s" },
    ];

    return (
        <div className="relative flex justify-center items-center w-full">
            {/* Glow halo */}
            <div className="absolute rounded-3xl pointer-events-none" style={{
                width: "calc(100% + 60px)", height: "calc(100% + 60px)",
                top: "-30px", left: "-30px",
                background: darkMode
                    ? "radial-gradient(ellipse, rgba(99,102,241,0.25) 0%, transparent 70%)"
                    : "radial-gradient(ellipse, rgba(99,102,241,0.3) 0%, transparent 70%)",
                filter: "blur(24px)",
                animation: "glowPulse 5s ease-in-out infinite",
            }} />

            {/* Dashed orbit */}
            <div className="absolute pointer-events-none" style={{
                width: "115%", height: "115%",
                border: `1px dashed rgba(${darkMode ? "129,140,248" : "165,180,252"},0.25)`,
                borderRadius: "50%",
                animation: "orbitSpin 30s linear infinite",
            }} />

            {/* Feature pills */}
            {/* {pills.map((p, i) => (
                <div key={i} className="absolute flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-xs font-semibold shadow-xl backdrop-blur-md border whitespace-nowrap z-20"
                    style={{
                        top: p.top, left: p.left,
                        background: darkMode ? "rgba(30,27,75,0.8)" : "rgba(49,46,129,0.6)",
                        borderColor: darkMode ? "rgba(129,140,248,0.35)" : "rgba(165,180,252,0.4)",
                        animation: `pillFloat 5s ease-in-out ${p.delay} infinite`,
                    }}>
                    <i className={`${p.icon} text-xs text-indigo-300`} /> {p.label}
                </div>
            ))} */}

            {/* Image */}
            <div className="relative z-10">
                <img src={meghsikshak} alt="MeghSikshak Platform"
                    className={`max-w-xs sm:max-w-sm md:max-w-md w-full rounded-2xl transition-all duration-300 ${darkMode ? "opacity-90" : "opacity-100"}`}
                    style={{
                        boxShadow: darkMode
                            ? "0 30px 80px rgba(79,70,229,0.4), 0 0 0 1px rgba(99,102,241,0.25)"
                            : "0 30px 80px rgba(29,78,216,0.45), 0 0 0 1px rgba(165,180,252,0.35)",
                        animation: "imageFloat 7s ease-in-out infinite",
                    }}
                />
            </div>
        </div>
    );
};

/* ─────────────────────────────────────────────
   Hero Stats
───────────────────────────────────────────── */
const HeroStats = ({ darkMode, mounted }) => {
    const stats = siteData.stats;

    return (
        <div className="relative z-10 w-full px-6 md:px-16 lg:px-24 pb-16 pt-8">
            {/* Divider */}
            <div className="w-full h-px mb-10" style={{
                background: "linear-gradient(90deg,transparent,rgba(129,140,248,0.4),rgba(165,180,252,0.6),rgba(129,140,248,0.4),transparent)",
            }} />

            {/* Label */}
            <div className="flex items-center gap-3 mb-8"
                style={{ animation: mounted ? "textReveal 0.7s ease-out 0.9s both" : "none" }}>
                <div className="h-px flex-1" style={{ background: "linear-gradient(90deg,transparent,rgba(129,140,248,0.35))" }} />
                <span className="text-xs font-bold tracking-[0.3em] uppercase" style={{ color: "rgba(165,180,252,0.6)" }}>
                    Platform at a Glance
                </span>
                <div className="h-px flex-1" style={{ background: "linear-gradient(90deg,rgba(129,140,248,0.35),transparent)" }} />
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
                {stats.map((stat, i) => (
                    <div key={i} className="group relative"
                        style={{ animation: mounted ? `chipAppear 0.5s ease-out ${i * 0.1 + 1.0}s both` : "none" }}>
                        {/* Border */}
                        <div className="relative h-full rounded-2xl overflow-hidden transition-all duration-400"
                            style={{
                                padding: "1.5px",
                                background: "linear-gradient(135deg,rgba(129,140,248,0.4),rgba(99,102,241,0.1))",
                            }}>
                            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                                style={{ background: "linear-gradient(135deg,#6366f1,#818cf8,#93c5fd)" }} />

                            {/* Glass body */}
                            <div className="relative h-full w-full rounded-2xl p-5 md:p-6 flex flex-col gap-4 transition-all duration-400"
                                style={{
                                    background: darkMode
                                        ? "rgba(15,10,30,0.6)"
                                        : "rgba(30,27,75,0.35)",
                                    backdropFilter: "blur(20px)",
                                    WebkitBackdropFilter: "blur(20px)",
                                    boxShadow: "inset 0 1px 0 rgba(165,180,252,0.12)",
                                }}>

                                {/* Icon */}
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-400 group-hover:scale-110 group-hover:rotate-6"
                                    style={{
                                        background: "rgba(99,102,241,0.2)",
                                        border: "1px solid rgba(129,140,248,0.25)",
                                    }}>
                                    <i className={`${stat.icon} text-sm`} style={{ color: "#a5b4fc" }} />
                                </div>

                                {/* Number */}
                                <div>
                                    <div className="flex items-baseline gap-0.5">
                                        <span className="text-3xl md:text-4xl font-black tracking-tighter text-white">
                                            <CountUp end={stat.value} separator={stat.separator || ""} duration={2.5 + i * 0.2} />
                                        </span>
                                        <span className="text-xl font-bold" style={{ color: "rgba(165,180,252,0.75)" }}>
                                            {stat.suffix || "+"}
                                        </span>
                                    </div>
                                    <p className="text-[10px] font-bold tracking-[0.22em] uppercase mt-1"
                                        style={{ color: "rgba(165,180,252,0.5)" }}>
                                        {stat.label}
                                    </p>
                                </div>

                                {/* Bottom bar on hover */}
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-all duration-400 origin-left"
                                    style={{ background: "linear-gradient(90deg,#6366f1,#818cf8,#93c5fd)" }} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

/* ─────────────────────────────────────────────
   Scroll Indicator
───────────────────────────────────────────── */
const ScrollIndicator = () => (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 pointer-events-none z-20"
        style={{ color: "rgba(165,180,252,0.4)", animation: "scrollBounce 2.5s ease-in-out infinite" }}>
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <i className="fa-solid fa-chevron-down text-xs" />
    </div>
);

/* ─────────────────────────────────────────────
   Contact Modal
───────────────────────────────────────────── */
const ContactModal = ({ isOpen, onClose, darkMode }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />
            <div className={`relative w-full max-w-lg rounded-3xl overflow-hidden border p-8 shadow-2xl ${darkMode ? "bg-gray-900/90 border-indigo-500/30 text-white" : "bg-white/95 border-indigo-200 text-indigo-900"
                }`} style={{ animation: "textReveal 0.4s ease-out" }}>
                <button onClick={onClose} className="absolute top-4 right-4 opacity-50 hover:opacity-100 transition-opacity">
                    <i className="fa-solid fa-xmark text-xl" />
                </button>
                <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center">
                        <i className="fa-solid fa-envelope-open-text text-white text-sm" />
                    </div>
                    Get in Touch
                </h2>
                <div className="space-y-6">
                    {[
                        { icon: "fa-solid fa-location-dot", color: "text-indigo-500", label: "Address", content: "Plot No. 6 & 7, Hardware Park, Sy No. 1/1, Srisailam Highway Pahadi Shareef, Via, Keshavagiri Post, Hyderabad, Telangana 501510" },
                        { icon: "fa-solid fa-envelope", color: "text-emerald-500", label: "Email", content: "meghsikshak@cdac.in\nchariot@cdac.in" },
                        { icon: "fa-solid fa-phone", color: "text-cyan-500", label: "Mobile", content: "+91 9182561076" },
                    ].map((row, i) => (
                        <div key={i} className="flex gap-4">
                            <i className={`${row.icon} ${row.color} mt-1`} />
                            <div>
                                <h4 className="font-bold text-xs uppercase tracking-widest opacity-50 mb-1">{row.label}</h4>
                                {row.content.split("\n").map((line, j) => (
                                    <p key={j} className="text-sm font-medium">{line}</p>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
                <button onClick={onClose} className="mt-8 w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all active:scale-95">
                    Close
                </button>
            </div>
        </div>
    );
};

/* ─────────────────────────────────────────────
   Keyframes
───────────────────────────────────────────── */
const HeroKeyframes = () => (
    <style>{`
        @keyframes aurora1 {
            0%,100% { transform: translate(0,0) scale(1);       }
            33%      { transform: translate(60px,-50px) scale(1.12); }
            66%      { transform: translate(-40px,60px) scale(0.9);  }
        }
        @keyframes aurora2 {
            0%,100% { transform: translate(0,0) scale(1);        }
            50%      { transform: translate(-80px,50px) scale(1.15); }
        }
        @keyframes aurora3 {
            0%,100% { transform: translate(0,0) scale(1);       }
            40%      { transform: translate(50px,70px) scale(1.1);   }
            80%      { transform: translate(-60px,-30px) scale(0.92); }
        }
        @keyframes glowPulse {
            0%,100% { opacity: 0.7; transform: scale(1);    }
            50%      { opacity: 1;   transform: scale(1.06); }
        }
        @keyframes orbitSpin {
            from { transform: rotate(0deg);   }
            to   { transform: rotate(360deg); }
        }
        @keyframes pillFloat {
            0%,100% { transform: translateY(0);    }
            50%      { transform: translateY(-8px); }
        }
        @keyframes imageFloat {
            0%,100% { transform: translateY(0px)  rotate(0deg);    }
            33%      { transform: translateY(-12px) rotate(0.5deg);  }
            66%      { transform: translateY(-6px)  rotate(-0.3deg); }
        }
        @keyframes badgePulse {
            0%,100% { box-shadow: 0 0 0   0 rgba(99,102,241,0);     }
            50%      { box-shadow: 0 0 14px 4px rgba(99,102,241,0.3); }
        }
        @keyframes dotBlink {
            0%,100% { opacity: 1; transform: scale(1);   }
            50%      { opacity: 0.4; transform: scale(0.8); }
        }
        @keyframes chipAppear {
            from { opacity: 0; transform: translateY(14px); }
            to   { opacity: 1; transform: translateY(0);    }
        }
        @keyframes scrollBounce {
            0%,100% { transform: translateX(-50%) translateY(0);   }
            50%      { transform: translateX(-50%) translateY(8px); }
        }
        @keyframes shimmerSweep {
            0%   { background-position: 200% center; }
            100% { background-position: -200% center; }
        }
        @keyframes textReveal {
            from { opacity: 0; transform: translateY(20px); }
            to   { opacity: 1; transform: translateY(0);    }
        }
        .hero-text-1 { animation: textReveal 0.6s ease-out 0.1s both; }
        .hero-text-2 { animation: textReveal 0.6s ease-out 0.25s both; }
        .hero-text-3 { animation: textReveal 0.6s ease-out 0.4s both; }
        .hero-text-4 { animation: textReveal 0.6s ease-out 0.55s both; }
        .hero-img    { animation: textReveal 0.8s ease-out 0.15s both; }
        .hero-heading-shimmer {
            background-size: 200% auto;
            animation: shimmerSweep 5s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
            *, *::before, *::after { animation-duration: 0.01ms !important; }
        }
    `}</style>
);

/* ─────────────────────────────────────────────
   MAIN HERO
───────────────────────────────────────────── */
const Hero = ({ darkMode }) => {
    const { heading, subtext, ctaButtons } = siteData.hero;
    const [mounted, setMounted] = useState(false);
    const [isContactOpen, setIsContactOpen] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setMounted(true), 50);
        return () => clearTimeout(t);
    }, []);

    const handleCtaClick = (e, btn) => {
        if (btn.label.toLowerCase().includes("get in touch")) {
            e.preventDefault();
            setIsContactOpen(true);
        }
    };

    return (
        <section id="home" className="pt-16">
            <HeroKeyframes />
            <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} darkMode={darkMode} />

            <div className="relative w-full overflow-hidden">

                {/* ── Clean aurora background — no canvas, no white ── */}
                <AuroraBackground darkMode={darkMode} />

                {/* ── Hero content ── */}
                <div className={`relative z-10 w-full transition-opacity duration-500 ${mounted ? "opacity-100" : "opacity-0"}`}>
                    <div className="w-full px-6 md:px-16 lg:px-24 pt-14 md:pt-20 pb-6">
                        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16 w-full">

                            {/* Text */}
                            <div className="flex-1 text-white">
                                <div className="hero-text-1">
                                    <AnimatedBadge darkMode={darkMode} />
                                </div>

                                <h1 className="hero-text-2 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
                                    <span className="hero-heading-shimmer text-transparent bg-clip-text" style={{
                                        backgroundImage: darkMode
                                            ? "linear-gradient(135deg,#a5b4fc,#818cf8,#93c5fd,#a5b4fc)"
                                            : "linear-gradient(135deg,#ffffff,#e0e7ff,#bfdbfe,#ffffff)",
                                    }}>
                                        {heading}
                                    </span>
                                </h1>

                                <div className="hero-text-3 mt-5 space-y-2 pl-4 border-l-2"
                                    style={{ borderColor: "rgba(129,140,248,0.35)" }}>
                                    {subtext.map((line, i) => (
                                        <p key={i} className="text-base md:text-lg font-light leading-relaxed"
                                            style={{ color: darkMode ? "rgba(199,210,254,0.8)" : "rgba(255,255,255,0.85)" }}>
                                            {line}
                                        </p>
                                    ))}
                                </div>

                                <div className="hero-text-4 mt-7 flex flex-wrap gap-4">
                                    {ctaButtons.map((btn, i) => (
                                        <a key={i} href={btn.href}
                                            onClick={(e) => handleCtaClick(e, btn)}
                                            target={btn.target || "_self"}
                                            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                                            style={btn.style === "primary" ? {
                                                background: "linear-gradient(135deg,#14b8a6,#06b6d4)",
                                            } : {
                                                background: "rgba(79,70,229,0.35)",
                                                border: "1px solid rgba(129,140,248,0.4)",
                                                backdropFilter: "blur(8px)",
                                            }}>
                                            <i className={`${btn.icon} group-hover:scale-110 transition-transform duration-200`} />
                                            {btn.label}
                                        </a>
                                    ))}
                                </div>
                            </div>

                            {/* Image */}
                            <div className="hero-img flex-1 flex justify-center">
                                <ProductImageCard darkMode={darkMode} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Stats ── */}
                <HeroStats darkMode={darkMode} mounted={mounted} />

                {/* Bottom fade */}
                <div className="absolute bottom-0 inset-x-0 h-24 pointer-events-none z-10" style={{
                    background: darkMode
                        ? "linear-gradient(to top,#0f172a,transparent)"
                        : "linear-gradient(to top,rgba(30,64,175,0.25),transparent)",
                }} />

                <ScrollIndicator />
            </div>
        </section>
    );
};

export default Hero;