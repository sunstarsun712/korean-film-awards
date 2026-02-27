import { motion } from 'framer-motion';
import { Award, UserCircle2, Sparkles } from 'lucide-react';

export default function MovieCard({ award, festivalColor, onPersonClick }) {
    const renderPersonList = (namesString, role) => {
        if (!namesString || namesString === '해당없음') return <span className="text-white/40 italic">해당없음</span>;

        const rawNames = namesString.split(/[,\/]/).map(n => n.trim());
        return rawNames.map((rawName, idx) => {
            const cleanName = rawName.split('(')[0].trim();
            return (
                <span key={idx}>
                    <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); onPersonClick(cleanName, role); }}
                        className="text-blue-300 hover:text-blue-200 transition-colors font-semibold active:scale-95 text-left inline-flex items-center gap-1 group"
                    >
                        <span className="underline decoration-blue-500/30 underline-offset-4 group-hover:decoration-blue-400">{cleanName}</span>
                    </button>
                    {idx < rawNames.length - 1 && <span className="text-white/30 mx-1">, </span>}
                </span>
            );
        });
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="glass-panel p-5 sm:p-6 mb-2 relative overflow-hidden group flex flex-col sm:flex-row gap-5"
        >
            {/* Dynamic Glow Background behind card */}
            <div className={`absolute -inset-20 opacity-0 group-hover:opacity-20 transition-opacity duration-1000 blur-3xl pointer-events-none z-0 ${festivalColor}`} />

            {/* Poster Image (Left on Desktop, Top on Mobile) */}
            <div className="w-full sm:w-[140px] shrink-0 aspect-[2/3] glass-inner overflow-hidden relative z-10 shadow-[0_8px_30px_rgba(0,0,0,0.5)] bg-black/40">
                <img
                    src={award.posterUrl || `https://via.placeholder.com/400x600/1e293b/ffffff?text=${encodeURIComponent(award.bestPicture)}`}
                    alt={`${award.bestPicture} 포스터`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                />
                {/* Subtle glass reflection on poster */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none" />
            </div>

            {/* Content Area */}
            <div className="flex-1 flex flex-col justify-center relative z-10">

                {/* Title & Year */}
                <div className="mb-4">
                    <div className="flex items-center gap-2 mb-1">
                        <span className={`px-2.5 py-1 text-[10px] font-black tracking-widest uppercase rounded-full bg-white/10 border border-white/10 text-white shadow-sm flex items-center gap-1.5`}>
                            <Sparkles className="w-3 h-3" />
                            {award.year}
                        </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight text-glow">
                        {award.bestPicture}
                    </h3>
                </div>

                {/* Details Data */}
                <div className="space-y-3 mt-2 sm:mt-4 p-4 rounded-2xl bg-black/20 border border-white/5 shadow-inner">
                    <div className="flex items-start text-sm">
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mr-3 shrink-0 shadow-sm border border-white/5">
                            <Award className="w-4 h-4 text-white/70" />
                        </div>
                        <div className="flex-1 pt-1.5">
                            <span className="text-white/50 text-xs font-semibold uppercase tracking-widest block mb-1">Director</span>
                            <span className="flex flex-wrap text-base">{renderPersonList(award.bestDirector, '감독')}</span>
                        </div>
                    </div>

                    <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-1" />

                    <div className="flex items-start text-sm">
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mr-3 shrink-0 shadow-sm border border-white/5">
                            <UserCircle2 className="w-4 h-4 text-white/70" />
                        </div>
                        <div className="flex-1 pt-1.5">
                            <span className="text-white/50 text-xs font-semibold uppercase tracking-widest block mb-1">Leading Cast</span>
                            <div className="flex flex-col gap-1">
                                <span className="flex flex-wrap text-base">남: {renderPersonList(award.bestActor, '배우')}</span>
                                <span className="flex flex-wrap text-base">여: {renderPersonList(award.bestActress, '배우')}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
