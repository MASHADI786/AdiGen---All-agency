import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Loader2, Bot, User } from 'lucide-react';
import { generateChatResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'system',
      text: 'ADIGEN_AI_V2.5 ONLINE. How can I assist your strategic objectives today?',
      timestamp: new Date()
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // Convert internal format to simple history for service
      const history = messages.filter(m => m.role !== 'system').map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));
      
      // Add current message to history context for the call
      history.push({ role: 'user', parts: [{ text: userMsg.text }] });

      const responseText = await generateChatResponse(userMsg.text, history);

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText || 'Transmission interrupted.',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-80 md:w-96 bg-nexus-black/95 backdrop-blur-lg border border-nexus-neonBlue/50 shadow-2xl rounded-lg overflow-hidden flex flex-col h-[500px] transition-all duration-300 origin-bottom-right">
          
          {/* Header */}
          <div className="bg-nexus-charcoal border-b border-white/10 p-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <span className="text-lg font-bold tracking-tighter text-white">
                ADIGEN<span className="text-nexus-neonBlue">.</span>
              </span>
              <div className="flex items-center gap-2 border-l border-white/20 pl-3">
                <div className="w-2 h-2 bg-nexus-neonGreen rounded-full animate-pulse"></div>
                <span className="font-mono font-bold text-xs">AURA AI</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-lg text-sm ${
                  msg.role === 'user' 
                    ? 'bg-nexus-neonBlue/10 border border-nexus-neonBlue/30 text-white' 
                    : 'bg-gray-900 border border-gray-800 text-gray-300'
                }`}>
                  <div className="flex items-center gap-2 mb-1 opacity-50 text-xs font-mono uppercase">
                    {msg.role === 'user' ? <User size={10} /> : <Bot size={10} />}
                    {msg.role === 'user' ? 'YOU' : 'AURA'}
                  </div>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-900 p-3 rounded-lg">
                  <Loader2 size={16} className="animate-spin text-nexus-neonBlue" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-nexus-charcoal border-t border-white/10 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about our services..."
              className="flex-1 bg-black border border-gray-700 rounded px-3 py-2 text-sm focus:border-nexus-neonBlue outline-none transition-colors"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading}
              className="bg-nexus-neonBlue text-black p-2 rounded hover:bg-white transition-colors disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-nexus-neonBlue hover:bg-white text-black p-4 rounded-full shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all hover:scale-110 flex items-center justify-center"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
};