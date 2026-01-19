
import React, { useState } from 'react';
import { Moon, Send, Copy, Check } from 'lucide-react';
import { generateLoveWish } from '../services/geminiService';
import { AIWishParams } from '../types';

interface AIWishGeneratorProps {
  dayName: string;
}

const AIWishGenerator: React.FC<AIWishGeneratorProps> = ({ dayName }) => {
  const [params, setParams] = useState<AIWishParams>({
    recipient: '',
    relationship: 'Partner',
    mood: 'Romantic',
    dayName: dayName
  });
  const [generatedWish, setGeneratedWish] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!params.recipient) return;
    
    setIsGenerating(true);
    const wish = await generateLoveWish({ ...params, dayName });
    setGeneratedWish(wish);
    setIsGenerating(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedWish);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl border border-rose-100">
      <div className="flex items-center gap-2 mb-6">
        <div className="bg-rose-100 p-2 rounded-lg">
          <Moon className="text-rose-600" size={20} />
        </div>
        <h3 className="font-bold text-gray-900 text-lg">Darling AI Note Generator</h3>
      </div>

      {!generatedWish ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-rose-900/70 mb-1.5 uppercase tracking-widest">Recipient Name</label>
            <input 
              type="text"
              required
              className="w-full px-4 py-3 rounded-xl border border-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-white text-gray-900 placeholder:text-gray-400 shadow-sm transition-all"
              placeholder="e.g. Darling"
              value={params.recipient}
              onChange={(e) => setParams({...params, recipient: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-rose-900/70 mb-1.5 uppercase tracking-widest">Relationship</label>
              <select 
                className="w-full px-4 py-3 rounded-xl border border-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-white text-gray-900 shadow-sm transition-all appearance-none"
                style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%23e11d48\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'/%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.2em' }}
                value={params.relationship}
                onChange={(e) => setParams({...params, relationship: e.target.value})}
              >
                <option value="Partner">Partner</option>
                <option value="Crush">Crush</option>
                <option value="Spouse">Spouse</option>
                <option value="Best Friend">Best Friend</option>
                <option value="Long Distance Partner">Long Distance Partner</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-rose-900/70 mb-1.5 uppercase tracking-widest">Mood</label>
              <select 
                className="w-full px-4 py-3 rounded-xl border border-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-white text-gray-900 shadow-sm transition-all appearance-none"
                style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%23e11d48\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'/%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.2em' }}
                value={params.mood}
                onChange={(e) => setParams({...params, mood: e.target.value})}
              >
                <option value="Romantic">Romantic</option>
                <option value="Poetic">Poetic</option>
                <option value="Funny">Funny</option>
                <option value="Cheesy">Cheesy</option>
                <option value="Deep">Deep</option>
              </select>
            </div>
          </div>

          <button 
            type="submit"
            disabled={isGenerating}
            className="w-full py-4 bg-rose-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-rose-700 transition-all shadow-lg shadow-rose-200 disabled:opacity-50 active:scale-95"
          >
            {isGenerating ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Whispering to the stars...
              </span>
            ) : (
              <>
                <Send size={18} />
                Generate My Wish
              </>
            )}
          </button>
        </form>
      ) : (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
          <div className="p-6 bg-rose-50 rounded-2xl border-2 border-dashed border-rose-200 relative">
            <p className="text-gray-900 font-medium text-center leading-relaxed italic">"{generatedWish}"</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setGeneratedWish('')}
              className="flex-1 py-3 text-rose-600 font-bold text-sm hover:bg-rose-50 rounded-xl transition-colors"
            >
              Start Over
            </button>
            <button 
              onClick={copyToClipboard}
              className="flex-1 py-3 bg-rose-600 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-rose-700 transition-all shadow-md active:scale-95"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'Copied!' : 'Copy Note'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIWishGenerator;
