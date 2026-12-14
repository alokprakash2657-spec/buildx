import React, { useState } from 'react';
import { Bot, MessageSquare, Send, X } from 'lucide-react';
import { AI_EXAMPLE_QUESTIONS, getDemoAiResponse } from '../../data/marketplaceData';
import type { ChatMessage } from '../../types/buildx';

export const FloatingChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'bot',
      text: 'Hello! Welcome to BUILDX. How can I help you with your construction project?',
      timestamp: 'Just now'
    }
  ]);

  const sendQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: 'Now'
    };
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      text: getDemoAiResponse(trimmed),
      timestamp: 'Now'
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {isOpen && (
        <div
          className="mb-3 w-[350px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl animate-fade-in-up"
          role="dialog"
          aria-label="BUILDX AI Assistant Chat"
        >
          <div className="flex items-center justify-between bg-[#142B46] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F59E0B] text-[#142B46]">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold leading-tight">BUILDX Smart Assistant</div>
                <div className="text-[11px] text-amber-300">Instant Construction Guidance</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
              aria-label="Close chat panel"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-72 space-y-3 overflow-y-auto bg-slate-50 p-4">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                    m.sender === 'user'
                      ? 'bg-[#142B46] text-white rounded-br-sm'
                      : 'bg-white text-slate-700 border border-slate-200 rounded-bl-sm'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            <div className="pt-1">
              <p className="mb-1.5 text-[11px] font-medium text-slate-500">Suggested questions:</p>
              <div className="flex flex-wrap gap-1.5">
                {AI_EXAMPLE_QUESTIONS.slice(0, 3).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendQuestion(q)}
                    className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-[#142B46] hover:bg-[#F59E0B] hover:text-white transition-colors text-left"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about costs, cement, or designs..."
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-[#142B46] outline-none focus:border-[#F59E0B]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F59E0B] text-[#142B46] hover:bg-[#D97706] hover:text-white transition-colors"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Open BUILDX AI Chatbot"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F59E0B] text-[#142B46] shadow-xl ring-4 ring-amber-500/20 hover:bg-[#D97706] hover:text-white hover:scale-105 transition-all"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </button>
    </div>
  );
};
