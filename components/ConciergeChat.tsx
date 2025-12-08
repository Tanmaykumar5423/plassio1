import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Icons } from './ui/Icons';

export const ConciergeChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'model', text: string}[]>([
    { role: 'model', text: "Welcome to Plassio. I am your private concierge. How may I assist you with your acquisition journey today?" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<any>(null);

  useEffect(() => {
    // Initialize chat session with Gemini
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    chatSessionRef.current = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `You are the Concierge for Plassio, an ultra-luxury editorial marketplace for rare collectibles (Timepieces, Antiquities, Design, High Jewelry). 
        Your tone is sophisticated, discreet, efficient, and polite. You speak like a high-end British butler or gallery curator.
        
        Key Information about Plassio:
        - We offer curated collections, private treaty sales, and valuation services.
        - Memberships tiers: Patron, Founder, Legacy.
        - We have a "Vault" for archives and sold lots.
        - We facilitate secure auctions with KYC.
        
        Do not use emojis unless absolutely necessary and very minimal. Keep responses concise and elegant.
        If a user asks to book or buy, guide them to the 'Request Private Viewing' or 'Booking' features via the main menu.`
      }
    });
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userText = inputValue;
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsLoading(true);

    try {
      if (chatSessionRef.current) {
        const result = await chatSessionRef.current.sendMessage({ message: userText });
        setMessages(prev => [...prev, { role: 'model', text: result.text }]);
      }
    } catch (error) {
      console.error("Concierge unavailable", error);
      setMessages(prev => [...prev, { role: 'model', text: "My apologies, I am momentarily unable to reach the archives. Please try again shortly." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end font-sans">
       {/* Chat Window */}
       {isOpen && (
         <div className="mb-6 w-[350px] h-[500px] bg-[#0F0F0F] border border-gold/20 shadow-2xl flex flex-col animate-in slide-in-from-bottom-10 fade-in duration-300 rounded-sm overflow-hidden">
            {/* Header */}
            <div className="bg-[#151515] p-4 flex justify-between items-center border-b border-white/5">
               <div className="flex items-center gap-3">
                 <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                 <span className="text-gold text-xs uppercase tracking-[0.2em] font-serif">Plassio Concierge</span>
               </div>
               <button onClick={() => setIsOpen(false)} className="text-white/30 hover:text-white transition-colors">
                 <Icons.X size={14} />
               </button>
            </div>
            
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-charcoal custom-scrollbar">
               {messages.map((msg, idx) => (
                 <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] p-4 text-sm leading-relaxed shadow-lg ${
                      msg.role === 'user' 
                        ? 'bg-gradient-to-br from-gold/20 to-gold/5 text-gold border border-gold/20 rounded-tl-lg rounded-tr-lg rounded-bl-lg' 
                        : 'bg-white/5 text-cream/90 border border-white/5 rounded-tl-lg rounded-tr-lg rounded-br-lg'
                    }`}>
                      {msg.text}
                    </div>
                 </div>
               ))}
               {isLoading && (
                 <div className="flex justify-start">
                   <div className="bg-white/5 px-4 py-3 rounded-full flex gap-1 items-center border border-white/5">
                     <div className="w-1 h-1 bg-gold/50 rounded-full animate-bounce"></div>
                     <div className="w-1 h-1 bg-gold/50 rounded-full animate-bounce delay-75"></div>
                     <div className="w-1 h-1 bg-gold/50 rounded-full animate-bounce delay-150"></div>
                   </div>
                 </div>
               )}
               <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 bg-[#151515] border-t border-white/5 flex gap-3 items-center">
               <input 
                 type="text" 
                 value={inputValue}
                 onChange={(e) => setInputValue(e.target.value)}
                 placeholder="Inquire..."
                 className="flex-1 bg-transparent text-cream text-sm px-2 py-2 focus:outline-none placeholder-cream/20 border-b border-transparent focus:border-gold/30 transition-colors"
               />
               <button 
                 type="submit" 
                 disabled={isLoading}
                 className="p-2 text-gold hover:text-white hover:bg-white/5 rounded-full transition-all disabled:opacity-50"
               >
                 <Icons.ArrowRight size={18} strokeWidth={1} />
               </button>
            </form>
         </div>
       )}

       {/* Toggle Button */}
       <button 
         onClick={() => setIsOpen(!isOpen)}
         className={`w-14 h-14 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.5)] transition-all duration-500 ${
           isOpen ? 'bg-charcoal border border-gold text-gold rotate-90 scale-90' : 'bg-gold text-charcoal hover:scale-110 hover:shadow-[0_0_40px_rgba(212,175,55,0.4)]'
         }`}
       >
         {isOpen ? <Icons.X size={24} strokeWidth={1} /> : <Icons.MessageSquare size={24} strokeWidth={1} />}
       </button>
    </div>
  );
};

export default ConciergeChat;