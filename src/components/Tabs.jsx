import { motion } from 'framer-motion';

export default function Tabs({ festivals, activeTab, setActiveTab }) {
    return (
        <div className="fixed bottom-0 inset-x-0 z-50 flex justify-center pb-6 px-4 pointer-events-none">
            {/* The Floating Glass Tab Bar */}
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.1 }}
                className="glass-panel p-2 flex items-center gap-1 sm:gap-2 overflow-x-auto scrollbar-hide pointer-events-auto shadow-[0_20px_40px_rgba(0,0,0,0.5)] max-w-full"
            >
                {festivals.map((festival) => {
                    const isActive = activeTab === festival.id;
                    return (
                        <button
                            key={festival.id}
                            onClick={() => setActiveTab(festival.id)}
                            className={`relative px-4 py-2.5 sm:px-5 sm:py-3 rounded-[12px] text-xs sm:text-sm font-bold transition-colors duration-300 ease-in-out whitespace-nowrap outline-none flex-shrink-0 ${isActive ? 'text-white' : 'text-white/50 hover:text-white/80 hover:bg-white/5'
                                }`}
                        >
                            <span className="relative z-10">{festival.name.replace(/ \(.*\)/, '')}</span>
                            {isActive && (
                                <motion.div
                                    layoutId="activeTabPill"
                                    className={`absolute inset-0 rounded-[12px] shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] ${festival.color}`}
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    style={{ zIndex: 0 }}
                                />
                            )}
                        </button>
                    );
                })}
            </motion.div>
        </div>
    );
}
