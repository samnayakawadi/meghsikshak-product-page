import { useState } from "react";
import siteData from "../../../../data.json";

/* ── Per-card accent colours (cycles) ── */
const accents = [
    { from: "#7c3aed", via: "#ec4899", to: "#ef4444", glow: "rgba(124,58,237,0.35)" },
    { from: "#4f46e5", via: "#3b82f6", to: "#2dd4bf", glow: "rgba(79,70,229,0.35)" },
    { from: "#7c3aed", via: "#6366f1", to: "#60a5fa", glow: "rgba(99,102,241,0.35)" },
    { from: "#10b981", via: "#14b8a6", to: "#3b82f6", glow: "rgba(16,185,129,0.35)" },
    { from: "#6366f1", via: "#8b5cf6", to: "#ec4899", glow: "rgba(139,92,246,0.35)" },
    { from: "#3b82f6", via: "#6366f1", to: "#7c3aed", glow: "rgba(59,130,246,0.35)" },
    { from: "#2dd4bf", via: "#3b82f6", to: "#6366f1", glow: "rgba(45,212,191,0.35)" },
    { from: "#4ade80", via: "#2dd4bf", to: "#60a5fa", glow: "rgba(74,222,128,0.35)" },
    { from: "#8b5cf6", via: "#6366f1", to: "#3b82f6", glow: "rgba(139,92,246,0.35)" },
    { from: "#06b6d4", via: "#22d3ee", to: "#60a5fa", glow: "rgba(6,182,212,0.35)" },
    { from: "#7c3aed", via: "#ec4899", to: "#f87171", glow: "rgba(236,72,153,0.35)" },
    { from: "#0d9488", via: "#3b82f6", to: "#818cf8", glow: "rgba(13,148,136,0.35)" },
    { from: "#7c3aed", via: "#6366f1", to: "#3b82f6", glow: "rgba(124,58,237,0.35)" },
];

