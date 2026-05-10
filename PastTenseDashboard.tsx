import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, BookOpen, Clock, Lightbulb, 
  ChevronRight, Star, Info, MessageCircle,
  Construction
} from 'lucide-react';
import { IRREGULAR_PARTICIPIOS, GRAMMAR_RULES } from './pastTenseData';

export default function PastTenseDashboard() {
  const [activeTab, setActiveTab] = useState<'all' | 'essential' | 'grammar'>('all');

  return (
    <div className="max-w-5xl mx-auto px-4 pb-24 space-y-12">
      {/* Header */}
      <section className="text-center space-y-4 pt-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-700 text-xs font-black uppercase tracking-widest border border-amber-200">
           Անցյալ Ժամանակ
        </div>
        <h1 className="text-5xl sm:text-7xl font-black text-slate-900 italic tracking-tighter uppercase leading-none">
          ԱՆԿԱՆՈՆ <span className="text-amber-600">PARTICIPIO</span>-ՆԵՐ
        </h1>
        <p className="text-slate-400 font-medium text-lg max-w-2xl mx-auto">
          Pretérito Perfecto ժամանակաձևի բոլոր բացառությունները մեկ տեղում
        </p>
      </section>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap justify-center gap-3 p-2 bg-white rounded-3xl shadow-sm border border-slate-100 italic font-black">
        {[
          { id: 'all', label: 'Բոլոր Բառերը', icon: BookOpen },
          { id: 'essential', label: 'Ամենակարևորները', icon: Star },
          { id: 'grammar', label: 'Քերականություն', icon: Lightbulb },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl transition-all ${
              activeTab === tab.id 
                ? 'bg-amber-600 text-white shadow-lg shadow-amber-200 scale-105' 
                : 'text-slate-400 hover:text-slate-950 hover:bg-slate-50'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span className="uppercase tracking-tight text-sm font-black">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content Area */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'grammar' ? (
            <GrammarSection />
          ) : (
            <VocabGrid filter={activeTab === 'essential'} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function VocabGrid({ filter }: { filter: boolean }) {
  const data = filter ? IRREGULAR_PARTICIPIOS.filter(v => v.isImportant) : IRREGULAR_PARTICIPIOS;

  return (
    <div className="space-y-8">
      {filter && (
        <div className="bg-amber-50 text-amber-700 p-6 rounded-[32px] border border-amber-100 flex items-center gap-4 italic font-black">
           <Zap className="w-8 h-8 shrink-0" />
           <p className="text-xl">Ամենահաճախ հանդիպող բացառությունները A1–A2 մակարդակի համար:</p>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((item, i) => (
          <motion.div
            key={item.infinitive}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="group bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-2xl hover:border-amber-200 transition-all text-center space-y-4 relative overflow-hidden"
          >
            {item.isImportant && (
              <div className="absolute top-4 right-4">
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
              </div>
            )}
            
            <div className="text-5xl group-hover:scale-110 transition-transform mb-2">{item.emoji}</div>
            
            <div className="space-y-1">
              <div className="flex items-center justify-center gap-2 text-slate-400 font-bold italic uppercase tracking-tighter text-xs">
                <span>{item.infinitive}</span>
                <ChevronRight className="w-3 h-3" />
                <span className="text-amber-600">Participio</span>
              </div>
              <h3 className="text-3xl font-black text-slate-900 italic tracking-tighter uppercase leading-none">
                {item.participio}
              </h3>
              <p className="text-slate-400 font-medium italic mt-2">{item.armenian}</p>
            </div>
            
            <div className="pt-4 border-t border-slate-50">
               <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] italic">
                 He {item.participio}
               </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function GrammarSection() {
  const rule = GRAMMAR_RULES[0];
  
  return (
    <div className="space-y-12">
      <div className="bg-slate-900 rounded-[56px] p-12 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-12 opacity-10">
           <Clock className="w-64 h-64 rotate-12" />
        </div>
        
        <div className="relative z-10 space-y-8">
           <div className="space-y-2">
             <h2 className="text-4xl sm:text-6xl font-black italic tracking-tighter uppercase leading-tight">
               {rule.title}
             </h2>
             <p className="text-slate-400 text-xl font-medium">{rule.description}</p>
           </div>
           
           <div className="bg-white/10 backdrop-blur-md rounded-[32px] p-8 border border-white/20">
              <p className="text-amber-400 font-black text-xs uppercase tracking-widest mb-4">Կառուցվածք</p>
              <p className="text-2xl sm:text-3xl font-black italic text-white leading-tight">
                {rule.formula}
              </p>
           </div>

           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 pt-4">
              {['he', 'has', 'ha', 'hemos', 'habéis', 'han'].map((form) => (
                <div key={form} className="bg-white/5 p-4 rounded-2xl text-center border border-white/10">
                   <p className="font-black text-amber-500 text-lg">{form}</p>
                </div>
              ))}
           </div>
        </div>
      </div>

      <div className="space-y-6">
         <h3 className="text-4xl font-black text-slate-900 italic tracking-tighter uppercase">ՕՐԻՆԱԿՆԵՐ</h3>
         <div className="grid md:grid-cols-2 gap-4">
           {rule.examples.map((ex, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               className="bg-white p-6 rounded-[32px] border border-slate-100 flex items-center gap-4 group hover:bg-slate-50 transition-colors"
             >
                <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center shrink-0">
                   <MessageCircle className="w-6 h-6 text-amber-600" />
                </div>
                <div className="space-y-1 italic flex-1">
                   <p className="text-xl font-black text-slate-900 group-hover:text-amber-600 transition-colors">
                     {ex.spanish.split(' ').map((word, j) => (
                       <span key={j} className={word.includes('hecho') || word.includes('dicho') || word.includes('visto') || word.includes('escrito') || word.includes('abierto') || word.includes('puesto') || word.includes('vuelto') || word.includes('roto') || word.includes('descubierto') || word.includes('resuelto') ? 'text-amber-600 underline decoration-amber-200' : ''}>
                         {word}{' '}
                       </span>
                     ))}
                   </p>
                   <p className="text-slate-400 text-sm font-medium">{ex.armenian}</p>
                </div>
             </motion.div>
           ))}
         </div>
      </div>
    </div>
  );
}
