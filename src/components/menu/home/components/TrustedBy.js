import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import siteData from "../../../../data.json";

import bpsa from "./images/clients/bpsa.png";
import brpd from "./images/clients/brpd.png";
import cdac from "./images/clients/cdac.png";
import chariot from "./images/clients/chariot.png";
import cmet from "./images/clients/cmet.png";
import dcu from "./images/clients/dcu.png";
import dop from "./images/clients/dop.png";
import kepa from "./images/clients/kepa.png";
import mpa from "./images/clients/mpa.png";
import nsfu from "./images/clients/nsfu.png";
import ppa from "./images/clients/ppa.png";
import cme from "./images/clients/cme.png";
import muhs from "./images/clients/muhs.png";
import tnpa from "./images/clients/tnpa.png";

const imageMap = {
    "clients/bpsa.png": bpsa, "clients/brpd.png": brpd,
    "clients/cdac.png": cdac, "clients/chariot.png": chariot,
    "clients/cmet.png": cmet, "clients/dcu.png": dcu,
    "clients/dop.png": dop, "clients/kepa.png": kepa,
    "clients/mpa.png": mpa, "clients/nsfu.png": nsfu,
    "clients/ppa.png": ppa, "clients/cme.png": cme,
    "clients/muhs.png": muhs, "clients/tnpa.png": tnpa,
};