/* ── Individual feature card ── */
const FeatureCard = ({ icon, title, description, features, accentIdx, extraClasses, darkMode }) => {
    const [hovered, setHovered] = useState(false);
    const acc = accents[accentIdx % accents.length];

    return (
        <div
            className={`${extraClasses ?? ""} group relative`}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {/* Glow behind card */}
            <div
                className="absolute -inset-1 rounded-3xl blur-xl transition-opacity duration-500 pointer-events-none"
                style={{
                    background: `radial-gradient(circle, ${acc.glow}, transparent 70%)`,
                    opacity: hovered ? 0.9 : 0,
                }}
            />

            {/* Gradient border shell */}
            <div
                className="relative h-full rounded-2xl transition-all duration-500"
                style={{
                    padding: "1.5px",
                    background: `linear-gradient(135deg, ${acc.from}, ${acc.via}, ${acc.to})`,
                    boxShadow: hovered ? `0 20px 60px ${acc.glow}` : "none",
                }}
            >
                {/* Card body */}
                <div
                    className="relative h-full rounded-2xl overflow-hidden flex flex-col transition-all duration-500"
                    style={{
                        background: darkMode
                            ? hovered
                                ? "rgba(15,10,30,0.85)"
                                : "rgba(15,10,30,0.92)"
                            : hovered
                                ? "rgba(255,255,255,0.92)"
                                : "rgba(255,255,255,0.97)",
                        backdropFilter: "blur(12px)",
                    }}
                >
                    {/* Top gradient bar */}
                    <div
                        className="h-1.5 w-full flex-shrink-0"
                        style={{ background: `linear-gradient(90deg, ${acc.from}, ${acc.via}, ${acc.to})` }}
                    />

                    {/* Shimmer sweep */}
                    {hovered && (
                        <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                                background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.06) 50%, transparent 70%)",
                                backgroundSize: "200% 100%",
                                animation: "advShimmer 1.8s linear infinite",
                            }}
                        />
                    )}

                    {/* Content — centred */}
                    <div className="flex flex-col items-center text-center px-6 md:px-8 pt-8 pb-7 gap-5 flex-1">

                        {/* Icon circle */}
                        <div className="relative">
                            {/* Pulse ring */}
                            {hovered && (
                                <div
                                    className="absolute inset-0 rounded-2xl pointer-events-none"
                                    style={{
                                        border: `2px solid ${acc.from}`,
                                        animation: "advRingPulse 1.2s ease-out infinite",
                                    }}
                                />
                            )}
                            <div
                                className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300"
                                style={{
                                    background: hovered
                                        ? `linear-gradient(135deg, ${acc.from}, ${acc.to})`
                                        : darkMode
                                            ? "rgba(255,255,255,0.08)"
                                            : `linear-gradient(135deg, ${acc.from}22, ${acc.to}22)`,
                                    boxShadow: hovered ? `0 8px 28px ${acc.glow}` : "none",
                                    animation: hovered ? "advIconWobble 1.4s ease-in-out infinite" : "none",
                                }}
                            >
                                <i
                                    className={`${icon} text-2xl transition-all duration-300`}
                                    style={{
                                        color: hovered
                                            ? "#ffffff"
                                            : darkMode ? acc.from : acc.from,
                                    }}
                                />
                            </div>
                        </div>

                        {/* Title */}
                        <h3
                            className="text-xl md:text-2xl font-extrabold leading-snug transition-all duration-300"
                            style={{
                                color: hovered
                                    ? "transparent"
                                    : darkMode ? "#f1f5f9" : "#1e293b",
                                backgroundImage: hovered
                                    ? `linear-gradient(135deg, ${acc.from}, ${acc.via}, ${acc.to})`
                                    : "none",
                                WebkitBackgroundClip: hovered ? "text" : "unset",
                                WebkitTextFillColor: hovered ? "transparent" : "unset",
                            }}
                        >
                            {title}
                        </h3>

                        {/* Divider */}
                        <div
                            className="w-12 h-0.5 rounded-full flex-shrink-0 transition-all duration-300"
                            style={{
                                background: hovered
                                    ? `linear-gradient(90deg, ${acc.from}, ${acc.to})`
                                    : darkMode ? "rgba(255,255,255,0.1)" : "rgba(99,102,241,0.15)",
                                width: hovered ? "3rem" : "2rem",
                            }}
                        />

                        {/* Description */}
                        <p
                            className="text-sm md:text-base font-light leading-relaxed"
                            style={{ color: darkMode ? "rgba(203,213,225,0.85)" : "rgba(71,85,105,0.9)" }}
                        >
                            {description}
                        </p>

                        {/* Features list — always vertical, centred via w-fit wrapper trick */}
                        <div className="flex justify-center w-full mt-1">
                            <ul className="flex flex-col gap-2.5 w-fit">
                                {features.map((feat, j) => (
                                    <li
                                        key={j}
                                        className="flex items-center gap-2.5 text-sm"
                                        style={hovered ? {
                                            animation: `advFeatIn 0.3s ease-out ${j * 0.06}s both`,
                                        } : {}}
                                    >
                                        <span
                                            className="w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center"
                                            style={{
                                                background: `linear-gradient(135deg, ${acc.from}, ${acc.to})`,
                                                minWidth: "1rem",
                                            }}
                                        >
                                            <i className="fa-solid fa-check text-white" style={{ fontSize: "7px" }} />
                                        </span>
                                        <span style={{ color: darkMode ? "rgba(203,213,225,0.8)" : "rgba(51,65,85,0.85)" }}>
                                            {feat}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Hover tag */}
                        {/* <div
                            className="flex items-center gap-1.5 text-xs font-semibold transition-all duration-300 mt-auto pt-2"
                            style={{
                                color: acc.from,
                                opacity: hovered ? 1 : 0,
                                transform: hovered ? "translateY(0)" : "translateY(6px)",
                            }}
                        >
                            <i className="fa-solid fa-circle-arrow-right" />
                            Explore feature
                        </div> */}
                    </div>

                    {/* Bottom accent bar */}
                    <div
                        className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl transition-all duration-500"
                        style={{
                            background: `linear-gradient(90deg, ${acc.from}, ${acc.via}, ${acc.to})`,
                            opacity: hovered ? 1 : 0,
                            transform: hovered ? "scaleX(1)" : "scaleX(0)",
                            transformOrigin: "left",
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

/* ── Section header ── */
const SectionHeader = ({ sectionTitle, sectionBrand, sectionSubtext, darkMode }) => (
    <div
        className="relative w-full py-20 px-6 overflow-hidden"
        style={{
            background: darkMode
                ? "linear-gradient(135deg, #0f0a1e, #1e1b4b, #0f172a)"
                : "linear-gradient(135deg, #0f172a, #1e1b4b, #1e3a5f)",
        }}
    >
        {/* Animated orbs */}
        <div
            className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none"
            style={{ background: "rgba(139,92,246,0.2)", animation: "advOrb1 16s ease-in-out infinite" }}
        />
        <div
            className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full blur-3xl pointer-events-none"
            style={{ background: "rgba(59,130,246,0.18)", animation: "advOrb2 20s ease-in-out infinite" }}
        />
        <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-3xl pointer-events-none"
            style={{ background: "rgba(236,72,153,0.12)", animation: "advOrb1 12s ease-in-out infinite reverse" }}
        />

        {/* Dot grid */}
        <div
            className="absolute inset-0 pointer-events-none"
            style={{
                backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)",
                backgroundSize: "30px 30px",
            }}
        />

        {/* Pill badge */}
        <div className="relative z-10 flex flex-col items-center text-center gap-5">
            <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-bold tracking-widest uppercase"
                style={{
                    background: "rgba(139,92,246,0.15)",
                    borderColor: "rgba(139,92,246,0.35)",
                    color: "#c4b5fd",
                }}
            >
                <span
                    className="w-1.5 h-1.5 rounded-full bg-purple-400 inline-block"
                    style={{ animation: "advDotBlink 1.5s ease-in-out infinite" }}
                />
                Platform Features
            </div>

            {/* Heading */}
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-light leading-tight">
                <span
                    className="text-transparent bg-clip-text"
                    style={{
                        backgroundImage: darkMode
                            ? "linear-gradient(135deg, #a5b4fc, #c4b5fd, #a5b4fc)"
                            : "linear-gradient(135deg, #bfdbfe, #c4b5fd, #bfdbfe)",
                    }}
                >
                    {sectionTitle}{" "}
                </span>
                <span
                    className="font-extrabold text-transparent bg-clip-text"
                    style={{
                        backgroundImage: "linear-gradient(135deg, #c4b5fd, #f9a8d4, #c4b5fd)",
                        backgroundSize: "200% auto",
                        animation: "advShimmer 5s linear infinite",
                    }}
                >
                    {sectionBrand}
                </span>
            </h2>

            <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: "rgba(191,219,254,0.75)" }}>
                {sectionSubtext}
            </p>

            {/* Decorative line */}
            <div
                className="w-24 h-1 rounded-full"
                style={{ background: "linear-gradient(90deg, transparent, #a855f7, transparent)" }}
            />
        </div>
    </div>
);

/* ── Main component ── */
const AdvancedFeatures = ({ darkMode }) => {
    const { sectionTitle, sectionBrand, sectionSubtext, components } = siteData.advancedFeatures;

    return (
        <section id="features" className="w-full">
            <style>{`
                @keyframes advOrb1 {
                    0%,100% { transform: translate(0,0) scale(1); }
                    33%      { transform: translate(50px,-40px) scale(1.1); }
                    66%      { transform: translate(-30px,50px) scale(0.92); }
                }
                @keyframes advOrb2 {
                    0%,100% { transform: translate(0,0) scale(1); }
                    50%      { transform: translate(-60px,35px) scale(1.08); }
                }
                @keyframes advShimmer {
                    0%   { background-position: 200% center; }
                    100% { background-position: -200% center; }
                }
                @keyframes advIconWobble {
                    0%,100% { transform: scale(1)    rotate(0deg);  }
                    25%      { transform: scale(1.1)  rotate(-6deg); }
                    75%      { transform: scale(1.1)  rotate(6deg);  }
                }
                @keyframes advRingPulse {
                    0%   { transform: scale(0.88); opacity: 0.8; }
                    100% { transform: scale(1.55); opacity: 0;   }
                }
                @keyframes advDotBlink {
                    0%,100% { opacity: 1;   transform: scale(1);   }
                    50%      { opacity: 0.3; transform: scale(0.7); }
                }
                @keyframes advFeatIn {
                    from { opacity: 0; transform: translateX(-8px); }
                    to   { opacity: 1; transform: translateX(0);    }
                }
                @keyframes advCardIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to   { opacity: 1; transform: translateY(0);    }
                }
            `}</style>

            {/* Header */}
            <SectionHeader
                sectionTitle={sectionTitle}
                sectionBrand={sectionBrand}
                sectionSubtext={sectionSubtext}
                darkMode={darkMode}
            />

            {/* Cards grid */}
            <div
                className={`grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5 p-5 w-full transition-colors duration-300 ${darkMode ? "bg-gray-950" : "bg-slate-100"
                    }`}
            >
                {components.map((comp, i) => (
                    <FeatureCard
                        key={i}
                        icon={comp.icon}
                        title={comp.title}
                        description={comp.description}
                        features={comp.features}
                        accentIdx={i}
                        extraClasses={comp.extraClasses}
                        darkMode={darkMode}
                        style={{ animation: `advCardIn 0.5s ease-out ${i * 0.06}s both` }}
                    />
                ))}
            </div>
        </section>
    );
};

export default AdvancedFeatures;