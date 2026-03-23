/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MessageCircle, Gamepad2, Puzzle, Music, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Chat from './components/Chat';
import Games from './components/Games';
import Puzzles from './components/Puzzles';
import DanceSongs from './components/DanceSongs';

type Tab = 'chat' | 'games' | 'puzzles' | 'dance';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('chat');

  const tabs = [
    { id: 'chat', label: 'Gesels', icon: MessageCircle, color: 'bg-emerald-500' },
    { id: 'games', label: 'Speletjies', icon: Gamepad2, color: 'bg-rose-500' },
    { id: 'puzzles', label: 'Raaisels', icon: Puzzle, color: 'bg-amber-500' },
    { id: 'dance', label: 'Dans & Sang', icon: Music, color: 'bg-indigo-500' },
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-stone-800 font-sans selection:bg-emerald-200">
      {/* Header */}
      <header className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-600/20 rotate-3">
            <Sparkles size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-serif font-bold tracking-tight">Afrikaans Avontuur</h1>
            <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">Graad 5 • WCED Kurrikulum</p>
          </div>
        </div>
        
        <nav className="hidden md:flex bg-white p-1.5 rounded-2xl shadow-sm border border-stone-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
                activeTab === tab.id 
                  ? `${tab.color} text-white shadow-md` 
                  : 'text-stone-500 hover:bg-stone-50'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 pb-24 h-[calc(100vh-180px)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="h-full"
          >
            {activeTab === 'chat' && <Chat />}
            {activeTab === 'games' && <Games />}
            {activeTab === 'puzzles' && <Puzzles />}
            {activeTab === 'dance' && <DanceSongs />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 bg-white/80 backdrop-blur-xl border border-stone-200 rounded-3xl p-2 shadow-2xl flex justify-around items-center z-50">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as Tab)}
            className={`p-4 rounded-2xl transition-all flex flex-col items-center gap-1 ${
              activeTab === tab.id 
                ? `${tab.color} text-white shadow-lg scale-110` 
                : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <tab.icon size={24} />
            <span className="text-[10px] font-bold uppercase tracking-tighter">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
