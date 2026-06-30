import CountUp from "react-countup";
import siteData from "../../../../data.json";

const Stats = ({ darkMode }) => {
    const stats = siteData.stats;

    return (
        <div className="relative z-20 w-full mt-12 md:mt-24 px-6 md:px-16 lg:px-24 pb-20">
            {/* Technical Blueprint Grid - Subtle background for the stats area */}
            <div className={`absolute inset-0 z-0 opacity-[0.08] pointer-events-none ${darkMode ? "" : "opacity-[0.04]"}`}
                style={{
                    backgroundImage: `radial-gradient(#4f46e5 0.5px, transparent 0.5px), linear-gradient(to right, #4f46e5 0.5px, transparent 0.5px), linear-gradient(to bottom, #4f46e5 0.5px, transparent 0.5px)`,
                    backgroundSize: '30px 30px, 30px 30px, 30px 30px',
                    maskImage: 'linear-gradient(to bottom, transparent, black, transparent)'
                }}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {stats.map((stat, i) => (
                    <div key={i} className="group relative">
                        {/* The Border Beam - Gradient border on hover */}
                        <div className={`relative h-full w-full rounded-[2.5rem] p-[1px] transition-all duration-500 overflow-hidden ${darkMode
                                ? "bg-white/10 group-hover:bg-gradient-to-br group-hover:from-indigo-500 group-hover:to-purple-500"
                                : "bg-gray-200 group-hover:bg-gradient-to-br group-hover:from-indigo-400 group-hover:to-purple-400 shadow-sm"
                            }`}>

                            {/* Inner Card - Fixed Visibility for Light Mode */}
                            <div className={`relative h-full w-full rounded-[2.5rem] p-8 flex flex-col items-start transition-all duration-500 ${darkMode
                                    ? "bg-gray-900/40 backdrop-blur-xl group-hover:bg-gray-900/60"
                                    : "bg-white/90 backdrop-blur-xl shadow-xl shadow-indigo-100/40 border border-transparent group-hover:border-white"
                                }`}>

                                {/* Icon Capsule */}
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 border transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 ${darkMode
                                        ? "bg-white/5 border-white/10 text-indigo-400"
                                        : "bg-indigo-50 border-indigo-100 text-indigo-600"
                                    }`}>
                                    <i className={`${stat.icon} text-xl`} />
                                </div>

                                {/* Numbers and Label */}
                                <div className="mt-auto">
                                    <div className="flex items-baseline gap-1">
                                        <span className={`text-4xl md:text-5xl font-black tracking-tighter ${darkMode ? "text-white" : "text-slate-900"
                                            }`}>
                                            <CountUp end={stat.value} separator="," duration={3} enableScrollSpy />
                                        </span>
                                        <span className="text-2xl font-bold text-indigo-500">{stat.suffix || "+"}</span>
                                    </div>

                                    <p className={`text-[10px] font-black tracking-[0.25em] uppercase mt-2 ${darkMode ? "text-gray-400/80" : "text-slate-500"
                                        }`}>
                                        {stat.label}
                                    </p>
                                </div>

                                {/* Subtle corner decoration */}
                                <div className={`absolute top-6 right-6 opacity-0 group-hover:opacity-20 transition-opacity duration-500 ${darkMode ? "text-white" : "text-indigo-600"}`}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Stats;