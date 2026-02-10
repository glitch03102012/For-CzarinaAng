
import React, { useState, useRef } from 'react';
import { generateSpeech, decodeBase64, decodeAudioData } from '../services/gemini';
import { Volume2, Play, Pause, Loader2, Music, Mic2, Settings2 } from 'lucide-react';

const SpeechView: React.FC = () => {
  const [text, setText] = useState('');
  const [voice, setVoice] = useState('Kore');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);

  const voices = [
    { name: 'Kore', label: 'Male - Deep' },
    { name: 'Puck', label: 'Male - Enthusiastic' },
    { name: 'Charon', label: 'Female - Professional' },
    { name: 'Fenrir', label: 'Male - Calm' },
    { name: 'Zephyr', label: 'Female - Warm' },
  ];

  const stopAudio = () => {
    if (sourceNodeRef.current) {
      sourceNodeRef.current.stop();
      sourceNodeRef.current = null;
    }
    setIsPlaying(false);
  };

  const handleSynthesize = async () => {
    if (!text.trim() || isGenerating) return;
    
    stopAudio();
    setIsGenerating(true);

    try {
      const base64Data = await generateSpeech(text, voice);
      const bytes = decodeBase64(base64Data);

      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({
          sampleRate: 24000
        });
      }

      const audioBuffer = await decodeAudioData(bytes, audioContextRef.current, 24000, 1);
      
      const source = audioContextRef.current.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioContextRef.current.destination);
      
      source.onended = () => setIsPlaying(false);
      
      sourceNodeRef.current = source;
      source.start();
      setIsPlaying(true);
    } catch (error) {
      console.error(error);
      alert('Failed to synthesize speech. Please check your API key for TTS permissions.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto w-full space-y-8 py-4">
      {/* Intro section */}
      <div className="text-center space-y-4">
        <div className="inline-flex p-4 bg-indigo-500/10 rounded-full mb-2">
          <Volume2 className="text-indigo-400" size={32} />
        </div>
        <h2 className="text-3xl font-outfit font-extrabold bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
          Neural Voice Laboratory
        </h2>
        <p className="text-slate-400 max-w-lg mx-auto">
          Transform written text into crystal-clear human-like speech with professional prebuilt voices.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Settings */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-300 uppercase mb-6 tracking-widest">
              <Settings2 size={16} />
              Configuration
            </h3>
            
            <div className="space-y-4">
              <label className="block">
                <span className="text-xs font-semibold text-slate-500 mb-2 block uppercase tracking-wider">Select Voice</span>
                <div className="space-y-2">
                  {voices.map((v) => (
                    <button
                      key={v.name}
                      onClick={() => setVoice(v.name)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border transition-all ${
                        voice === v.name
                          ? 'bg-indigo-600/20 border-indigo-500 text-white'
                          : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      <span className="text-sm font-medium">{v.label}</span>
                      {voice === v.name && <div className="w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)]" />}
                    </button>
                  ))}
                </div>
              </label>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border border-indigo-500/20 rounded-3xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-indigo-500/20 rounded-lg">
                <Mic2 className="text-indigo-400" size={20} />
              </div>
              <span className="text-sm font-bold">Latency Optimization</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Our model uses 24kHz PCM streaming for zero-jitter playback, ensuring high-fidelity audio production.
            </p>
          </div>
        </div>

        {/* Text Input & Playback */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 flex flex-col h-full min-h-[400px]">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-300 uppercase mb-4 tracking-widest">
              <Music size={16} />
              Source Manuscript
            </h3>
            
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter the text you wish to narrate. Use punctuation for natural pacing..."
              className="flex-1 w-full bg-transparent text-lg text-slate-200 p-4 rounded-2xl focus:outline-none transition-all placeholder:text-slate-700 resize-none font-medium"
            />
            
            <div className="mt-6 flex gap-4">
              <button
                onClick={handleSynthesize}
                disabled={!text.trim() || isGenerating}
                className="flex-1 flex items-center justify-center gap-3 py-5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:bg-slate-700 text-white font-bold rounded-2xl transition-all shadow-xl shadow-indigo-600/30 text-lg"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="animate-spin" size={24} />
                    Synthesizing...
                  </>
                ) : isPlaying ? (
                  <>
                    <Pause size={24} />
                    Now Playing
                  </>
                ) : (
                  <>
                    <Play size={24} fill="currentColor" />
                    Speak Narrative
                  </>
                )}
              </button>
              
              {isPlaying && (
                <button
                  onClick={stopAudio}
                  className="px-6 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-2xl border border-slate-700 transition-all"
                >
                  Stop
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpeechView;
