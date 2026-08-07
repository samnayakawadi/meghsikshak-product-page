import cdac from "./images/cdac_white.png";
import siteData from "../../data.json";

const Footer = ({ darkMode }) => {
    const { orgName, orgSubtext, socialLinks } = siteData.footer;

    return (
        <footer
            className="relative w-full overflow-hidden"
            style={{
                background: darkMode
                    ? "linear-gradient(160deg, #0d0d1a 0%, #0f172a 60%, #0d0d1a 100%)"
                    : "linear-gradient(160deg, #1e1b4b 0%, #312e81 50%, #1e1b4b 100%)",
            }}
        >
            <style>{`
                @keyframes ftBlob {
                    0%,100% { transform: translate(0,0) scale(1); }
                    50%      { transform: translate(30px,-20px) scale(1.08); }
                }
                @keyframes ftShimmer {
                    0%   { background-position: 200% center; }
                    100% { background-position: -200% center; }
                }
                @keyframes ftSocialHover {
                    from { transform: translateY(0) scale(1); }
                    to   { transform: translateY(-3px) scale(1.15); }
                }
            `}</style>

            {/* ── Subtle background blobs ── */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full blur-3xl"
                    style={{
                        background: darkMode ? "rgba(79,70,229,0.1)" : "rgba(99,102,241,0.15)",
                        animation: "ftBlob 20s ease-in-out infinite",
                    }} />
                <div className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full blur-3xl"
                    style={{
                        background: darkMode ? "rgba(59,130,246,0.08)" : "rgba(139,92,246,0.12)",
                        animation: "ftBlob 26s ease-in-out infinite reverse",
                    }} />

                {/* Top shimmer line */}
                <div className="absolute top-0 inset-x-0 h-px"
                    style={{
                        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
                        animation: "ftShimmer 6s linear infinite",
                    }} />

                {/* Dot grid */}
                <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,${darkMode ? 0.025 : 0.04}) 1px, transparent 1px)`,
                    backgroundSize: "32px 32px",
                }} />
            </div>

            {/* ── Content ── */}
            <div className="relative z-10 w-full px-6 pt-14 pb-10 flex flex-col items-center gap-8">

                {/* Logo */}
                <div className="relative">
                    <div className="absolute inset-0 rounded-full blur-2xl -z-10 scale-150"
                        style={{ background: "rgba(99,102,241,0.12)" }} />
                    <img
                        src={cdac}
                        width="150"
                        alt="CDAC Logo"
                        className="relative z-10 transition-transform duration-300 hover:scale-105"
                        style={{ filter: "brightness(1.05)" }}
                    />
                </div>

                {/* Org info */}
                <div className="text-center max-w-md">
                    <h3 className="font-bold text-base md:text-lg text-white tracking-wide leading-snug">
                        {orgName}
                    </h3>
                    <p className="mt-1.5 text-xs md:text-sm leading-relaxed"
                        style={{ color: "rgba(255,255,255,0.5)" }}>
                        {orgSubtext}
                    </p>
                </div>

                {/* Divider */}
                <div className="w-full max-w-md flex items-center gap-4">
                    <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }} />
                    <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />
                </div>

                {/* Social links */}
                <div className="flex items-center gap-3">
                    {socialLinks.map((link, i) => (
                        <a
                            key={i}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={link.label}
                            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300"
                            style={{
                                background: "rgba(255,255,255,0.07)",
                                border: "1px solid rgba(255,255,255,0.1)",
                                color: "rgba(255,255,255,0.6)",
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.background = "rgba(255,255,255,0.14)";
                                e.currentTarget.style.borderColor = "rgba(255,255,255,0.22)";
                                e.currentTarget.style.color = "rgba(255,255,255,1)";
                                e.currentTarget.style.transform = "translateY(-3px) scale(1.1)";
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.background = "rgba(255,255,255,0.07)";
                                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                                e.currentTarget.style.color = "rgba(255,255,255,0.6)";
                                e.currentTarget.style.transform = "translateY(0) scale(1)";
                            }}
                        >
                            <i className={`${link.icon} text-sm`} />
                        </a>
                    ))}
                </div>

                {/* Bottom strip */}
                <div className="w-full max-w-2xl border-t flex flex-col sm:flex-row items-center justify-between gap-2 pt-6"
                    style={{ borderColor: "rgba(255,255,255,0.07)" }}>
                    <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.3)" }}>
                        Copyright © {new Date().getFullYear()} C-DAC — All Rights Reserved
                    </p>
                    <div className="flex items-center gap-3">
                        {["Privacy Policy", "Terms of Use"].map((t, i) => (
                            <a key={i} href="#"
                                className="text-[11px] transition-opacity hover:opacity-80"
                                style={{ color: "rgba(255,255,255,0.35)" }}>
                                {t}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;