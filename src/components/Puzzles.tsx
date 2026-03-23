import { useState, useEffect } from 'react';
import { Puzzle, Loader2, RefreshCw, CheckCircle2 } from 'lucide-react';
import { generatePuzzle } from '../lib/gemini';
import confetti from 'canvas-confetti';

interface CrosswordClue {
  number: number;
  clue: string;
  answer: string;
}

interface PuzzleData {
  theme: string;
  clues: {
    across: CrosswordClue[];
    down: CrosswordClue[];
  };
}

export default function Puzzles() {
  const [puzzle, setPuzzle] = useState<PuzzleData | null>(null);
  const [loading, setLoading] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const loadPuzzle = async () => {
    setLoading(true);
    setShowResults(false);
    setUserAnswers({});
    try {
      const data = await generatePuzzle('crossword');
      setPuzzle(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPuzzle();
  }, []);

  const handleInputChange = (id: string, val: string) => {
    setUserAnswers(prev => ({ ...prev, [id]: val.toUpperCase() }));
  };

  const checkAnswers = () => {
    setShowResults(true);
    let correct = 0;
    let total = 0;

    if (puzzle) {
      puzzle.clues.across.forEach(c => {
        total++;
        if (userAnswers[`across-${c.number}`] === c.answer.toUpperCase()) correct++;
      });
      puzzle.clues.down.forEach(c => {
        total++;
        if (userAnswers[`down-${c.number}`] === c.answer.toUpperCase()) correct++;
      });
    }

    if (correct === total && total > 0) {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-stone-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
            <Puzzle size={20} />
          </div>
          <h2 className="font-serif font-bold text-stone-800">Afrikaanse Blokraaisel</h2>
        </div>
        <button 
          onClick={loadPuzzle}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-stone-100 text-stone-600 rounded-full text-sm font-bold hover:bg-stone-200 transition-all disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          Nuwe Raaisel
        </button>
      </div>

      <div className="flex-1 bg-white rounded-3xl shadow-sm border border-stone-100 p-8 overflow-y-auto">
        {loading ? (
          <div className="h-full flex flex-col items-center justify-center gap-4 text-stone-400">
            <Loader2 size={48} className="animate-spin text-amber-500" />
            <p className="font-serif italic">Mnr. Afrikaans bou 'n nuwe raaisel vir jou...</p>
          </div>
        ) : puzzle ? (
          <div className="space-y-8">
            <div className="text-center">
              <h3 className="text-2xl font-serif font-bold text-stone-800 mb-1">Tema: {puzzle.theme}</h3>
              <p className="text-sm text-stone-500">Vul die regte Afrikaanse woorde in.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-bold text-emerald-600 uppercase text-xs tracking-widest border-b border-emerald-100 pb-2">Dwars (Across)</h4>
                {puzzle.clues.across.map(clue => (
                  <div key={`across-${clue.number}`} className="space-y-2">
                    <label className="text-sm text-stone-700 block">
                      <span className="font-bold mr-2">{clue.number}.</span>
                      {clue.clue}
                    </label>
                    <div className="flex gap-2 items-center">
                      <input
                        type="text"
                        maxLength={clue.answer.length}
                        value={userAnswers[`across-${clue.number}`] || ''}
                        onChange={(e) => handleInputChange(`across-${clue.number}`, e.target.value)}
                        className={`w-full bg-stone-50 border rounded-lg px-3 py-2 uppercase font-mono tracking-widest focus:outline-none focus:ring-2 ${
                          showResults 
                            ? userAnswers[`across-${clue.number}`] === clue.answer.toUpperCase()
                              ? 'border-emerald-500 bg-emerald-50'
                              : 'border-red-500 bg-red-50'
                            : 'border-stone-200 focus:ring-amber-500/20'
                        }`}
                        placeholder={`${clue.answer.length} letters`}
                      />
                      {showResults && userAnswers[`across-${clue.number}`] === clue.answer.toUpperCase() && <CheckCircle2 className="text-emerald-500 shrink-0" size={18} />}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <h4 className="font-bold text-emerald-600 uppercase text-xs tracking-widest border-b border-emerald-100 pb-2">Af (Down)</h4>
                {puzzle.clues.down.map(clue => (
                  <div key={`down-${clue.number}`} className="space-y-2">
                    <label className="text-sm text-stone-700 block">
                      <span className="font-bold mr-2">{clue.number}.</span>
                      {clue.clue}
                    </label>
                    <div className="flex gap-2 items-center">
                      <input
                        type="text"
                        maxLength={clue.answer.length}
                        value={userAnswers[`down-${clue.number}`] || ''}
                        onChange={(e) => handleInputChange(`down-${clue.number}`, e.target.value)}
                        className={`w-full bg-stone-50 border rounded-lg px-3 py-2 uppercase font-mono tracking-widest focus:outline-none focus:ring-2 ${
                          showResults 
                            ? userAnswers[`down-${clue.number}`] === clue.answer.toUpperCase()
                              ? 'border-emerald-500 bg-emerald-50'
                              : 'border-red-500 bg-red-50'
                            : 'border-stone-200 focus:ring-amber-500/20'
                        }`}
                        placeholder={`${clue.answer.length} letters`}
                      />
                      {showResults && userAnswers[`down-${clue.number}`] === clue.answer.toUpperCase() && <CheckCircle2 className="text-emerald-500 shrink-0" size={18} />}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 flex justify-center">
              <button
                onClick={checkAnswers}
                className="px-8 py-3 bg-amber-500 text-white rounded-full font-bold hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/20"
              >
                Gaan my antwoorde na
              </button>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-stone-400">
            <p>Geen raaisel gelaai nie.</p>
          </div>
        )}
      </div>
    </div>
  );
}
