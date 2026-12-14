import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Bot, Send, Sparkles } from 'lucide-react';
import { AI_EXAMPLE_QUESTIONS, getDemoAiResponse } from '../data/marketplaceData';
import type { ChatMessage } from '../types/buildx';

export const AiAssistantPage: React.FC = () => {
  const [params] = useSearchParams();
  const initialQ = params.get('q');

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const base: ChatMessage[] = [
      {
        id: 'init-1',
        sender: 'bot',
        text: 'Hello! Welcome to BUILDX. How can I help you with your construction project?',
        timestamp: 'Now'
      }
    ];
    if (initialQ) {
      base.push(
        { id: 'init-u', sender: 'user', text: initialQ, timestamp: 'Now' },
        { id: 'init-b', sender: 'bot', text: getDemoAiResponse(initialQ), timestamp: 'Now' }
      );
    }
    return base;
  });

  const [input, setInput] = useState('');

  const ask = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed, timestamp: 'Now' },
      { id: `b-${Date.now() + 1}`, sender: 'bot', text: getDemoAiResponse(trimmed), timestamp: 'Now' }
    ]);
    setInput('');
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 min-h-[75vh]">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-[#142B46]">
          <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" /> BUILDX AI Advisor
        </div>
        <h1 className="mt-2 text-3xl font-bold text-[#142B46]">Your Smart Construction Assistant</h1>
        <p className="mt-1 text-sm text-slate-600">
          Ask about house construction costs, material quantities, design compatibility, or stage-wise budgeting.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
            <h2 className="text-sm font-bold text-[#142B46] mb-3">Quick Example Questions</h2>
            <div className="space-y-2">
              {AI_EXAMPLE_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => ask(q)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-medium text-[#142B46] hover:border-[#F59E0B] hover:bg-amber-50 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft min-h-[460px]">
          <div className="flex items-center gap-3 bg-[#142B46] px-6 py-4 text-white">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F59E0B] text-[#142B46]">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold">BUILDX Construction Assistant</div>
              <div className="text-xs text-amber-300">Demo Knowledge Engine Active</div>
            </div>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 p-6">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                    m.sender === 'user'
                      ? 'bg-[#142B46] text-white rounded-br-sm'
                      : 'bg-white text-slate-700 border border-slate-200 rounded-bl-sm'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="flex items-center gap-3 border-t border-slate-200 bg-white p-4"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask your construction question..."
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#F59E0B]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-[#142B46] hover:bg-[#D97706] hover:text-white transition-colors"
            >
              <span>Send</span>
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </main>
  );
};
