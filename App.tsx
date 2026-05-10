import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, BookOpen, Zap,
  ArrowRight, Trophy,
  Languages, GraduationCap, Map,
  CheckCircle2, Sparkles
} from 'lucide-react';
import { AppScreen } from './types';
import PastTenseDashboard from './PastTenseDashboard';

function MainMenu({ setScreen }: { setScreen: (s: AppScreen) => void }) {
  return (
    <div className="flex flex-col items-center gap-12 sm:gap-20 py-12 sm:py-20 text-center">
      <div className="text-center space-y-6 max-w-3xl px-4 relative">
        <div className="flex justify-center gap-4">
           {[...Array(3)].map((_, i) => (
             <motion.div 
               key={i}
               animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
               transition={{ repeat: Infinity, duration: 3, delay: i * 0.5 }}
             >
               <Clock className="w-16 h-16 text-amber-500 opacity-60" />
             </motion.div>
           ))}
        </div>
        <div className="space-y-4">
          <h1 className="text-5xl sm:text-8xl md:text-9xl font-black text-slate-950 tracking-tighter uppercase italic leading-none">
            ԻՍՊԱՆԵՐԵՆ <br/><span className="text-amber-600">ԱՆՑՅԱԼ</span>
          </h1>
          <p className="text-sm sm:text-2xl md:text-3xl font-bold text-yellow-600 uppercase tracking-[0.2em]">
            Անկանոն Participio-ներ
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 w-full max-w-xl px-4">
        <motion.button
          whileHover={{ scale: 1.02, y: -5 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setScreen('learn')}
          className="group relative overflow-hidden bg-amber-600 p-8 sm:p-12 rounded-[40px] sm:rounded-[64px] shadow-2xl text-left border-b-[12px] border-amber-900/50"
        >
          <div className="relative z-10 flex items-center gap-6 sm:gap-10 text-white">
            <div className="p-5 sm:p-8 bg-white/20 rounded-[28px] sm:rounded-[40px] backdrop-blur-md shadow-inner shrink-0 rotate-3">
              <BookOpen className="w-10 h-10 sm:w-14 sm:h-14" />
            </div>
            <div className="space-y-1 sm:space-y-2 flex-1">
              <h3 className="text-3xl sm:text-5xl font-black italic uppercase tracking-tighter leading-tight">ԲԱՑԵԼ ԴԱՍԸ</h3>
              <p className="text-white/70 text-sm sm:text-xl font-medium italic">Սովորիր անցյալ ժամանակի բացառությունները:</p>
            </div>
            <ArrowRight className="w-10 h-10 opacity-40 group-hover:opacity-100 group-hover:translate-x-2 transition-all hidden sm:block" />
          </div>
        </motion.button>
      </div>

      <div className="flex gap-4">
        {[CheckCircle2, GraduationCap, Sparkles].map((Icon, i) => (
          <div key={i} className="w-14 h-14 bg-white rounded-2xl shadow-xl flex items-center justify-center border border-slate-100 odd:rotate-6 even:-rotate-6">
             <Icon className="w-7 h-7 text-amber-600" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('menu');

  return (
    <div className="min-h-screen bg-[#FFFBEB] font-sans selection:bg-amber-100 selection:text-amber-600 overflow-x-hidden">
      {/* Navigation - Modern Minimal */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-white/80 backdrop-blur-xl border border-white/20 shadow-2xl rounded-full px-6 py-4 flex items-center gap-8 sm:gap-12">
        <div className="flex gap-4 sm:gap-8">
          <NavButton 
            active={screen === 'menu'} 
            icon={<Clock />} 
            label="Գլխավոր" 
            onClick={() => setScreen('menu')} 
          />
          <NavButton 
            active={screen === 'learn'} 
            icon={<BookOpen />} 
            label="Ուսուցում" 
            onClick={() => setScreen('learn')} 
          />
        </div>
      </nav>

      {/* Main Content Container */}
      <main className="relative z-10 w-full min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ type: 'spring', damping: 25, stiffness: 150 }}
          >
            {screen === 'menu' && <MainMenu setScreen={setScreen} />}
            {screen === 'learn' && (
              <PastTenseDashboard />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Decorative background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-50">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-100 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-50 rounded-full blur-[120px]" />
      </div>

      <footer className="px-4 py-24 text-center pb-32">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">
           &copy; 2026 ԻՍՊԱՆԵՐԵՆ: ԱՆՑՅԱԼ ԺԱՄանակ
        </p>
      </footer>
    </div>
  );
}

function NavButton({ active, icon, label, onClick }: { active: boolean, icon: any, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 group transition-all ${active ? 'scale-110' : 'opacity-40 hover:opacity-100'}`}
    >
      <div className={`p-2 rounded-xl transition-colors ${active ? 'bg-amber-600 text-white shadow-lg shadow-amber-200' : 'text-slate-600'}`}>
        {React.cloneElement(icon, { size: 18, strokeWidth: 2.5 })}
      </div>
      <span className={`text-[10px] font-black uppercase tracking-widest ${active ? 'text-amber-600' : 'text-slate-400'}`}>
        {label}
      </span>
    </button>
  );
}

