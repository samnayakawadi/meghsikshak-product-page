import { useState } from "react";
import siteData from "../../../../data.json";

import cloud from "./images/highlights/cloud.png";
import compliant from "./images/highlights/compliant.png";
import edit from "./images/highlights/edit.png";
import integrate from "./images/highlights/integrate.png";
import interfaceImg from "./images/highlights/interface.png";
import secure from "./images/highlights/secure.png";

const imageMap = {
    "highlights/cloud.png": cloud,
    "highlights/compliant.png": compliant,
    "highlights/edit.png": edit,
    "highlights/integrate.png": integrate,
    "highlights/interface.png": interfaceImg,
    "highlights/secure.png": secure,
};

/* Accent palette per card — cycles if more than 6 features added */
const accents = [
    { from: "#6366f1", to: "#8b5cf6", glow: "rgba(99,102,241,0.28)", light: "rgba(99,102,241,0.08)" },
    { from: "#8b5cf6", to: "#ec4899", glow: "rgba(139,92,246,0.28)", light: "rgba(139,92,246,0.08)" },
    { from: "#06b6d4", to: "#6366f1", glow: "rgba(6,182,212,0.28)", light: "rgba(6,182,212,0.08)" },
    { from: "#10b981", to: "#06b6d4", glow: "rgba(16,185,129,0.28)", light: "rgba(16,185,129,0.08)" },
    { from: "#f59e0b", to: "#ef4444", glow: "rgba(245,158,11,0.28)", light: "rgba(245,158,11,0.08)" },
    { from: "#ec4899", to: "#8b5cf6", glow: "rgba(236,72,153,0.28)", light: "rgba(236,72,153,0.08)" },
];

