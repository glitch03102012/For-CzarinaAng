
import React, { useState } from 'react';
import { generateImage } from '../services/gemini';
import { GeneratedImage } from '../types';
import { Sparkles, Download, Loader2, Image as ImageIcon, History } from 'lucide-react';

const ImageView: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [images, setImages] = useState<GeneratedImage[]>([]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    try {
      const url = await generateImage(prompt);
      const newImg: GeneratedImage = {
        id: Date.now().toString(),
        url,
        prompt,
        timestamp: Date.now()
      };
      setImages(prev => [newImg, ...prev]);
      setPrompt('');
    } catch (error) {
      console.error(error);
      alert('Failed to generate image. Ensure your API key supports Gemini 2.5 Flash Image.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
      {/* Left: Input Panel */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 backdrop-blur-sm">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Sparkles className="text-indigo-400" size={24} />
            Creative Vision
          </h2>
          <p className="text-slate-400 text-sm mb-6">
            Describe anything you can imagine. Our neural engine will render high-fidelity visuals instantly.
          </p>
          
          <form onSubmit={handleGenerate} className="space-y-4">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. A futuristic synthwave city with neon bioluminescent trees, 8k resolution, cinematic lighting..."
              className="w-full h-40 bg-slate-800/50 border border-slate-700 text-slate-100 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all placeholder:text-slate-600 resize-none"
            />
            
            <button
              type="submit"
              disabled={!prompt.trim() || isLoading}
              className="w-full flex items-center justify-center gap-2 py-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:bg-slate-700 text-white font-bold rounded-2xl transition-all shadow-xl shadow-indigo-600/20"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Generating...
                </>
              ) : (
                <>
                  <ImageIcon size={20} />
                  Render Masterpiece
                </>
              )}
            </button>
          </form>
        </div>

        {/* Feature Highlights */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 hidden lg:block">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Pro Tips</h3>
          <ul className="space-y-3 text-sm text-slate-300">
            <li className="flex gap-2">
              <span className="text-indigo-400 font-bold">•</span>
              Use lighting terms like "Golden Hour" or "Studio Lighting".
            </li>
            <li className="flex gap-2">
              <span className="text-indigo-400 font-bold">•</span>
              Specify styles: "Cyberpunk", "Impressionist", "Minimalist".
            </li>
            <li className="flex gap-2">
              <span className="text-indigo-400 font-bold">•</span>
              Mention perspective: "Wide-angle", "Macro", "Aerial".
            </li>
          </ul>
        </div>
      </div>

      {/* Right: Gallery/Display Panel */}
      <div className="lg:col-span-7 flex flex-col h-full min-h-[500px]">
        {images.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center bg-slate-900/20 border-2 border-dashed border-slate-800 rounded-3xl">
            <div className="p-6 bg-slate-800/50 rounded-full mb-4">
              <ImageIcon className="text-slate-600" size={48} />
            </div>
            <p className="text-slate-500 font-medium">Your generated gallery will appear here</p>
          </div>
        ) : (
          <div className="flex-1 space-y-6 overflow-y-auto pr-2">
            {images.map((img) => (
              <div key={img.id} className="group relative bg-slate-900/40 border border-slate-800 rounded-3xl p-4 transition-all hover:bg-slate-900/60">
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-slate-800">
                  <img src={img.url} alt={img.prompt} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      onClick={() => handleDownload(img.url, `vision-${img.id}.png`)}
                      className="p-4 bg-white text-slate-900 rounded-full hover:scale-110 transition-transform shadow-2xl"
                    >
                      <Download size={24} />
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-slate-200 text-sm font-medium line-clamp-2">{img.prompt}</p>
                  <p className="text-[10px] text-slate-500 mt-2 flex items-center gap-1">
                    <History size={10} />
                    {new Date(img.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageView;
