import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { festivals } from './data/awards';
import { peopleData } from './data/people';
import Tabs from './components/Tabs';
import Search from './components/Search';
import MovieCard from './components/MovieCard';
import PersonModal from './components/PersonModal';
import { Film } from 'lucide-react';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState(festivals[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPerson, setSelectedPerson] = useState(null);

  const activeFestival = useMemo(() => {
    return festivals.find(f => f.id === activeTab);
  }, [activeTab]);

  const filteredAwards = useMemo(() => {
    if (!activeFestival) return [];
    if (!searchQuery.trim()) return activeFestival.awards;

    const query = searchQuery.toLowerCase();
    return activeFestival.awards.filter(award =>
      award.bestPicture.toLowerCase().includes(query) ||
      award.bestDirector.toLowerCase().includes(query) ||
      award.bestActor.toLowerCase().includes(query) ||
      award.bestActress.toLowerCase().includes(query)
    );
  }, [activeFestival, searchQuery]);

  const handlePersonClick = (name, role) => {
    if (peopleData[name]) {
      setSelectedPerson(peopleData[name]);
    } else {
      setSelectedPerson({
        name,
        role,
        image: `https://via.placeholder.com/200x200/4f46e5/ffffff?text=${encodeURIComponent(name)}`,
        filmography: ['상세 정보가 없습니다.']
      });
    }
  };

  return (
    <div className="min-h-screen pb-24 relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-[#050B14] to-black">

      {/* Liquid Glass Background Orbs for Ambient Light */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none" />

      <main className="max-w-[500px] mx-auto min-h-screen relative z-10 px-4 pt-6">

        {/* Floating Island Header */}
        <motion.header
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="glass-panel mx-auto p-4 mb-8 flex items-center justify-between sticky top-4 z-40"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              <Film className="text-white w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white tracking-tight leading-tight">Film Awards</h1>
              <p className="text-xs text-white/50 font-medium">Korea's Finest</p>
            </div>
          </div>
        </motion.header>

        <Search query={searchQuery} setQuery={setSearchQuery} />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6 text-center"
        >
          <h2 className="text-3xl font-extrabold text-white mb-2 tracking-tight text-glow">{activeFestival?.name}</h2>
          <p className="text-white/60 text-sm max-w-sm mx-auto">{activeFestival?.description}</p>
        </motion.div>

        <AnimatePresence mode="popLayout">
          {filteredAwards.length > 0 ? (
            <motion.div
              layout
              className="flex flex-col gap-6"
            >
              {filteredAwards.map((award, idx) => (
                <MovieCard
                  key={`${activeFestival.id}-${award.year}-${idx}`}
                  award={award}
                  festivalColor={activeFestival.color}
                  onPersonClick={handlePersonClick}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-panel p-10 text-center mt-10"
            >
              <Film className="w-12 h-12 text-white/30 mx-auto mb-4" />
              <p className="text-lg text-white font-medium">검색 결과가 없습니다.</p>
              <p className="text-white/50 mt-2 text-sm">다른 검색어를 입력해 보세요.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Tabs
        festivals={festivals}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <AnimatePresence>
        {selectedPerson && (
          <PersonModal
            person={selectedPerson}
            onClose={() => setSelectedPerson(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