const TrustedBy = ({ darkMode }) => {
    const { sectionTitle, sectionSubtext, slides } = siteData.clients;
    const [currentSlide, setCurrentSlide] = useState(0);
    const [animDir, setAnimDir] = useState("next");
    const [touchStart, setTouchStart] = useState(0);
    const [touchEnd, setTouchEnd] = useState(0);
    const [hoveredCard, setHoveredCard] = useState(null);
    const [isPaused, setIsPaused] = useState(false);
    const autoRef = useRef(null);

    const goNext = () => { setAnimDir("next"); setCurrentSlide(p => (p + 1) % slides.length); };
    const goPrev = () => { setAnimDir("prev"); setCurrentSlide(p => (p - 1 + slides.length) % slides.length); };
    const goTo = (i) => { setAnimDir(i > currentSlide ? "next" : "prev"); setCurrentSlide(i); };

    useEffect(() => {
        if (isPaused) return;
        autoRef.current = setInterval(goNext, 5000);
        return () => clearInterval(autoRef.current);
    }, [currentSlide, isPaused]);

    return (
        <section
            id="clients"
            className="relative w-full py-16 sm:py-20 overflow-hidden transition-colors duration-300"
            style={{
                background: darkMode
                    ? "linear-gradient(160deg,#1e1b4b 0%,#1e3a5f 50%,#1e1b4b 100%)"
                    : "linear-gradient(160deg,#312e81 0%,#1e40af 45%,#1d4ed8 100%)",
            }}
        >
            <style>{`
                @keyframes tbSlideNext {
                    from { opacity:0; transform:translateX(50px); }
                    to   { opacity:1; transform:translateX(0);    }
                }
                @keyframes tbSlidePrev {
                    from { opacity:0; transform:translateX(-50px); }
                    to   { opacity:1; transform:translateX(0);     }
                }
                @keyframes tbShimmer {
                    0%   { background-position:200% center; }
                    100% { background-position:-200% center; }
                }
                @keyframes tbDotBlink {
                    0%,100% { opacity:1; }
                    50%      { opacity:0.3; }
                }
                @keyframes tbFloat {
                    0%,100% { transform:translate(0,0) scale(1); }
                    50%      { transform:translate(20px,-20px) scale(1.06); }
                }
            `}</style>

            {/* Background blobs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl"
                    style={{
                        background: darkMode ? "rgba(99,102,241,0.18)" : "rgba(167,139,250,0.2)",
                        animation: "tbFloat 22s ease-in-out infinite",
                    }} />
                <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full blur-3xl"
                    style={{
                        background: darkMode ? "rgba(59,130,246,0.15)" : "rgba(96,165,250,0.18)",
                        animation: "tbFloat 26s ease-in-out infinite reverse",
                    }} />
                <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,${darkMode ? 0.03 : 0.04}) 1px, transparent 1px)`,
                    backgroundSize: "36px 36px",
                }} />
            </div>

            {/* Header */}
            <div className="relative z-10 text-center px-4 sm:px-6 mb-10 sm:mb-14">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] font-bold tracking-widest uppercase mb-4"
                    style={{ background: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.85)" }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block"
                        style={{ animation: "tbDotBlink 1.8s ease-in-out infinite" }} />
                    Our Clients
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-3">
                    {sectionTitle}
                </h2>
                <p className="text-sm sm:text-base max-w-lg mx-auto leading-relaxed px-2"
                    style={{ color: "rgba(255,255,255,0.65)" }}>
                    {sectionSubtext}
                </p>
                <div className="mt-4 mx-auto w-16 h-0.5 rounded-full"
                    style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.5),transparent)" }} />
            </div>

            {/* ── Carousel container — buttons INSIDE, properly spaced ── */}
            <div
                className="relative z-10 w-full px-4 sm:px-6 md:px-10"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onTouchStart={e => setTouchStart(e.touches[0].clientX)}
                onTouchMove={e => setTouchEnd(e.touches[0].clientX)}
                onTouchEnd={() => {
                    if (touchStart - touchEnd > 60) goNext();
                    if (touchStart - touchEnd < -60) goPrev();
                }}
            >
                {/* Card + buttons row */}
                <div className="flex items-center gap-3 md:gap-4">

                    {/* Prev button — always in flow */}
                    <button
                        onClick={goPrev}
                        className="hidden sm:flex flex-shrink-0 w-10 h-10 rounded-full items-center justify-center z-20 transition-all duration-200"
                        style={{
                            background: "rgba(255,255,255,0.1)",
                            border: "1px solid rgba(255,255,255,0.2)",
                            backdropFilter: "blur(8px)",
                            color: "white",
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = "rgba(99,102,241,0.7)"}
                        onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>

                    {/* Slide track */}
                    <div className="flex-1 relative overflow-hidden" style={{ minHeight: "clamp(260px, 38vw, 310px)" }}>
                        {slides.map((slide, slideIdx) => (
                            <div
                                key={slideIdx}
                                className="absolute inset-0"
                                style={{
                                    opacity: slideIdx === currentSlide ? 1 : 0,
                                    pointerEvents: slideIdx === currentSlide ? "auto" : "none",
                                    animation: slideIdx === currentSlide
                                        ? `${animDir === "next" ? "tbSlideNext" : "tbSlidePrev"} 0.4s ease-out both`
                                        : "none",
                                }}
                            >
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5 w-full h-full items-start">
                                    {slide.map((client, ci) => {
                                        const cardKey = `${slideIdx}-${ci}`;
                                        const isHov = hoveredCard === cardKey;
                                        return (
                                            <div
                                                key={ci}
                                                className="flex flex-col items-center gap-2 sm:gap-3"
                                                onMouseEnter={() => setHoveredCard(cardKey)}
                                                onMouseLeave={() => setHoveredCard(null)}
                                            >
                                                {/* Logo card */}
                                                <div className="relative w-full" style={{ maxWidth: "clamp(90px,18vw,150px)", margin: "0 auto" }}>
                                                    {/* Glow */}
                                                    <div className="absolute -inset-1 rounded-xl blur-md pointer-events-none hidden sm:block transition-opacity duration-300"
                                                        style={{
                                                            background: "linear-gradient(135deg,rgba(99,102,241,0.5),rgba(59,130,246,0.4))",
                                                            opacity: isHov ? 0.7 : 0,
                                                        }} />

                                                    {/* Border shell */}
                                                    <div className="relative rounded-xl transition-all duration-300"
                                                        style={{
                                                            padding: "1.5px",
                                                            background: isHov
                                                                ? "linear-gradient(135deg,#6366f1,#3b82f6)"
                                                                : "rgba(255,255,255,0.2)",
                                                            transform: isHov ? "translateY(-4px) scale(1.03)" : "translateY(0) scale(1)",
                                                            boxShadow: isHov
                                                                ? "0 12px 32px rgba(99,102,241,0.4)"
                                                                : "0 2px 10px rgba(0,0,0,0.2)",
                                                        }}>
                                                        {/* White face — logo visibility */}
                                                        <div className="relative rounded-xl overflow-hidden flex items-center justify-center"
                                                            style={{
                                                                background: "rgba(255,255,255,0.97)",
                                                                aspectRatio: "1/1",
                                                                padding: "clamp(10px,3vw,18px)",
                                                            }}>
                                                            {isHov && (
                                                                <div className="absolute inset-0 pointer-events-none" style={{
                                                                    background: "linear-gradient(105deg,transparent 30%,rgba(99,102,241,0.07) 50%,transparent 70%)",
                                                                    backgroundSize: "200% 100%",
                                                                    animation: "tbShimmer 1.6s linear infinite",
                                                                }} />
                                                            )}
                                                            <img
                                                                src={imageMap[client.image]}
                                                                alt={client.name}
                                                                className="object-contain relative z-10 w-full h-full transition-transform duration-300"
                                                                style={{
                                                                    maxWidth: "clamp(70px,14vw,110px)",
                                                                    maxHeight: "clamp(70px,14vw,110px)",
                                                                    transform: isHov ? "scale(1.1)" : "scale(1)",
                                                                }}
                                                            />
                                                            <div className="absolute bottom-0 left-0 right-0 h-0.5 transition-transform duration-300 origin-left"
                                                                style={{
                                                                    background: "linear-gradient(90deg,#6366f1,#3b82f6)",
                                                                    transform: isHov ? "scaleX(1)" : "scaleX(0)",
                                                                }} />
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Name */}
                                                {/* <a href={client.url} target="_blank" rel="noreferrer"
                                                    className="text-center leading-snug px-1 font-medium transition-colors duration-200"
                                                    style={{
                                                        fontSize: "clamp(9px,1.4vw,11px)",
                                                        color: isHov ? "rgba(255,255,255,1)" : "rgba(255,255,255,0.6)",
                                                        display: "-webkit-box",
                                                        WebkitLineClamp: 3,
                                                        WebkitBoxOrient: "vertical",
                                                        overflow: "hidden",
                                                    }}>
                                                    {client.fullName}
                                                </a> */}

                                                <div
                                                    className="text-center leading-snug px-1 font-medium transition-colors duration-200"
                                                    style={{
                                                        fontSize: "clamp(9px,1.4vw,11px)",
                                                        color: isHov ? "rgba(255,255,255,1)" : "rgba(255,255,255,0.6)",
                                                        display: "-webkit-box",
                                                        WebkitLineClamp: 3,
                                                        WebkitBoxOrient: "vertical",
                                                        overflow: "hidden",
                                                    }}
                                                >
                                                    {client.fullName}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Next button — always in flow */}
                    <button
                        onClick={goNext}
                        className="hidden sm:flex flex-shrink-0 w-10 h-10 rounded-full items-center justify-center z-20 transition-all duration-200"
                        style={{
                            background: "rgba(255,255,255,0.1)",
                            border: "1px solid rgba(255,255,255,0.2)",
                            backdropFilter: "blur(8px)",
                            color: "white",
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = "rgba(99,102,241,0.7)"}
                        onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>

                {/* Mobile swipe hint */}
                <p className="text-center mt-4 text-[10px] sm:hidden" style={{ color: "rgba(255,255,255,0.35)" }}>
                    Swipe to see more
                </p>
            </div>

            {/* Dots + counter */}
            <div className="relative z-10 flex flex-col items-center gap-2 mt-8 sm:mt-10">
                <div className="flex items-center gap-2">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => goTo(i)}
                            aria-label={`Slide ${i + 1}`}
                            className="rounded-full transition-all duration-300"
                            style={{
                                width: i === currentSlide ? 28 : 8,
                                height: 8,
                                background: i === currentSlide
                                    ? "rgba(255,255,255,0.9)"
                                    : "rgba(255,255,255,0.25)",
                            }}
                        />
                    ))}
                </div>
                <p className="text-[10px]" style={{ color: "rgba(255,255,255,0.35)" }}>
                    {currentSlide + 1} / {slides.length}
                </p>
            </div>
        </section>
    );
};

export default TrustedBy;