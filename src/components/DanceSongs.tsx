import { useState, useEffect } from 'react';
import { Music, Footprints, Loader2, RefreshCw, Play, Volume2 } from 'lucide-react';
import { generateSongOrDance } from '../lib/gemini';
import { GoogleGenAI, Modality } from "@google/genai";

interface ContentData {
  title: string;
  content: string;
  instructions: string;
}

export default function DanceSongs() {
  const [type, setType] = useState<'song' | 'dance'>('song');
  const [data, setData] = useState<ContentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const loadContent = async () => {
    setLoading(true);
    try {
      const result = await generateSongOrDance(type);
      setData(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContent();
  }, [type]);

  const speakText = async () => {
    if (!data || isSpeaking) return;
    setIsSpeaking(true);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: `Lees hierdie Afrikaanse ${type === 'song' ? 'liedjie' : 'dansinstruksies'} duidelik vir 'n Graad 5 student: ${data.content}` }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Zephyr' },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const audio = new Audio(`data:audio/mp3;base64,${base64Audio}`);
        audio.onended = () => setIsSpeaking(false);
        await audio.play();
      } else {
        setIsSpeaking(false);
      }
    } catch (error) {
      console.error("TTS Error:", error);
      setIsSpeaking(false);
    }
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-stone-100">
        <div className="flex gap-4">
          <button 
            onClick={() => setType('song')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${type === 'song' ? 'bg-indigo-600 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}
          >
            <Music size={16} />
            Liedjies
          </button>
          <button 
            onClick={() => setType('dance')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${type === 'dance' ? 'bg-indigo-600 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}
          >
            <Footprints size={16} />
            Dansroetines
          </button>
        </div>
        <button 
          onClick={loadContent}
          disabled={loading}
          className="p-2 bg-stone-100 text-stone-600 rounded-full hover:bg-stone-200 transition-all disabled:opacity-50"
        >
          <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      <div className="flex-1 bg-white rounded-3xl shadow-sm border border-stone-100 p-8 overflow-y-auto relative">
        {loading ? (
          <div className="h-full flex flex-col items-center justify-center gap-4 text-stone-400">
            <Loader2 size={48} className="animate-spin text-indigo-500" />
            <p className="font-serif italic">Mnr. Afrikaans skryf 'n nuwe {type === 'song' ? 'liedjie' : 'dans'}...</p>
          </div>
        ) : data ? (
          <div className="max-w-2xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <h3 className="text-3xl font-serif font-bold text-stone-800">{data.title}</h3>
              <div className="flex justify-center gap-4">
                <button 
                  onClick={speakText}
                  disabled={isSpeaking}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${isSpeaking ? 'bg-indigo-100 text-indigo-400' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'}`}
                >
                  {isSpeaking ? <Loader2 size={14} className="animate-spin" /> : <Volume2 size={14} />}
                  Luister
                </button>
              </div>
            </div>

            <div className="bg-stone-50 rounded-2xl p-8 border border-stone-100 shadow-inner">
              <pre className="whitespace-pre-wrap font-serif text-lg text-stone-700 leading-relaxed text-center italic">
                {data.content}
              </pre>
            </div>

            {data.instructions && (
              <div className="space-y-4">
                <h4 className="font-bold text-indigo-600 uppercase text-xs tracking-widest border-b border-indigo-100 pb-2">Instruksies</h4>
                <p className="text-stone-600 leading-relaxed">
                  {data.instructions}
                </p>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
