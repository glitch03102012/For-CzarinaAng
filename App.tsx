
import React, { useState, useEffect } from 'react';
import GameView from './components/GameView';
import { Heart, Share2, X, Copy, Check, Globe, Play, Lock, Sparkles, Trophy } from 'lucide-react';

type AppStage = 'intro' | 'game' | 'reveal';

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>('intro');
  const [showShare, setShowShare] = useState(false);
  const [copied, setCopied] = useState(false);
  const [customUrl, setCustomUrl] = useState("");

  useEffect(() => {
    try {
      setCustomUrl(window.location.href);
    } catch (e) {
      setCustomUrl("https://a-secret-message.app");
    }
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(customUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(customUrl)}&bgcolor=ffffff&color=000000&margin=2`;

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0612] text-slate-200 selection:bg-rose-500/30 overflow-x-hidden font-inter">
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-5%] w-[70%] h-[70%] bg-rose-600/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[70%] h-[70%] bg-pink-600/10 blur-[120px] rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.05)_0%,transparent_70%)] opacity-50" />
      </div>

      {/* Floating Sparkles for Reveal Stage */}
      {stage === 'reveal' && (
        <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i}
              className="absolute animate-bounce"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${Math.random() * 2 + 2}s`,
                opacity: Math.random() * 0.5 + 0.1
              }}
            >
              <Sparkles className="text-rose-400" size={Math.random() * 20 + 8} />
            </div>
          ))}
        </div>
      )}

      {/* Header */}
      <header className="relative z-50 w-full px-6 py-8 flex justify-between items-center max-w-4xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-rose-500/10 rounded-xl border border-rose-500/20 shadow-lg shadow-rose-500/5 transition-transform hover:scale-110">
            <Heart size={20} className="text-rose-500 fill-rose-500/20" />
          </div>
        </div>
        
        <button 
          onClick={() => setShowShare(true)}
          className="group flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-rose-500/30 px-4 py-2 rounded-2xl transition-all duration-500"
        >
          <Share2 size={16} className="text-slate-400 group-hover:text-rose-400 transition-colors" />
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">Invite</span>
        </button>
      </header>

      {/* Main Experience */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center p-6 -mt-10">
        <div className="w-full max-w-xl">
          {stage === 'intro' && (
            <div className="text-center space-y-10 animate-in fade-in zoom-in duration-1000">
              <div className="space-y-4">
                <div className="inline-block p-4 bg-rose-500/5 rounded-[2.5rem] border border-rose-500/10 mb-4">
                  <Lock size={48} className="text-rose-500/60" />
                </div>
                <h1 className="text-5xl md:text-7xl font-outfit font-black text-white tracking-tighter italic uppercase leading-none">
                  A Secret <br/> <span className="text-rose-500">Message.</span>
                </h1>
                <p className="text-slate-400 text-sm md:text-base font-medium max-w-sm mx-auto leading-relaxed">
                  Someone has left a private challenge for you. Guess the secret word to reveal what's hidden inside.
                </p>
              </div>

              <div className="pt-6">
                <button 
                  onClick={() => setStage('game')}
                  className="group relative inline-flex items-center gap-4 bg-white text-slate-900 px-10 py-5 rounded-[2rem] font-black uppercase tracking-widest text-lg hover:bg-rose-500 hover:text-white transition-all duration-500 active:scale-95 shadow-2xl shadow-rose-500/20"
                >
                  Enter Challenge
                  <Play size={20} className="fill-current" />
                  <div className="absolute inset-0 bg-white rounded-[2rem] blur-xl opacity-0 group-hover:opacity-20 transition-opacity" />
                </button>
              </div>
            </div>
          )}

          {stage === 'game' && (
            <div className="animate-in slide-in-from-bottom-10 duration-700">
              <GameView onWin={() => setStage('reveal')} />
            </div>
          )}

          {stage === 'reveal' && (
            <div className="space-y-10 animate-in fade-in zoom-in duration-1000">
              <div className="text-center space-y-8">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-rose-500 blur-[100px] opacity-50 animate-pulse" />
                  <div className="relative p-12 bg-gradient-to-tr from-rose-600 to-pink-500 rounded-full shadow-[0_0_80px_rgba(244,63,94,0.5)] transform hover:scale-110 transition-transform cursor-pointer group">
                    <Heart className="text-white fill-current group-hover:animate-ping" size={80} />
                    <div className="absolute -top-2 -right-2 bg-white text-rose-600 p-2 rounded-full shadow-lg border border-rose-100">
                      <Trophy size={24} />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <h2 className="text-5xl md:text-7xl font-outfit font-black text-white italic tracking-tighter uppercase leading-none">
                    You're an MVP <br/> <span className="text-rose-500">In My Heart.</span>
                  </h2>
                  <div className="max-w-md mx-auto p-10 bg-white/5 border border-white/10 rounded-[3.5rem] backdrop-blur-md shadow-2xl relative overflow-hidden group">
                    <div className="absolute -top-12 -right-12 p-8 opacity-10 rotate-12 transition-transform group-hover:scale-150 duration-1000">
                      <Heart size={120} className="fill-white" />
                    </div>
                    
                    <p className="text-slate-100 text-lg md:text-xl font-medium leading-relaxed relative z-10">
                      In every game of life, you're the only MVP that matters to me. From every perfect ace to every quiet moment we share, you have completely won my heart. Watching your dedication on and off the court makes me fall for you even more.
                    </p>
                    
                    <div className="h-px w-24 bg-gradient-to-r from-transparent via-rose-500 to-transparent mx-auto my-8 shadow-[0_0_15px_rgba(244,63,94,0.8)]" />
                    
                    <p className="text-rose-400 text-sm leading-relaxed italic font-black uppercase tracking-[0.35em]">
                      "I'll always be your biggest fan."
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-center pt-8">
                 <button 
                  onClick={() => setStage('intro')}
                  className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 hover:text-rose-400 transition-colors"
                 >
                   Reset Mystery
                 </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Share Modal */}
      {showShare && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-xl animate-in fade-in duration-500">
          <div className="absolute inset-0 bg-black/80" onClick={() => setShowShare(false)} />
          <div className="relative w-full max-w-sm bg-slate-900 border border-white/10 rounded-[3.5rem] p-10 text-center space-y-8 shadow-2xl animate-in zoom-in-95 duration-300">
            <button onClick={() => setShowShare(false)} className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors"><X size={24} /></button>
            
            <div className="space-y-2">
              <h3 className="text-2xl font-outfit font-black text-white italic uppercase tracking-tighter">Invite Someone</h3>
              <p className="text-slate-400 text-xs font-medium">Scan or copy to share the experience</p>
            </div>

            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-tr from-rose-600 to-pink-600 rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000" />
              <div className="relative bg-white p-6 rounded-[2.5rem] inline-block shadow-2xl">
                <img src={qrCodeUrl} alt="QR Code" className="w-44 h-44" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                <input 
                  type="text" 
                  readOnly
                  value={customUrl}
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl py-4 pl-10 pr-4 text-[10px] text-slate-300 focus:border-rose-500 transition-all font-mono"
                />
              </div>
              <button 
                onClick={handleCopy}
                className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 transition-all ${copied ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white hover:bg-rose-500 shadow-xl shadow-rose-600/20'}`}
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
                {copied ? 'Link Copied!' : 'Copy Private Link'}
              </button>
            </div>
            
            <p className="text-[9px] text-slate-500 leading-tight">Note: If you scan this and see "Site cannot be reached", it's because this is a private sandbox link. You'll need to share the live URL once hosted!</p>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="relative z-10 py-12 px-6 text-center">
        <div className="flex justify-center gap-4">
           <div className="w-1 h-1 rounded-full bg-slate-800" />
           <div className="w-1 h-1 rounded-full bg-rose-800/50" />
           <div className="w-1 h-1 rounded-full bg-slate-800" />
        </div>
      </footer>
    </div>
  );
};

export default App;
