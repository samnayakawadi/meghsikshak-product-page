/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import logo from "./images/megh-logo-v2.png";
import siteData from "../../data.json";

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
            {/* Main Navbar - HEIGHT IS FIXED (h-20) */}
            <nav className={`fixed top-0 left-0 w-full h-20 z-[100] transition-all duration-300 ${scrolled
                ? darkMode
                    ? "bg-gray-950/80 backdrop-blur-lg border-b border-white/5"
                    : "bg-white/80 backdrop-blur-lg border-b border-gray-200"
                : "bg-transparent"
                }`}>
                <div className="max-w-full mx-auto h-full px-6 md:px-10 flex items-center justify-between">

                    {/* Logo Area */}
                    <a href="#home" className="flex items-center gap-2 z-[110]">
                        <img
                            src={logo}
                            alt="MeghSikshak"
                            className="h-10 w-auto object-contain transition-transform duration-300 hover:scale-105"
                        />
                    </a>

                    {/* Desktop Menu - Professional Spacing */}
                    <div className="hidden lg:flex items-center gap-10">
                        <ul className="flex items-center gap-8">
                            {menuItems.map((item, i) => (
                                <li key={i}>
                                    <a
                                        href={item.href}
                                        className={`text-[13px] font-bold tracking-widest uppercase transition-all duration-300 ${darkMode
                                            ? "text-gray-400 hover:text-indigo-400"
                                            : "text-gray-600 hover:text-indigo-600"
                                            }`}
                                    >
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <div className="flex items-center gap-6 border-l border-gray-500/20 pl-6">
                            {/* Premium Toggle - "Stealth Slider" */}
                            <button
                                onClick={() => setDarkMode(!darkMode)}
                                className={`relative w-14 h-7 rounded-full transition-all duration-500 ${darkMode ? "bg-indigo-900/40" : "bg-gray-200"
                                    }`}
                            >
                                <div className={`absolute top-1 w-5 h-5 rounded-full transition-all duration-500 flex items-center justify-center ${darkMode ? "left-8 bg-indigo-400" : "left-1 bg-white shadow-md"
                                    }`}>
                                    <i className={`fa-solid ${darkMode ? "fa-moon text-[10px] text-white" : "fa-sun text-[10px] text-amber-500"}`} />
                                </div>
                            </button>

                            <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noreferrer"
                                className="text-green-500 hover:scale-110 transition-transform"
                            >
                                <i className="fa-brands fa-whatsapp text-xl" />
                            </a>
                        </div>
                    </div>

                    {/* Mobile Controls */}
                    <div className="flex lg:hidden items-center gap-4 z-[110]">
                        <button
                            onClick={() => setDarkMode(!darkMode)}
                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${darkMode ? "bg-white/5 text-amber-400" : "bg-black/5 text-indigo-600"
                                }`}
                        >
                            {darkMode ? <i className="fa-solid fa-sun" /> : <i className="fa-solid fa-moon" />}
                        </button>

                        {/* Elegant Hamburger */}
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
                </div>
            </nav>

            {/* MOBILE SIDE-DRAWER - Fixes Overriding Problem */}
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
                            className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-green-500 text-white font-bold transition-all active:scale-95"
                        >
                            <i className="fa-brands fa-whatsapp text-lg" />
                            Direct Support
                        </a>
                    </div>
                </aside>
            </div>
        </>
    );
};

export default Navbar;