const Features = ({ darkMode }) => {
    const { sectionTitle, sectionSubtext, features } = siteData.productOverview;
    const [hovered, setHovered] = useState(null);
    const [activeTab, setActiveTab] = useState(null); /* mobile tap */

    return (
        <section
            id="highlights"
            className={`relative w-full py-20 px-6 md:px-16 overflow-hidden transition-colors duration-300 ${darkMode ? "bg-gray-950" : "bg-gradient-to-br from-white via-indigo-50/40 to-purple-50/60"
                }`}
        >
            <style>{`
                @keyframes ftBlob1 {
                    0%,100% { transform: translate(0,0) scale(1); }
                    40%      { transform: translate(60px,-40px) scale(1.1); }
                    70%      { transform: translate(-30px,50px) scale(0.93); }
                }
                @keyframes ftBlob2 {
                    0%,100% { transform: translate(0,0) scale(1); }
                    50%      { transform: translate(-70px,40px) scale(1.08); }
                }
                @keyframes ftCardIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                @keyframes ftShimmer {
                    0%   { background-position: 200% center; }
                    100% { background-position: -200% center; }
                }
                @keyframes ftIconSpin {
                    0%   { transform: rotate(0deg) scale(1); }
                    25%  { transform: rotate(-8deg) scale(1.1); }
                    75%  { transform: rotate(8deg)  scale(1.1); }
                    100% { transform: rotate(0deg) scale(1); }
                }
                @keyframes ftPulseRing {
                    0%   { transform: scale(0.85); opacity: 0.7; }
                    100% { transform: scale(1.6);  opacity: 0;   }
                }
                @keyframes ftNumberCount {
                    from { opacity: 0; transform: scale(0.5); }
                    to   { opacity: 1; transform: scale(1); }
                }
            `}</style>

            {/* ── Background decoration ── */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className={`absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full blur-3xl ${darkMode ? "bg-indigo-900/25" : "bg-indigo-200/40"
                    }`} style={{ animation: "ftBlob1 20s ease-in-out infinite" }} />
                <div className={`absolute -bottom-40 -left-32 w-96 h-96 rounded-full blur-3xl ${darkMode ? "bg-purple-900/20" : "bg-purple-200/40"
                    }`} style={{ animation: "ftBlob2 24s ease-in-out infinite" }} />
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-3xl ${darkMode ? "bg-cyan-900/15" : "bg-cyan-100/50"
                    }`} style={{ animation: "ftBlob1 16s ease-in-out infinite reverse" }} />

                {/* Dot grid */}
                <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle, ${darkMode ? "rgba(99,102,241,0.1)" : "rgba(99,102,241,0.065)"
                        } 1px, transparent 1px)`,
                    backgroundSize: "32px 32px",
                }} />

                {/* Diagonal lines */}
                <svg className="absolute inset-0 w-full h-full opacity-[0.025]" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="diag" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                            <line x1="0" y1="0" x2="0" y2="40" stroke={darkMode ? "white" : "#6366f1"} strokeWidth="0.5" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#diag)" />
                </svg>
            </div>

            {/* ── Section header ── */}
            <div className="relative z-10 text-center mb-16">
                {/* Pill */}


                <h2 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">
                    <span className="text-transparent bg-clip-text"
                        style={{ backgroundImage: "linear-gradient(135deg, #6366f1, #a855f7, #ec4899)" }}>
                        {sectionTitle}
                    </span>
                </h2>

                <p className={`text-base md:text-lg max-w-2xl mx-auto leading-relaxed ${darkMode ? "text-gray-400" : "text-gray-500"
                    }`}>
                    {sectionSubtext}
                </p>

                {/* Gradient rule */}
                <div className="mt-6 mx-auto w-20 h-1 rounded-full"
                    style={{ background: "linear-gradient(90deg,#6366f1,#a855f7,#ec4899)" }} />

                {/* Feature count badge */}
                <div className={`inline-flex items-center gap-1.5 mt-5 text-xs font-medium px-3 py-1 rounded-full ${darkMode ? "bg-gray-800 text-gray-400" : "bg-white text-gray-400 shadow-sm border border-gray-100"
                    }`}>
                    <i className="fa-solid fa-layer-group text-indigo-400 text-[10px]" />
                    {features.length} key capabilities
                </div>
            </div>

            {/* ── Feature cards ── */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6 w-full">
                {features.map((feature, i) => {
                    const acc = accents[i % accents.length];
                    const isHov = hovered === i || activeTab === i;

                    return (
                        <div
                            key={i}
                            className="group relative"
                            onMouseEnter={() => setHovered(i)}
                            onMouseLeave={() => setHovered(null)}
                            onClick={() => setActiveTab(activeTab === i ? null : i)}
                            style={{ animation: `ftCardIn 0.5s ease-out ${i * 0.07}s both` }}
                        >
                            {/* Glow layer */}
                            <div className="absolute -inset-1 rounded-3xl blur-xl transition-opacity duration-500 pointer-events-none"
                                style={{
                                    background: `radial-gradient(circle, ${acc.glow}, transparent 70%)`,
                                    opacity: isHov ? 1 : 0,
                                }} />

                            {/* Gradient border shell */}
                            <div className="relative h-full rounded-2xl transition-all duration-500"
                                style={{
                                    padding: "1.5px",
                                    background: isHov
                                        ? `linear-gradient(135deg, ${acc.from}, ${acc.to})`
                                        : darkMode
                                            ? "rgba(255,255,255,0.07)"
                                            : "rgba(99,102,241,0.12)",
                                }}>

                                {/* Card body */}
                                <div className={`relative h-full rounded-2xl p-6 flex flex-col gap-5 overflow-hidden transition-all duration-500 ${darkMode ? "bg-gray-900" : "bg-white"
                                    }`}>

                                    {/* Shimmer on hover */}
                                    {isHov && (
                                        <div className="absolute inset-0 pointer-events-none" style={{
                                            background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.05) 50%, transparent 70%)",
                                            backgroundSize: "200% 100%",
                                            animation: "ftShimmer 1.8s linear infinite",
                                        }} />
                                    )}

                                    {/* Corner number */}
                                    <div className="absolute top-4 right-4 text-[11px] font-black tabular-nums"
                                        style={{
                                            color: isHov ? acc.from : darkMode ? "rgba(255,255,255,0.12)" : "rgba(99,102,241,0.18)",
                                            transition: "color 0.3s",
                                        }}>
                                        {String(i + 1).padStart(2, "0")}
                                    </div>

                                    {/* Icon + title row */}
                                    <div className="flex items-center gap-4">
                                        {/* Icon container */}
                                        <div className="relative flex-shrink-0">
                                            {/* Pulse ring */}
                                            {isHov && (
                                                <div className="absolute inset-0 rounded-xl"
                                                    style={{
                                                        border: `2px solid ${acc.from}`,
                                                        animation: "ftPulseRing 1.2s ease-out infinite",
                                                    }} />
                                            )}
                                            <div className="w-13 h-13 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
                                                style={{
                                                    background: isHov
                                                        ? `linear-gradient(135deg, ${acc.from}, ${acc.to})`
                                                        : acc.light,
                                                    boxShadow: isHov ? `0 6px 20px ${acc.glow}` : "none",
                                                    animation: isHov ? "ftIconSpin 1.5s ease-in-out infinite" : "none",
                                                }}>
                                                <img
                                                    src={imageMap[feature.image]}
                                                    alt={feature.title}
                                                    className="w-6 h-6 object-contain transition-all duration-300"
                                                    style={{ filter: isHov ? "brightness(10)" : darkMode ? "brightness(2)" : "none" }}
                                                />
                                            </div>
                                        </div>

                                        {/* Title */}
                                        <h3 className="text-sm md:text-base font-bold leading-snug transition-colors duration-300"
                                            style={{
                                                color: isHov
                                                    ? acc.from
                                                    : darkMode ? "#f1f5f9" : "#1e293b",
                                            }}>
                                            {feature.title}
                                        </h3>
                                    </div>

                                    {/* Divider */}
                                    <div className="w-full h-px transition-all duration-300"
                                        style={{
                                            background: isHov
                                                ? `linear-gradient(90deg, ${acc.from}, ${acc.to}, transparent)`
                                                : darkMode ? "rgba(255,255,255,0.07)" : "rgba(99,102,241,0.1)",
                                        }} />

                                    {/* Description */}
                                    <p className={`text-sm leading-relaxed flex-1 ${darkMode ? "text-gray-400" : "text-gray-500"
                                        }`}>
                                        {feature.description}
                                    </p>

                                    {/* Bottom "Learn More" tag — slides up on hover */}
                                    {/* <div className={`flex items-center gap-1.5 text-xs font-semibold transition-all duration-300 ${isHov ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                                        }`}
                                        style={{ color: acc.from }}>
                                        <i className="fa-solid fa-circle-arrow-right text-sm" />
                                        Explore feature
                                    </div> */}

                                    {/* Bottom accent bar */}
                                    <div className="absolute bottom-0 left-0 right-0 h-0.5 transition-all duration-500 rounded-b-2xl"
                                        style={{
                                            background: `linear-gradient(90deg, ${acc.from}, ${acc.to})`,
                                            opacity: isHov ? 1 : 0,
                                            transform: isHov ? "scaleX(1)" : "scaleX(0)",
                                            transformOrigin: "left",
                                        }} />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* ── Bottom stats strip ── */}

        </section>
    );
};

export default Features;