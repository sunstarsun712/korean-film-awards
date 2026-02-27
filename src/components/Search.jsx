import { Search as SearchIcon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Search({ query, setQuery }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative w-full mb-8 group"
        >
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <SearchIcon className="w-5 h-5 text-white/40 group-focus-within:text-blue-400 transition-colors" />
            </div>
            <input
                type="text"
                className="block w-full pl-12 pr-4 py-4 glass-panel bg-white/5 focus:bg-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-all text-base shadow-lg"
                placeholder="작품명, 감독, 배우 검색..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
        </motion.div>
    );
}
