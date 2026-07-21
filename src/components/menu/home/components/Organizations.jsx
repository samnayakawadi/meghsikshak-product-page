import { useState } from "react";
import siteData from "../../../../data.json";

const iconBgMap = [
    { from: "#6366f1", to: "#8b5cf6" },
    { from: "#8b5cf6", to: "#ec4899" },
    { from: "#06b6d4", to: "#6366f1" },
];

const cardAccents = [
    { border: "from-indigo-500 via-purple-500 to-pink-500", glow: "rgba(99,102,241,0.25)" },
    { border: "from-purple-500 via-pink-500 to-rose-500", glow: "rgba(168,85,247,0.25)" },
    { border: "from-cyan-500 via-indigo-500 to-purple-500", glow: "rgba(6,182,212,0.25)" },
];

const Organizations = ({ darkMode }) => {
    const { sectionTitle, sectionHighlights, sectionSubtext, cards } = siteData.organizations;
    const [hovered, setHovered] = useState(null);

    return (
        <section
            id="organizations"
            className={`relative w-full py-20 px-6 md:px-16 overflow-hidden transition-colors duration-300 ${darkMode
                ? "bg-gray-900"
                : "bg-gradient-to-br from-slate-50 via-indigo-50/60 to-purple-50"
                }`}
        >
            {/* ── Decorative background blobs ── */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className={`absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl ${darkMode ? "bg-indigo-900/40" : "bg-indigo-200/50"
                    }`} style={{ animation: "orgBlob1 18s ease-in-out infinite" }} />
                <div className={`absolute -bottom-32 -right-16 w-80 h-80 rounded-full blur-3xl ${darkMode ? "bg-purple-900/30" : "bg-purple-200/50"
                    }`} style={{ animation: "orgBlob2 22s ease-in-out infinite" }} />
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-3xl ${darkMode ? "bg-pink-900/20" : "bg-pink-100/60"
                    }`} style={{ animation: "orgBlob1 14s ease-in-out infinite reverse" }} />

                {/* Dot grid */}
                <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle, ${darkMode ? "rgba(99,102,241,0.12)" : "rgba(99,102,241,0.07)"} 1px, transparent 1px)`,
                    backgroundSize: "36px 36px",
                }} />
            </div>

            <style>{`
                @keyframes orgBlob1 {
                    0%,100% { transform: translate(0,0) scale(1); }
                    33%      { transform: translate(40px,-30px) scale(1.1); }
                    66%      { transform: translate(-20px,40px) scale(0.92); }
                }
                @keyframes orgBlob2 {
                    0%,100% { transform: translate(0,0) scale(1); }
                    50%      { transform: translate(-50px,30px) scale(1.08); }
                }
                @keyframes cardShimmer {
                    0%   { background-position: 200% center; }
                    100% { background-position: -200% center; }
                }
                @keyframes iconPop {
                    0%,100% { transform: scale(1) rotate(0deg); }
                    50%      { transform: scale(1.12) rotate(6deg); }
                }
                @keyframes featureFadeIn {
                    from { opacity: 0; transform: translateX(-8px); }
                    to   { opacity: 1; transform: translateX(0); }
                }
            `}</style>

            {/* ── Section header ── */}
            <div className="relative z-10 text-center mb-16">
                {/* Pill label */}


                <h2 className="text-3xl md:text-5xl font-extrabold leading-tight px-4 mb-4">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
                        {sectionTitle}{" "}
                    </span>
                    {sectionHighlights.map((h, i) => (
                        <span key={i}>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 font-black">
                                {h}
                            </span>
                            {i < sectionHighlights.length - 1 && (
                                <span className={darkMode ? "text-gray-400" : "text-gray-500"}> and </span>
                            )}
                        </span>
                    ))}
                </h2>

                <p className={`text-base md:text-lg max-w-2xl mx-auto leading-relaxed ${darkMode ? "text-gray-400" : "text-gray-500"
                    }`}>
                    {sectionSubtext}
                </p>

                {/* Decorative line */}
                <div className="mt-6 mx-auto w-20 h-1 rounded-full"
                    style={{ background: "linear-gradient(90deg, #6366f1, #a855f7, #ec4899)" }} />
            </div>

            {/* ── Cards ── */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full">
                {cards.map((card, i) => {
                    const accent = cardAccents[i % cardAccents.length];
                    const icon = iconBgMap[i % iconBgMap.length];
                    const isHov = hovered === i;

                    return (
                        <div
                            key={i}
                            className="group relative cursor-default"
                            onMouseEnter={() => setHovered(i)}
                            onMouseLeave={() => setHovered(null)}
                        >
                            {/* Glow behind card */}
                            <div className="absolute -inset-1 rounded-3xl blur-xl transition-opacity duration-500 pointer-events-none"
                                style={{
                                    background: `linear-gradient(135deg, ${accent.glow}, transparent)`,
                                    opacity: isHov ? 1 : 0,
                                }} />

                            {/* Gradient border wrapper */}
                            <div className={`relative h-full rounded-3xl p-[1.5px] transition-all duration-500 ${isHov
                                ? `bg-gradient-to-br ${accent.border}`
                                : darkMode
                                    ? "bg-gray-700"
                                    : "bg-gradient-to-br from-indigo-100/80 to-purple-100/80"
                                }`}>
                                {/* Card body */}
                                <div className={`relative h-full rounded-3xl overflow-hidden transition-all duration-500 ${darkMode
                                    ? "bg-gray-800/95"
                                    : "bg-white/95"
                                    }`}
                                    style={{ backdropFilter: "blur(12px)" }}>

                                    {/* Top shimmer bar */}
                                    <div className={`h-1 w-full bg-gradient-to-r ${accent.border} transition-all duration-500 ${isHov ? "opacity-100" : "opacity-60"
                                        }`} />

                                    {/* Shimmer sweep on hover */}
                                    {isHov && (
                                        <div className="absolute inset-0 pointer-events-none" style={{
                                            background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.06) 50%, transparent 65%)",
                                            backgroundSize: "200% 100%",
                                            animation: "cardShimmer 1.8s linear infinite",
                                        }} />
                                    )}

                                    <div className="p-7 md:p-8">
                                        {/* Icon */}
                                        <div className="flex justify-center mb-6">
                                            <div className="relative">
                                                {/* Icon glow */}
                                                <div className="absolute inset-0 rounded-2xl blur-md transition-opacity duration-300"
                                                    style={{
                                                        background: `linear-gradient(135deg, ${icon.from}, ${icon.to})`,
                                                        opacity: isHov ? 0.5 : 0.2,
                                                    }} />
                                                <div className="relative w-16 h-16 rounded-2xl flex items-center justify-center"
                                                    style={{
                                                        background: `linear-gradient(135deg, ${icon.from}, ${icon.to})`,
                                                        animation: isHov ? "iconPop 1s ease-in-out infinite" : "none",
                                                        boxShadow: isHov ? `0 8px 24px ${accent.glow}` : "none",
                                                    }}>
                                                    <i className={`${card.icon} text-white text-2xl`} />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Title */}
                                        <h3 className={`text-xl md:text-2xl font-bold text-center mb-3 transition-colors duration-300 ${isHov
                                            ? "text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500"
                                            : darkMode ? "text-white" : "text-gray-800"
                                            }`}
                                            style={isHov ? { WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" } : {}}>
                                            {card.title}
                                        </h3>

                                        {/* Description */}
                                        <p className={`text-sm text-center mb-6 leading-relaxed ${darkMode ? "text-gray-400" : "text-gray-500"
                                            }`}>
                                            {card.description}
                                        </p>

                                        {/* Divider */}
                                        <div className={`w-full h-px mb-5 ${darkMode ? "bg-gray-700" : "bg-gray-100"
                                            }`} />

                                        {/* Features */}
                                        <ul className="space-y-3">
                                            {card.features.map((feat, j) => (
                                                <li key={j}
                                                    className={`flex items-start gap-3 text-sm ${darkMode ? "text-gray-300" : "text-gray-600"
                                                        }`}
                                                    style={isHov ? {
                                                        animation: `featureFadeIn 0.3s ease-out ${j * 0.06}s both`
                                                    } : {}}>
                                                    <span className="mt-0.5 w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center"
                                                        style={{
                                                            background: `linear-gradient(135deg, ${icon.from}, ${icon.to})`,
                                                            minWidth: "1rem",
                                                        }}>
                                                        <i className="fa-solid fa-check text-white" style={{ fontSize: "8px" }} />
                                                    </span>
                                                    {feat}
                                                </li>
                                            ))}
                                        </ul>

                                        {/* Bottom tag */}
                                        {/* <div className={`mt-6 flex justify-center transition-all duration-300 ${isHov ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                                            }`}>
                                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full"
                                                style={{
                                                    background: `linear-gradient(135deg, ${icon.from}22, ${icon.to}22)`,
                                                    color: icon.from,
                                                    border: `1px solid ${icon.from}44`,
                                                }}>
                                                <i className="fa-solid fa-arrow-right text-[10px]" />
                                                Learn More
                                            </span>
                                        </div> */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* ── Bottom decorative strip ── */}
            <div className="relative z-10 mt-16 flex justify-center gap-2">
                {cards.map((_, i) => (
                    <div key={i}
                        className="h-1 rounded-full transition-all duration-300"
                        style={{
                            width: hovered === i ? 32 : 8,
                            background: hovered === i
                                ? `linear-gradient(90deg, ${iconBgMap[i].from}, ${iconBgMap[i].to})`
                                : darkMode ? "rgba(255,255,255,0.15)" : "rgba(99,102,241,0.2)",
                        }} />
                ))}
            </div>
        </section>
    );
};

export default Organizations;