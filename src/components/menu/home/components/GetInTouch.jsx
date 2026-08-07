import { useState } from "react";
import getInTouchImage from "./images/getInTouch/contact-trans.png";
import siteData from "../../../../data.json";

/* ─────────────────────────────────────────────
   Contact Info Modal
───────────────────────────────────────────── */
const GetInTouchModal = ({ isOpen, onClose, darkMode }) => {
    const { modal } = siteData.getInTouch;
    if (!isOpen) return null;

    // Intelligently split the address string after "(C-DAC),"
    const splitIndex = modal.address.indexOf("(C-DAC),") !== -1
        ? modal.address.indexOf("(C-DAC),") + "(C-DAC),".length
        : modal.address.length;

    const addressLine1 = modal.address.substring(0, splitIndex).trim();
    const addressLine2 = modal.address.substring(splitIndex).trim();

    const rows = [
        {
            icon: "fa-solid fa-location-dot",
            color: "#f472b6",
            label: "Address",
            content: (
                <div className="text-sm leading-relaxed pr-4" style={{ color: darkMode ? "rgba(203,213,225,0.85)" : "rgba(255,255,255,0.88)" }}>
                    {/* Organization Name on its own line */}
                    <span className="block font-semibold mb-1" style={{ color: "rgba(255,255,255,0.95)" }}>
                        {addressLine1}
                    </span>
                    {/* The rest of the address on the next line */}
                    <span>{addressLine2}</span>
                    <a href={modal.addressMapUrl} target="_blank" rel="noreferrer"
                        className="ml-2 hover:opacity-70 transition-opacity text-pink-300">
                        <i className="fa-solid fa-arrow-up-right-from-square text-xs" />
                    </a>
                </div>
            ),
        },
        {
            icon: "fa-solid fa-envelope",
            color: "#34d399",
            label: "Email",
            content: (
                <div className="flex flex-col gap-1.5">
                    {modal.emails.map((email, i) => (
                        <a key={i} href={email.href}
                            className="text-sm font-medium flex items-center gap-1.5 hover:opacity-70 transition-opacity"
                            style={{ color: darkMode ? "#a5b4fc" : "rgba(255,255,255,0.9)" }}>
                            {email.encoded}
                            <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" />
                        </a>
                    ))}
                </div>
            ),
        },
        {
            icon: "fa-solid fa-phone",
            color: "#67e8f9",
            label: "Mobile",
            content: (
                <a href={modal.phone.href}
                    className="text-sm font-medium flex items-center gap-1.5 hover:opacity-70 transition-opacity"
                    style={{ color: darkMode ? "#a5b4fc" : "rgba(255,255,255,0.9)" }}>
                    {modal.phone.display}
                    <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" />
                </a>
            ),
        },
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.65)" }}
            onClick={onClose}>
            <style>{`
                @keyframes modalIn {
                    from { opacity: 0; transform: translateY(20px) scale(0.97); }
                    to   { opacity: 1; transform: translateY(0)     scale(1);    }
                }
                @keyframes gitShimmer {
                    0%   { background-position: 200% center; }
                    100% { background-position: -200% center; }
                }
            `}</style>

            <div className="relative w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl"
                style={{ animation: "modalIn 0.35s ease-out both" }}
                onClick={e => e.stopPropagation()}>

                {/* Gradient background */}
                <div className="absolute inset-0 pointer-events-none"
                    style={{
                        background: darkMode
                            ? "linear-gradient(145deg, #0f172a, #1e1b4b, #0f172a)"
                            : "linear-gradient(145deg, #4f46e5, #7c3aed, #db2777)",
                    }} />

                {/* Shimmer overlay */}
                <div className="absolute inset-0 pointer-events-none opacity-20"
                    style={{
                        background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.15) 50%, transparent 65%)",
                        backgroundSize: "200% 100%",
                        animation: "gitShimmer 4s linear infinite",
                    }} />

                {/* Blob decorations */}
                <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl pointer-events-none"
                    style={{ background: "rgba(139,92,246,0.3)" }} />
                <div className="absolute -bottom-16 -left-16 w-40 h-40 rounded-full blur-3xl pointer-events-none"
                    style={{ background: "rgba(59,130,246,0.25)" }} />

                {/* Content */}
                <div className="relative z-10 p-7 sm:p-8">
                    {/* Close */}
                    <button onClick={onClose}
                        className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
                        style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)" }}
                        onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.2)"}
                        onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
                        aria-label="Close">
                        <i className="fa-solid fa-xmark text-sm" />
                    </button>

                    {/* Header */}
                    <div className="flex items-center gap-3 mb-7">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
                            style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.2)" }}>
                            <i className="fa-solid fa-headset text-white text-base" />
                        </div>
                        <div>
                            <h3 className="text-xl font-extrabold text-white">Get in Touch</h3>
                            <p className="text-xs" style={{ color: "rgba(255,255,255,0.55)" }}>
                                We typically respond within 24 hours
                            </p>
                        </div>
                    </div>

                    {/* Info rows */}
                    <div className="flex flex-col gap-6 mb-7">
                        {rows.map((row, i) => (
                            <div key={i} className="flex gap-4 items-start">
                                {/* Icon badge */}
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                                    style={{ background: `${row.color}22`, border: `1px solid ${row.color}44` }}>
                                    <i className={`${row.icon} text-sm`} style={{ color: row.color }} />
                                </div>
                                <div className="flex-1">
                                    <p className="text-[10px] font-bold uppercase tracking-widest mb-1.5"
                                        style={{ color: "rgba(255,255,255,0.4)" }}>
                                        {row.label}
                                    </p>
                                    {row.content}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Divider */}
                    <div className="w-full h-px mb-6"
                        style={{ background: "rgba(255,255,255,0.1)" }} />

                    {/* Close button */}
                    <button onClick={onClose}
                        className="w-full py-3 rounded-2xl font-semibold text-sm text-white transition-all duration-200 active:scale-95"
                        style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)" }}
                        onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.2)"}
                        onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.12)"}>
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

