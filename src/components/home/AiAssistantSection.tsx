import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, MessageCircle, Sparkles } from 'lucide-react';
import { AI_EXAMPLE_QUESTIONS } from '../../data/marketplaceData';

export const AiAssistantSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-slate-100/80 border-y border-slate-200/70 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#142B46] px-3.5 py-1.5 text-xs font-semibold text-[#F59E0B]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI Construction Advisor</span>
            </div>
            <h2 className="text-3xl font-bold text-[#142B46]">Your Smart Construction Assistant</h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Get instant guidance about building designs, construction costs, materials, budgeting and construction processes.
            </p>
            <button
              type="button"
              onClick={() => navigate('/ai-assistant')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#142B46] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#F59E0B] hover:text-[#142B46] transition-all"
            >
              <Bot className="h-4 w-4" />
              <span>Chat With AI</span>
            </button>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-soft space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                Try asking BUILDX AI
              </div>
              {AI_EXAMPLE_QUESTIONS.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => navigate(`/ai-assistant?q=${encodeURIComponent(question)}`)}
                  className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-left text-sm font-medium text-[#142B46] hover:border-[#F59E0B] hover:bg-amber-50/70 transition-all"
                >
                  <span>{question}</span>
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
