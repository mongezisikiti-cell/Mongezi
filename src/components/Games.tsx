import { useState, useEffect } from 'react';
import { Trophy, RefreshCw, CheckCircle2, XCircle } from 'lucide-react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';

const VOCAB_DATA = [
  { word: 'Hond', translation: 'Dog', category: 'Diere' },
  { word: 'Kat', translation: 'Cat', category: 'Diere' },
  { word: 'Skool', translation: 'School', category: 'Plekke' },
  { word: 'Appel', translation: 'Apple', category: 'Kos' },
  { word: 'Blou', translation: 'Blue', category: 'Kleure' },
  { word: 'Rooi', translation: 'Red', category: 'Kleure' },
  { word: 'Hardloop', translation: 'Run', category: 'Aksies' },
  { word: 'Lees', translation: 'Read', category: 'Aksies' },
  { word: 'Huis', translation: 'House', category: 'Plekke' },
  { word: 'Water', translation: 'Water', category: 'Kos' },
];

export default function Games() {
  const [currentGame, setCurrentGame] = useState<'match' | 'quiz'>('match');
  const [score, setScore] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizOptions, setQuizOptions] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  useEffect(() => {
    if (currentGame === 'quiz') {
      generateQuizOptions();
    }
  }, [quizIndex, currentGame]);

  const generateQuizOptions = () => {
    const correct = VOCAB_DATA[quizIndex].translation;
    const others = VOCAB_DATA
      .filter((_, i) => i !== quizIndex)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map(v => v.translation);
    setQuizOptions([...others, correct].sort(() => Math.random() - 0.5));
  };

  const handleQuizAnswer = (answer: string) => {
    if (feedback) return;

    if (answer === VOCAB_DATA[quizIndex].translation) {
      setFeedback('correct');
      setScore(s => s + 10);
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.6 }
      });
    } else {
      setFeedback('wrong');
    }

    setTimeout(() => {
      setFeedback(null);
      setQuizIndex((quizIndex + 1) % VOCAB_DATA.length);
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-stone-100">
        <div className="flex gap-4">
          <button 
            onClick={() => setCurrentGame('match')}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${currentGame === 'match' ? 'bg-emerald-600 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}
          >
            Woordeskat
          </button>
          <button 
            onClick={() => setCurrentGame('quiz')}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${currentGame === 'quiz' ? 'bg-emerald-600 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}
          >
            Vinnige Vasvra
          </button>
        </div>
        <div className="flex items-center gap-2 text-emerald-600 font-bold">
          <Trophy size={20} />
          <span>{score}</span>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-3xl shadow-sm border border-stone-100 p-8 flex flex-col items-center justify-center relative overflow-hidden">
        {currentGame === 'quiz' ? (
          <div className="w-full max-w-md space-y-8">
            <div className="text-center space-y-2">
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Vraag {quizIndex + 1}</span>
              <h3 className="text-4xl font-serif font-bold text-stone-800">
                Wat is "{VOCAB_DATA[quizIndex].word}" in Engels?
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {quizOptions.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleQuizAnswer(opt)}
                  disabled={!!feedback}
                  className={`p-4 rounded-xl border-2 text-lg font-medium transition-all text-left flex justify-between items-center ${
                    feedback === 'correct' && opt === VOCAB_DATA[quizIndex].translation
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                      : feedback === 'wrong' && opt === VOCAB_DATA[quizIndex].translation
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                      : feedback === 'wrong' && opt !== VOCAB_DATA[quizIndex].translation
                      ? 'bg-red-50 border-red-200 text-red-700 opacity-50'
                      : 'bg-stone-50 border-stone-100 text-stone-700 hover:border-emerald-300 hover:bg-emerald-50/30'
                  }`}
                >
                  {opt}
                  {feedback === 'correct' && opt === VOCAB_DATA[quizIndex].translation && <CheckCircle2 className="text-emerald-500" />}
                  {feedback === 'wrong' && opt !== VOCAB_DATA[quizIndex].translation && <XCircle className="text-red-400" />}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center space-y-6">
            <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <RefreshCw size={48} className="text-emerald-600" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-stone-800">Woordeskat Kaarte</h3>
            <p className="text-stone-500 max-w-xs mx-auto">
              Hierdie speletjie sal binnekort beskikbaar wees! Gebruik die vasvra vir nou.
            </p>
            <button 
              onClick={() => setCurrentGame('quiz')}
              className="px-6 py-3 bg-emerald-600 text-white rounded-full font-bold hover:bg-emerald-700 transition-colors"
            >
              Speel Vasvra
            </button>
          </div>
        )}

        {feedback && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl font-black uppercase tracking-tighter pointer-events-none ${
              feedback === 'correct' ? 'text-emerald-500/20' : 'text-red-500/20'
            }`}
          >
            {feedback === 'correct' ? 'Mooi so!' : 'Probeer weer'}
          </motion.div>
        )}
      </div>
    </div>
  );
}
