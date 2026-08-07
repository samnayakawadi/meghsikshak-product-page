/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import logo from "./images/megh-logo-v2.png";
import siteData from "../../data.json";
import cdac from "../footer/images/cdac.png";
import cdacWhite from "../footer/images/cdac_white.png";

const Navbar = ({ darkMode, setDarkMode }) => {
    const { menuItems, whatsappLink } = siteData.navbar;
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Body Lock to prevent "Overriding" or scroll-bleeding
    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
    }, [menuOpen]);

    const handleLinkClick = () => setMenuOpen(false);

    return (
        <>
            {/* Header Wrapper containing both Top Bar and Main Nav */}
            <header className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 flex flex-col ${scrolled
                ? darkMode
                    ? "bg-gray-950/80 backdrop-blur-lg shadow-lg border-b border-white/5"
                    : "bg-white/80 backdrop-blur-lg shadow-sm border-b border-gray-200"
                : darkMode
                    ? "bg-gray-950 border-b border-white/5" // Solid dark bg initially
                    : "bg-white border-b border-gray-100"   // Solid light bg initially
                }`}>

                {/* --- TOP HEADER (Theme & WhatsApp) --- */}
                <div className={`h-10 w-full flex items-center justify-between px-6 md:px-10 border-b transition-colors ${darkMode ? "border-white/5" : "border-gray-100"}`}>

                    {/* Left Side Text (Made responsive for mobile) */}
                    <div className={`text-[8px] sm:text-[11px] font-bold tracking-normal sm:tracking-widest uppercase truncate pr-2 ${darkMode ? "text-gray-300" : "text-gray-600"
                        }`}>
                        Centre for Development of Advanced Computing
                    </div>

                    {/* Right Side Controls (Forced to not shrink, smaller gaps on mobile) */}
                    <div className="flex items-center gap-3 sm:gap-5 shrink-0">

                        {/* WhatsApp Top Link */}
                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noreferrer"
                            className={`flex items-center gap-1.5 sm:gap-2 text-[11px] font-bold uppercase tracking-widest transition-colors ${darkMode ? "text-gray-200 hover:text-green-400" : "text-gray-700 hover:text-green-600"
                                }`}
                        >
                            <i className="fa-brands fa-whatsapp text-green-500 text-[14px] sm:text-[15px]" />
                            <span className="hidden sm:inline">Support</span>
                        </a>

                        <div className={`h-4 w-px ${darkMode ? "bg-gray-700" : "bg-gray-300"}`}></div>

                        {/* Premium Theme Toggle */}
                        <div className="flex items-center gap-2 sm:gap-3">
                            <span className={`text-[10px] font-bold uppercase tracking-widest hidden sm:block ${darkMode ? "text-gray-300" : "text-gray-600"
                                }`}>
                                {darkMode ? "Dark" : "Light"}
                            </span>
                            <button
                                onClick={() => setDarkMode(!darkMode)}
                                className={`relative w-10 sm:w-12 h-5 sm:h-6 rounded-full transition-all duration-500 ${darkMode ? "bg-indigo-900/60" : "bg-gray-200"
                                    }`}
                            >
                                <div className={`absolute top-0.5 sm:top-1 w-4 h-4 rounded-full transition-all duration-500 flex items-center justify-center ${darkMode ? "left-[22px] sm:left-7 bg-indigo-400" : "left-0.5 sm:left-1 bg-white shadow-md"
                                    }`}>
                                    <i className={`fa-solid ${darkMode ? "fa-moon text-[7px] sm:text-[8px] text-white" : "fa-sun text-[7px] sm:text-[8px] text-amber-500"}`} />
                                </div>
                            </button>
                        </div>
                    </div>
                </div>

                {/* --- MAIN NAVBAR --- */}
                <nav className="w-full h-20 flex items-center justify-between px-6 md:px-10">

                    {/* Logo Area */}
                    <a href="#home" className="flex items-center gap-2 z-[110]">
                        <img
                            src={logo}
                            alt="MeghSikshak"
                            className="h-10 w-auto object-contain transition-transform duration-300 hover:scale-105"
                        />
                    </a>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center gap-10">
                        <ul className="flex items-center gap-8">
                            {menuItems.map((item, i) => (
                                <li key={i}>
                                    <a
                                        href={item.href}
                                        className={`text-[13px] font-bold tracking-widest uppercase transition-all duration-300 ${darkMode
                                            ? "text-gray-200 hover:text-indigo-400"
                                            : "text-gray-700 hover:text-indigo-600"
                                            }`}
                                    >
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        {/* Partner Logo */}
                        <div className={`border-l pl-6 ${darkMode ? "border-gray-700" : "border-gray-300"}`}>
                            <img
                                src={darkMode ? cdacWhite : cdac}
                                alt="CDAC"
                                className="h-10 w-auto object-contain transition-transform duration-300 hover:scale-105"
                            />
                        </div>
                    </div>

                    {/* Mobile Controls (Only Hamburger left here) */}
                    <div className="flex lg:hidden items-center gap-4 z-[110]">
                        <div className={`border-l pl-6 ${darkMode ? "border-gray-700" : "border-gray-300"}`}>
                            <img
                                src={darkMode ? cdacWhite : cdac}
                                alt="CDAC"
                                className="h-10 w-auto object-contain transition-transform duration-300 hover:scale-105"
                            />
                        </div>
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className={`w-10 h-10 flex flex-col items-center justify-center gap-1.5 ${darkMode ? "text-white" : "text-gray-900"
                                }`}
                        >
                            <span className={`h-0.5 bg-current transition-all duration-300 ${menuOpen ? "w-6 rotate-45 translate-y-2" : "w-6"}`} />
                            <span className={`h-0.5 bg-current transition-all duration-300 ${menuOpen ? "opacity-0" : "w-4 self-end"}`} />
                            <span className={`h-0.5 bg-current transition-all duration-300 ${menuOpen ? "w-6 -rotate-45 -translate-y-2" : "w-6"}`} />
                        </button>

                    </div>
                </nav>
            </header>

            {/* MOBILE SIDE-DRAWER */}
            <div className={`fixed inset-0 z-[150] lg:hidden transition-all duration-500 ${menuOpen ? "visible" : "invisible pointer-events-none"
                }`}>
                {/* Backdrop Blur */}
                <div
                    className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500 ${menuOpen ? "opacity-100" : "opacity-0"
                        }`}
                    onClick={() => setMenuOpen(false)}
                />

                {/* The Drawer */}
                <aside className={`absolute right-0 top-0 h-full w-[280px] transition-transform duration-500 ease-out shadow-2xl flex flex-col ${darkMode ? "bg-gray-950 border-l border-white/5" : "bg-white border-l border-gray-100"
                    } ${menuOpen ? "translate-x-0" : "translate-x-full"}`}>

                    <div className="p-8 pt-24 flex-grow">
                        <p className="text-[10px] font-black tracking-[0.3em] text-indigo-500 uppercase mb-8 opacity-40">Main Menu</p>
                        <ul className="flex flex-col gap-4">
                            {menuItems.map((item, i) => (
                                <li key={i}>
                                    <a
                                        href={item.href}
                                        onClick={handleLinkClick}
                                        className={`text-2xl font-black tracking-tight transition-all ${darkMode ? "text-white hover:text-indigo-400" : "text-gray-900 hover:text-indigo-600"
                                            }`}
                                    >
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="p-8 border-t border-gray-500/10">
                        <a
                            href={whatsappLink}
                            className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-green-500 text-white font-bold transition-all active:scale-95 hover:bg-green-600"
                        >
                            <i className="fa-brands fa-whatsapp text-xl" />
                            Direct Support
                        </a>
                    </div>
                </aside>
            </div>
        </>
    );
};

export default Navbar;