/* ─────────────────────────────────────────────
   Main GetInTouch Section
───────────────────────────────────────────── */
const GetInTouch = ({ darkMode }) => {
    // Destructuring data dynamically from JSON
    const { sectionTitle, sectionSubtext, ctaLabel, modal } = siteData.getInTouch;
    const [modalOpen, setModalOpen] = useState(false);
    const [hovered, setHovered] = useState(false);

    // Quick access cards generated dynamically from the JSON
    const contactDetails = [
        {
            icon: "fa-solid fa-envelope",
            color: "#34d399",
            label: "Email Us",
            value: modal.emails[0].encoded, // Gets 'meghsikshak@cdac.in' from JSON
            href: modal.emails[0].href,
        },
        {
            icon: "fa-solid fa-phone",
            color: "#67e8f9",
            label: "Call Us",
            value: modal.phone.display, // Gets '+91 91825 61076' from JSON
            href: modal.phone.href,
        },
        {
            icon: "fa-solid fa-location-dot",
            color: "#f472b6",
            label: "Visit Us",
            value: "Hyderabad, Telangana",
            href: modal.addressMapUrl, // Gets the Google Maps link from JSON
        },
    ];

    return (
        <section
            id="contact"
            className="relative w-full overflow-hidden transition-colors duration-300"
            style={{
                background: darkMode
                    ? "linear-gradient(160deg, #0d0d1a 0%, #0f172a 50%, #0d0d1a 100%)"
                    : "linear-gradient(160deg, #4f46e5 0%, #7c3aed 40%, #2563eb 100%)",
            }}
        >
            <style>{`
                @keyframes gitBlob1 {
                    0%,100% { transform: translate(0,0) scale(1); }
                    40%      { transform: translate(50px,-40px) scale(1.1); }
                    70%      { transform: translate(-30px,50px) scale(0.92); }
                }
                @keyframes gitBlob2 {
                    0%,100% { transform: translate(0,0) scale(1); }
                    50%      { transform: translate(-60px,30px) scale(1.08); }
                }
                @keyframes gitImgFloat {
                    0%,100% { transform: translateY(0px)   rotate(0deg); }
                    33%      { transform: translateY(-10px)  rotate(1deg); }
                    66%      { transform: translateY(-5px)   rotate(-0.5deg); }
                }
                @keyframes gitShimmer {
                    0%   { background-position: 200% center; }
                    100% { background-position: -200% center; }
                }
                @keyframes gitCardIn {
                    from { opacity: 0; transform: translateY(12px); }
                    to   { opacity: 1; transform: translateY(0);    }
                }
                @keyframes gitPulse {
                    0%,100% { box-shadow: 0 0 0 0 rgba(99,102,241,0); }
                    50%      { box-shadow: 0 0 0 8px rgba(99,102,241,0.15); }
                }
            `}</style>

            {/* ── Background decorations ── */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full blur-3xl"
                    style={{
                        background: darkMode ? "rgba(79,70,229,0.1)" : "rgba(99,102,241,0.22)",
                        animation: "gitBlob1 22s ease-in-out infinite",
                    }} />
                <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full blur-3xl"
                    style={{
                        background: darkMode ? "rgba(59,130,246,0.08)" : "rgba(147,197,253,0.2)",
                        animation: "gitBlob2 26s ease-in-out infinite",
                    }} />
                <div className="absolute top-1/2 right-1/4 w-64 h-64 rounded-full blur-3xl"
                    style={{
                        background: darkMode ? "rgba(139,92,246,0.07)" : "rgba(216,180,254,0.2)",
                        animation: "gitBlob1 18s ease-in-out infinite reverse",
                    }} />

                {/* Dot grid */}
                <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,${darkMode ? 0.03 : 0.07}) 1px, transparent 1px)`,
                    backgroundSize: "32px 32px",
                }} />

                {/* Top shimmer line */}
                <div className="absolute top-0 inset-x-0 h-px" style={{
                    background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)",
                    animation: "gitShimmer 5s linear infinite",
                }} />
            </div>

            {/* ── Main content ── */}
            <div className="relative z-10 w-full px-6 sm:px-10 md:px-16 lg:px-24 py-16 sm:py-20 md:py-24">
                <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16 w-full">

                    {/* ── Left: Text + CTA + Contact cards ── */}
                    <div className="flex-1 text-center md:text-left">
                        {/* Pill badge */}
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] font-bold tracking-widest uppercase mb-5"
                            style={{
                                background: "rgba(255,255,255,0.08)",
                                borderColor: "rgba(255,255,255,0.18)",
                                color: "rgba(255,255,255,0.85)",
                            }}>
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                            Let's Connect
                        </div>

                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-white mb-5"
                            style={{ textShadow: "0 2px 20px rgba(0,0,0,0.2)" }}>
                            {sectionTitle}
                        </h2>

                        <p className="text-sm sm:text-base md:text-lg font-light leading-relaxed mb-8 max-w-lg mx-auto md:mx-0"
                            style={{ color: "rgba(255,255,255,0.7)" }}>
                            {sectionSubtext}
                        </p>

                        {/* CTA Button */}
                        <button
                            onClick={() => setModalOpen(true)}
                            onMouseEnter={() => setHovered(true)}
                            onMouseLeave={() => setHovered(false)}
                            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-sm text-white transition-all duration-300 mb-8"
                            style={{
                                background: hovered
                                    ? "rgba(255,255,255,0.25)"
                                    : "rgba(255,255,255,0.15)",
                                border: "1.5px solid rgba(255,255,255,0.35)",
                                backdropFilter: "blur(8px)",
                                transform: hovered ? "translateY(-2px)" : "translateY(0)",
                                boxShadow: hovered
                                    ? "0 12px 32px rgba(0,0,0,0.25)"
                                    : "0 4px 16px rgba(0,0,0,0.15)",
                                animation: "gitPulse 3s ease-in-out infinite",
                            }}>
                            <i className="fas fa-envelope text-sm" />
                            {ctaLabel}
                            <i className="fa-solid fa-arrow-right text-xs transition-transform duration-300"
                                style={{ transform: hovered ? "translateX(3px)" : "translateX(0)" }} />
                        </button>

                        {/* Organization Name Addition */}
                        <div className="mb-4">
                            <h3 className="text-base sm:text-lg font-bold tracking-wide" style={{ color: "rgba(255,255,255,0.95)" }}>
                                Centre for Development of Advanced Computing
                            </h3>
                        </div>

                        {/* Contact detail cards */}
                        <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 justify-center md:justify-start">
                            {contactDetails.map((c, i) => (
                                <a key={i} href={c.href} target="_blank" rel="noreferrer"
                                    className="flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group"
                                    style={{
                                        background: "rgba(255,255,255,0.07)",
                                        border: "1px solid rgba(255,255,255,0.12)",
                                        backdropFilter: "blur(8px)",
                                        animation: `gitCardIn 0.5s ease-out ${i * 0.1 + 0.3}s both`,
                                        textDecoration: "none",
                                    }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.background = "rgba(255,255,255,0.13)";
                                        e.currentTarget.style.transform = "translateY(-2px)";
                                        e.currentTarget.style.borderColor = `${c.color}44`;
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.background = "rgba(255,255,255,0.07)";
                                        e.currentTarget.style.transform = "translateY(0)";
                                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                                    }}>
                                    <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                                        style={{ background: `${c.color}20`, border: `1px solid ${c.color}35` }}>
                                        <i className={`${c.icon} text-xs`} style={{ color: c.color }} />
                                    </div>
                                    <div className="text-left min-w-0">
                                        <p className="text-[9px] font-bold uppercase tracking-widest"
                                            style={{ color: "rgba(255,255,255,0.4)" }}>{c.label}</p>
                                        <p className="text-xs font-semibold truncate"
                                            style={{ color: "rgba(255,255,255,0.85)" }}>{c.value}</p>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* ── Right: Image with decorations ── */}
                    <div className="flex-1 flex justify-center items-center relative">
                        {/* Glow behind image */}
                        <div className="absolute w-72 h-72 rounded-full blur-3xl pointer-events-none"
                            style={{
                                background: darkMode
                                    ? "rgba(99,102,241,0.15)"
                                    : "rgba(255,255,255,0.15)",
                            }} />

                        {/* Rotating orbit ring */}
                        <div className="absolute w-80 h-80 rounded-full pointer-events-none"
                            style={{
                                border: "1px dashed rgba(255,255,255,0.12)",
                                animation: "gitBlob1 20s linear infinite",
                            }} />

                        {/* Floating stat chips */}
                        {[
                            { icon: "fa-solid fa-clock", label: "24/7 Support", top: "5%", left: "-5%", delay: "0s" },
                            { icon: "fa-solid fa-bolt", label: "Quick Response", top: "75%", left: "-8%", delay: "0.5s" },
                            { icon: "fa-solid fa-circle-check", label: "Dedicated Team", top: "10%", right: "-5%", delay: "1s" },
                        ].map((chip, i) => (
                            <div key={i}
                                className="absolute flex items-center gap-2 px-3 py-1.5 rounded-full text-white text-xs font-semibold whitespace-nowrap"
                                style={{
                                    background: "rgba(255,255,255,0.12)",
                                    border: "1px solid rgba(255,255,255,0.2)",
                                    backdropFilter: "blur(8px)",
                                    top: chip.top, left: chip.left, right: chip.right,
                                    animation: `gitBlob2 ${5 + i}s ease-in-out ${chip.delay} infinite`,
                                }}>
                                <i className={`${chip.icon} text-[10px] text-indigo-200`} />
                                {chip.label}
                            </div>
                        ))}

                        {/* Main image */}
                        <img
                            src={getInTouchImage}
                            alt="Get In Touch"
                            className="relative z-10 w-56 sm:w-64 md:w-72 lg:w-80 object-contain"
                            style={{
                                animation: "gitImgFloat 7s ease-in-out infinite",
                                filter: darkMode ? "opacity(0.85) drop-shadow(0 20px 40px rgba(99,102,241,0.3))" : "drop-shadow(0 20px 40px rgba(0,0,0,0.25))",
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* ── Bottom info strip ── */}
            <div className="relative z-10 border-t px-6 sm:px-10 md:px-16 lg:px-24 py-5"
                style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
                    <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                        <i className="fa-solid fa-shield-halved mr-1.5" style={{ color: "rgba(167,139,250,0.7)" }} />
                        Your information is secure and will not be shared with third parties
                    </p>
                    <div className="flex items-center gap-4">
                        {/* Dynamic Email from JSON */}
                        <a href={modal.emails[0].href}
                            className="text-xs font-medium transition-opacity hover:opacity-70"
                            style={{ color: "rgba(255,255,255,0.55)" }}>
                            {modal.emails[0].encoded}
                        </a>
                        <span style={{ color: "rgba(255,255,255,0.2)" }}>·</span>
                        {/* Dynamic Phone from JSON */}
                        <a href={modal.phone.href}
                            className="text-xs font-medium transition-opacity hover:opacity-70"
                            style={{ color: "rgba(255,255,255,0.55)" }}>
                            {modal.phone.display}
                        </a>
                    </div>
                </div>
            </div>

            <GetInTouchModal isOpen={modalOpen} onClose={() => setModalOpen(false)} darkMode={darkMode} />
        </section>
    );
};

export default GetInTouch;