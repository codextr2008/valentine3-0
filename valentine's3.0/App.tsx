
import React, { useState, useEffect } from 'react';
import { Heart, MessageCircle, Calendar, Moon, ChevronRight, Share2, Lock, Clock, Eye } from 'lucide-react';
import { VALENTINE_DAYS, ICON_MAP } from './constants';
import DaySelector from './components/DaySelector';
import AIWishGenerator from './components/AIWishGenerator';
import CupidChat from './components/CupidChat';
import FloatingHearts from './components/FloatingHearts';
import Logo from './components/Logo';
import { ValentineDay } from './types';

const App: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<ValentineDay | null>(null);
  const [showCupid, setShowCupid] = useState(false);
  const [appState, setAppState] = useState<'PRE_LAUNCH' | 'LIVE' | 'POST_LAUNCH'>('PRE_LAUNCH');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentDate(new Date()), 60000);
    
    const month = currentDate.getMonth() + 1; 
    const date = currentDate.getDate();
    
    if (!isPreviewMode) {
      if (month < 2 || (month === 2 && date < 7)) {
        setAppState('PRE_LAUNCH');
      } else if (month === 2 && date >= 7 && date <= 14) {
        setAppState('LIVE');
        const dayData = VALENTINE_DAYS.find(d => d.id === date);
        if (dayData && !selectedDay) setSelectedDay(dayData);
      } else {
        setAppState('POST_LAUNCH');
        if (!selectedDay) setSelectedDay(VALENTINE_DAYS[VALENTINE_DAYS.length - 1]);
      }
    } else {
      setAppState('LIVE');
      if (!selectedDay) setSelectedDay(VALENTINE_DAYS[0]);
    }

    return () => clearInterval(timer);
  }, [currentDate, isPreviewMode, selectedDay]);

  const shareWish = () => {
    if (!selectedDay) return;
    const text = `Happy ${selectedDay.name}! ❤️\n\n"${selectedDay.defaultWish}"\n\nCelebrate with me here:`;
    if (navigator.share) {
      navigator.share({
        title: `${selectedDay.name} Wishes`,
        text: text,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(`${text} ${window.location.href}`);
      alert("Wish copied to clipboard! Share it with your loved ones.");
    }
  };

  // Pre-Feb 7th Interface
  if (appState === 'PRE_LAUNCH' && !isPreviewMode) {
    return (
      <div className="min-h-screen bg-rose-50 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
        <FloatingHearts />
        <div className="relative z-10 space-y-8 animate-in fade-in zoom-in duration-1000 flex flex-col items-center">
          <div className="bg-white p-6 rounded-[40px] shadow-2xl shadow-rose-200 inline-block mb-4">
            <Heart className="text-rose-500 fill-rose-500 animate-pulse" size={64} />
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter">
            Love is <span className="text-rose-600">Preparing...</span>
          </h1>
          <p className="text-xl text-gray-600 font-medium max-w-md mx-auto leading-relaxed">
            The magic of Valentine's Week begins on <span className="font-bold text-rose-500">February 7th</span>. We are currently polishing the stars for you.
          </p>
          
          <div className="flex flex-col gap-4 items-center">
            <div className="flex items-center justify-center gap-3 bg-white/80 backdrop-blur px-8 py-4 rounded-full border border-rose-100 shadow-sm">
              <Clock className="text-rose-500" size={20} />
              <span className="font-bold text-gray-800 tracking-wide uppercase text-sm">Strictly Locked Until Launch</span>
            </div>
            
            <button 
              onClick={() => setIsPreviewMode(true)}
              className="flex items-center gap-2 text-rose-400 hover:text-rose-600 font-bold text-sm transition-colors group"
            >
              <Eye size={16} className="group-hover:scale-110 transition-transform" />
              Preview Live Content
            </button>
          </div>

          <div className="pt-16">
             <Logo size={140} />
          </div>
        </div>
      </div>
    );
  }

  const IconComponent = selectedDay ? ICON_MAP[selectedDay.icon] : Heart;
  const displayDate = isPreviewMode ? 7 : currentDate.getDate();

  return (
    <div className={`min-h-screen bg-gradient-to-br ${selectedDay?.gradient || 'from-rose-50 to-rose-100'} transition-colors duration-1000 relative pb-20 overflow-hidden`}>
      <FloatingHearts />

      <header className="p-6 flex justify-between items-center relative z-10 max-w-5xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="bg-red-500 p-2.5 rounded-2xl shadow-lg shadow-red-200">
            <Heart className="text-white fill-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-gray-900 tracking-tight">Valen-Time</h1>
            <div className="flex items-center gap-1">
              <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest">
                {isPreviewMode ? 'Preview Mode' : 'Season of Love'}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {isPreviewMode && (
            <button 
              onClick={() => setIsPreviewMode(false)}
              className="bg-gray-900 text-white px-4 py-2 rounded-full text-xs font-bold hover:bg-black transition-all"
            >
              Exit Preview
            </button>
          )}
          <button 
            onClick={() => setShowCupid(!showCupid)}
            className="bg-white p-3.5 rounded-full shadow-xl border border-rose-100 hover:scale-110 active:scale-95 transition-all relative group"
          >
            <MessageCircle className="text-rose-500 group-hover:text-rose-600" size={24} />
            {!showCupid && <span className="absolute -top-1 -right-1 flex h-5 w-5 bg-red-500 text-white text-[10px] font-bold items-center justify-center rounded-full border-2 border-white animate-bounce shadow-sm">1</span>}
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 relative z-10">
        <section className="mb-10">
          <div className="flex items-center gap-2 mb-5">
            <Calendar className="text-rose-900/40" size={18} />
            <h2 className="text-xs font-black text-rose-900/60 uppercase tracking-[0.2em]">The Valentine's Roadmap</h2>
          </div>
          <DaySelector 
            currentDayId={selectedDay?.id || 7} 
            onSelectDay={(day) => setSelectedDay(day)} 
            todayDate={displayDate}
          />
        </section>

        {selectedDay && (
          <section className="mb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-[48px] p-8 md:p-12 shadow-2xl shadow-rose-200/50 border border-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-48 h-48 bg-rose-50 rounded-full blur-3xl opacity-60"></div>
              
              <div className="flex flex-col items-center text-center relative z-10">
                <div className={`w-24 h-24 rounded-3xl ${selectedDay.color} bg-current/10 flex items-center justify-center mb-8 transform transition-transform group-hover:rotate-3`}>
                  <IconComponent size={48} />
                </div>
                
                <h2 className="text-5xl font-romantic font-bold text-gray-900 mb-3">
                  {selectedDay.name}
                </h2>
                <p className="text-sm text-gray-600 font-semibold mb-10 max-w-[280px] leading-relaxed">
                  {selectedDay.description}
                </p>

                <div className="relative w-full max-w-md">
                  <div className="absolute -inset-2 bg-gradient-to-r from-rose-400 to-pink-500 rounded-[32px] blur opacity-10"></div>
                  <div className="relative px-8 py-12 bg-rose-50/60 rounded-[32px] border border-rose-100/50 backdrop-blur-sm">
                    <p className="text-xl md:text-2xl font-bold text-gray-800 italic leading-snug">
                      "{selectedDay.defaultWish}"
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-10 w-full">
                  <button 
                    onClick={shareWish}
                    className="flex-1 py-4.5 bg-gray-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-black transition-all shadow-xl shadow-gray-200 active:scale-95"
                  >
                    <Share2 size={20} />
                    Share Love
                  </button>
                  <button 
                     onClick={() => {
                       const el = document.getElementById('generator');
                       el?.scrollIntoView({ behavior: 'smooth' });
                     }}
                     className="py-4.5 px-6 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center font-bold hover:bg-rose-200 transition-all active:scale-95"
                  >
                    <ChevronRight size={24} className="mr-1" />
                    Write Custom
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        <section id="generator" className="mb-14 scroll-mt-6">
          <div className="flex items-center gap-2 mb-5">
            <Moon className="text-rose-500" size={18} />
            <h2 className="text-xs font-black text-rose-900/60 uppercase tracking-[0.2em]">Personalize Your Love</h2>
          </div>
          <AIWishGenerator dayName={selectedDay?.name || 'Valentine'} />
        </section>

        <section className="bg-white/40 backdrop-blur-md p-8 rounded-[32px] border border-white shadow-sm mb-14">
          <h4 className="font-black text-gray-900 text-lg mb-3">Love Chronicles</h4>
          <p className="text-gray-800 leading-relaxed font-medium">
            Every day this week unlocks a new way to say "I love you". From the fragrant beginnings of Rose Day to the eternal promise of Valentine's Day, we guide your heart.
          </p>
        </section>
      </main>

      {showCupid && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/40 backdrop-blur-md animate-in fade-in zoom-in duration-300">
          <CupidChat onClose={() => setShowCupid(false)} />
        </div>
      )}

      <div className="fixed bottom-8 right-8 z-40 hidden sm:block">
        <button 
          onClick={() => setShowCupid(true)}
          className="flex items-center gap-4 bg-white px-7 py-4.5 rounded-[24px] shadow-2xl hover:scale-105 active:scale-95 transition-all group border border-rose-50"
        >
          <div className="bg-rose-500 p-2.5 rounded-full group-hover:rotate-12 transition-transform shadow-lg shadow-rose-200">
            <Heart className="text-white fill-white" size={20} />
          </div>
          <span className="font-extrabold text-gray-800">Ask Darling Anything</span>
        </button>
      </div>
      
      <footer className="py-16 px-6 relative z-10 max-w-5xl mx-auto w-full">
        <div className="flex flex-col items-center justify-center gap-8 border-t border-rose-200/30 pt-16">
          <div className="inline-flex items-center gap-2 px-6 py-2 bg-white/50 rounded-full border border-white backdrop-blur-sm order-1">
            <p className="text-sm text-gray-600 flex items-center gap-1.5 font-bold">
              Made with <Heart size={14} className="text-red-500 fill-red-500 animate-pulse" /> by Love
            </p>
          </div>
          <div className="flex flex-col items-center justify-center order-2">
            <Logo size={120} />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
