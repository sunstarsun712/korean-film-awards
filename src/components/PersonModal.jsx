import { motion } from 'framer-motion';
import { X, Film } from 'lucide-react';

export default function PersonModal({ person, onClose }) {
    if (!person) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-4">
            {/* Blurred Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 backdrop-blur-md"
                onClick={onClose}
            />

            {/* Bottom Sheet Modal */}
            <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="glass-panel w-full sm:max-w-md bg-black/40 border-b-0 sm:border-b overflow-hidden relative z-10 rounded-t-[2rem] sm:rounded-[2rem] shadow-[0_-20px_50px_rgba(0,0,0,0.5)] max-h-[90vh] flex flex-col"
            >
                {/* iOS style drag handle indicator */}
                <div className="w-full flex justify-center pt-3 pb-2 sm:hidden absolute top-0 z-20">
                    <div className="w-12 h-1.5 bg-white/20 rounded-full" />
                </div>

                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-20 bg-black/20 hover:bg-white/10 border border-white/10 text-white rounded-full p-2 transition-colors backdrop-blur-md"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="flex-1 overflow-y-auto scrollbar-hide">
                    {/* Profile Image Header */}
                    <div className="h-72 w-full bg-black relative">
                        <img
                            src={person.image}
                            alt={`${person.name} 프로필`}
                            className="w-full h-full object-cover object-center opacity-90"
                            loading="lazy"
                        />
                        {/* Smooth gradient fade into content */}
                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0d121c] to-transparent"></div>
                    </div>

                    {/* Details Content */}
                    <div className="p-6 -mt-10 relative z-10">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="px-3 py-1 bg-white/10 border border-white/10 text-white text-[10px] font-black tracking-widest rounded-full uppercase shadow-sm backdrop-blur-md">
                                {person.role}
                            </span>
                        </div>

                        <h2 className="text-3xl font-extrabold text-white tracking-tight text-glow mb-8">{person.name}</h2>

                        <div className="space-y-4">
                            <h3 className="text-white/50 text-xs font-semibold uppercase tracking-widest flex items-center mb-4">
                                <Film className="w-4 h-4 mr-2" />
                                Featured Works
                            </h3>

                            <ul className="space-y-3">
                                {person.filmography.map((work, idx) => (
                                    <motion.li
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.1 + (idx * 0.05) }}
                                        key={idx}
                                        className="bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-white font-medium hover:bg-white/10 transition-colors shadow-sm flex items-center gap-3"
                                    >
                                        <div className="w-2 h-2 rounded-full bg-blue-500/50 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                                        {work}
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
