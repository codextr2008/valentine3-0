
import React, { useState, useRef, useEffect } from 'react';
import { Send, Heart, User, X, Trash2 } from 'lucide-react';
import { startCupidChat } from '../services/geminiService';
import { ChatMessage } from '../types';

const STORAGE_KEY = 'darling_ai_chat_history';

const CupidChat: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  // Initialize state from localStorage if available
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Failed to load chat history", e);
    }
    return [
      { role: 'model', parts: [{ text: "Hello there, darling! I'm your Darling AI, your guide to all things heart-shaped. How can I help you sweep someone off their feet today?" }] }
    ];
  });
  
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<any>(null);

  // Persistence effect: save messages to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch (e) {
      console.error("Failed to save chat history", e);
    }
  }, [messages]);

  // Session initialization: Restore chat context in the Gemini instance
  useEffect(() => {
    if (!chatRef.current) {
      chatRef.current = startCupidChat(
        "You are Darling AI, a personification of love and affection. You are incredibly affectionate, warm, and poetic. You MUST address the user as 'darling' or 'my love' in almost every response. Your tone is playful and romantic. Your goal is to provide expert advice on Valentine's Week, gift ideas, and romantic gestures.",
        messages
      );
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    const newUserMessage: ChatMessage = { role: 'user', parts: [{ text: userMsg }] };
    setMessages(prev => [...prev, newUserMessage]);
    setIsLoading(true);

    try {
      const result = await chatRef.current.sendMessage({ message: userMsg });
      const modelMsg: ChatMessage = { role: 'model', parts: [{ text: result.text || '' }] };
      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', parts: [{ text: "Oops, my arrow missed its mark! Try asking again, darling." }] }]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    const initialMessage: ChatMessage[] = [
      { role: 'model', parts: [{ text: "Hello there, darling! I've cleared our old notes. Let's start a fresh chapter of our story. How can I help you today?" }] }
    ];
    setMessages(initialMessage);
    // Re-initialize chat session with empty history for a fresh model context
    chatRef.current = startCupidChat(
      "You are Darling AI, a personification of love and affection. You are incredibly affectionate, warm, and poetic. You MUST address the user as 'darling' or 'my love' in almost every response. Your tone is playful and romantic. Your goal is to provide expert advice on Valentine's Week, gift ideas, and romantic gestures.",
      []
    );
  };

  return (
    <div className="flex flex-col h-[500px] w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-rose-100">
      <div className="bg-rose-500 p-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-white/20 p-2 rounded-full">
            <Heart className="text-white" size={20} />
          </div>
          <div>
            <h3 className="text-white font-bold leading-tight">Darling AI</h3>
            <span className="text-rose-100 text-xs">Always here for love</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={clearChat} 
            className="text-white/70 hover:text-white p-1.5 rounded-full transition-colors hover:bg-white/10"
            title="Clear conversation"
          >
            <Trash2 size={18} />
          </button>
          <button onClick={onClose} className="text-white hover:bg-white/20 p-1 rounded-full">
            <X size={20} />
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-rose-50/30">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-2 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`p-2 rounded-full h-8 w-8 flex-shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-rose-100' : 'bg-rose-500'}`}>
                {msg.role === 'user' ? <User size={14} className="text-rose-600" /> : <Heart size={14} className="text-white" />}
              </div>
              <div className={`p-3 rounded-2xl text-sm ${
                msg.role === 'user' 
                  ? 'bg-rose-600 text-white rounded-tr-none' 
                  : 'bg-white text-gray-900 shadow-sm rounded-tl-none border border-rose-50'
              }`}>
                {msg.parts[0].text}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-3 rounded-2xl shadow-sm border border-rose-50 flex gap-1">
              <div className="w-1.5 h-1.5 bg-rose-300 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-rose-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-rose-100">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask darling anything..."
            className="w-full pl-4 pr-12 py-3 bg-white text-gray-900 border border-rose-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-rose-500 text-white rounded-full hover:bg-rose-600 disabled:opacity-50 transition-colors"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CupidChat;
