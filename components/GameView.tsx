
import React, { useState, useEffect, useCallback } from 'react';
import { Heart, RefreshCw, HelpCircle, HeartPulse, Camera, Plane, Users, ChevronRight, Keyboard, Sparkles, Volleyball } from 'lucide-react';

const SECRET_WORD = "SPIKE";
const MAX_ATTEMPTS = 6;

interface GameViewProps {
  onWin?: () => void;
}

const GameView: React.FC<GameViewProps> = ({ onWin }) => {
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState("");
  const [gameState, setGameState] = useState<'playing' | 'won' | 'lost'>('playing');
  const [shakeRow, setShakeRow] = useState<number | null>(null);
  const [hintIndex, setHintIndex] = useState(0);

  const hints = [
    {
      title: "Need a hint?",
      content: "Since you're searching for answers, I'll reveal a few secrets about who I am.",
      icon: <HeartPulse className="text-rose-500" size={48} />,
      color: "from-rose-500/20 to-pink-500/20"
    },
    {
      title: "The Circle",
      content: "Some of your close friends know exactly who I am... especially Kassie. 😉",
      icon: <Users className="text-blue-400" size={48} />,
      color: "from-blue-500/20 to-indigo-500/20"
    },
    {
      title: "Passion",
      content: "I have a deep love for photography. I love capturing the moments that others miss.",
      icon: <Camera className="text-amber-400" size={48} />,
      color: "from-amber-500/20 to-orange-500/20"
    },
    {
      title: "Adventure",
      content: "I'm always dreaming of the next destination. The world is meant to be explored.",
      icon: <Plane className="text-sky-400" size={48} />,
      color: "from-sky-500/20 to-blue-500/20"
    },
    {
      title: "The Truth",
      content: "It's okay to lose, I'll still be your #1 fan cheering in the midst of the crowds. You're simply amazing. 🤍",
      icon: <Heart className="text-rose-500 fill-current" size={64} />,
      color: "from-rose-600/30 to-rose-950/50"
    }
  ];

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (gameState !== 'playing') return;

    if (e.key === 'Enter') {
      if (currentGuess.length !== 5) {
        setShakeRow(guesses.length);
        setTimeout(() => setShakeRow(null), 500);
        return;
      }
      
      const newGuesses = [...guesses, currentGuess.toUpperCase()];
      setGuesses(newGuesses);
      setCurrentGuess("");

      if (currentGuess.toUpperCase() === SECRET_WORD) {
        setGameState('won');
        setTimeout(() => onWin?.(), 2800);
      } else if (newGuesses.length >= MAX_ATTEMPTS) {
        setGameState('lost');
      }
    } else if (e.key === 'Backspace') {
      setCurrentGuess(prev => prev.slice(0, -1));
    } else if (/^[a-zA-Z]$/.test(e.key) && currentGuess.length < 5) {
      setCurrentGuess(prev => prev + e.key.toUpperCase());
    }
  }, [currentGuess, guesses, gameState, onWin]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const getLetterClass = (letter: string, index: number, guessIndex: number) => {
    if (guessIndex >= guesses.length) {
      return letter 
        ? "border-slate-500 bg-slate-800/40 text-white scale-105 shadow-[0_0_10px_rgba(255,255,255,0.05)]" 
        : "border-slate-800 bg-transparent text-white";
    }
    
    if (SECRET_WORD[index] === letter) {
      return "bg-rose-500 border-rose-500 text-white scale-105 shadow-[0_0_20px_rgba(244,63,94,0.4)]";
    }
    if (SECRET_WORD.includes(letter)) {
      return "bg-amber-500 border-amber-500 text-white shadow-[0_0_15px_rgba(245,158,11,0.2)]";
    }
    return "bg-slate-800/80 border-slate-800 text-slate-600 opacity-60";
  };

  const resetGame = () => {
    setGuesses([]);
    setCurrentGuess("");
    setGameState('playing');
    setHintIndex(0);
  };

  const nextHint = () => {
    if (hintIndex < hints.length - 1) {
      setHintIndex(prev => prev + 1);
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-12">
      {gameState === 'playing' ? (
        <>
          <div className="grid grid-rows-6 gap-3 w-full max-w-[320px]">
            {[...Array(MAX_ATTEMPTS)].map((_, i) => (
              <div 
                key={i} 
                className={`grid grid-cols-5 gap-3 h-14 md:h-16 transition-all duration-500 ${shakeRow === i ? 'animate-shake' : ''}`}
              >
                {[...Array(5)].map((_, j) => {
                  const guess = guesses[i] || (i === guesses.length ? currentGuess : "");
                  const letter = guess[j] || "";
                  return (
                    <div
                      key={j}
                      className={`flex items-center justify-center text-2xl md:text-3xl font-outfit font-black border-2 rounded-2xl transition-all duration-300 transform ${getLetterClass(letter, j, i)}`}
                    >
                      {letter}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center gap-6 w-full">
            <button 
              onClick={() => setGameState('lost')}
              className="group flex items-center gap-2 px-10 py-4 rounded-full bg-slate-900/60 border border-slate-800 hover:border-rose-500/30 hover:bg-rose-500/5 transition-all duration-500 shadow-xl"
            >
              <HelpCircle size={18} className="text-slate-500 group-hover:text-rose-500 transition-colors" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-rose-200">Give up & Reveal</span>
            </button>
            
            <div className="flex items-center gap-3 text-slate-600 animate-pulse">
               <Keyboard size={14} />
               <p className="text-[10px] uppercase font-black tracking-widest">Type to solve</p>
            </div>
          </div>
        </>
      ) : gameState === 'won' ? (
        <div className="w-full max-w-sm bg-gradient-to-b from-rose-500/10 to-transparent border border-rose-500/20 p-12 rounded-[3.5rem] text-center space-y-8 shadow-2xl backdrop-blur-xl animate-in zoom-in duration-700 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none opacity-20">
            <Sparkles className="absolute top-4 left-4 text-rose-400 animate-pulse" size={24} />
            <Sparkles className="absolute bottom-10 right-10 text-rose-500 animate-pulse delay-700" size={16} />
          </div>

          <div className="relative mx-auto w-24 h-24">
            <div className="absolute inset-0 bg-rose-500 blur-2xl opacity-40 animate-pulse" />
            <div className="relative w-24 h-24 bg-rose-600 rounded-full flex items-center justify-center shadow-lg shadow-rose-600/40 transform scale-110">
              <Volleyball className="text-white animate-spin-slow" size={48} />
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-3xl font-outfit font-black text-white italic uppercase tracking-tighter leading-tight">
              A Perfect Ace!
            </h3>
            <p className="text-slate-100 text-lg font-bold italic tracking-wide">
              You found the secret: <span className="text-rose-400 uppercase tracking-[0.2em]">{SECRET_WORD}</span>
            </p>
            <p className="text-slate-400 text-xs italic">
              Unlocking your MVP trophy...
            </p>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-6">
              <div className="bg-rose-500 h-full animate-[progress_2.5s_linear_forwards]" />
            </div>
          </div>
          <style>{`
            @keyframes progress {
              0% { width: 0%; }
              100% { width: 100%; }
            }
          `}</style>
        </div>
      ) : (
        <div key={hintIndex} className={`w-full max-w-sm p-12 rounded-[4rem] border-2 border-white/5 shadow-2xl backdrop-blur-3xl relative overflow-hidden flex flex-col items-center text-center gap-8 animate-in slide-in-from-bottom-12 fade-in duration-700 bg-gradient-to-br ${hints[hintIndex].color}`}>
          
          <div className="absolute top-[-10%] right-[-10%] p-6 opacity-[0.03] rotate-12">
             <Heart size={300} fill="currentColor" />
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full scale-150" />
            <div className="relative p-8 bg-white/10 rounded-full shadow-inner border border-white/10">
              {hints[hintIndex].icon}
            </div>
          </div>

          <div className="space-y-4 z-10">
            <h3 className="text-3xl font-outfit font-black text-white uppercase tracking-tighter italic leading-none">
              {hints[hintIndex].title}
            </h3>
            <div className="h-1 w-12 bg-white/20 mx-auto rounded-full" />
            <p className="text-slate-100 text-xl leading-relaxed font-semibold">
              {hints[hintIndex].content}
            </p>
          </div>

          <div className="mt-4 w-full z-10">
            {hintIndex < hints.length - 1 ? (
              <button 
                onClick={nextHint}
                className="w-full py-5 bg-white text-slate-900 rounded-[2.5rem] font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-slate-100 transition-all active:scale-95 shadow-2xl"
              >
                Continue Reveal
                <ChevronRight size={22} />
              </button>
            ) : (
              <button 
                onClick={resetGame}
                className="w-full py-5 bg-rose-600 text-white rounded-[2.5rem] font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-rose-500 transition-all active:scale-95 shadow-2xl shadow-rose-600/30"
              >
                <RefreshCw size={22} />
                Try One More Time
              </button>
            )}
          </div>

          <div className="flex gap-3 mt-4">
            {hints.map((_, i) => (
              <div 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-500 ${i === hintIndex ? 'w-10 bg-white shadow-[0_0_15px_rgba(255,255,255,0.6)]' : 'w-2.5 bg-white/20'}`} 
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default GameView;
