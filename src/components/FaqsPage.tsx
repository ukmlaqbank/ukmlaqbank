import React, { useState, useMemo } from 'react';
import { HelpCircle, Search, MessageSquare, ArrowRight, X } from 'lucide-react';
import { FAQS_DATA } from '../data/faqs';

interface FaqsPageProps {
  navigate: (path: string) => void;
}

export const FaqsPage: React.FC<FaqsPageProps> = ({ navigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'faq-1': true,
    'faq-2': true,
  });

  const categories = ['All', 'Exam Overview', 'Preparation & Content', 'Platform & Access', 'Subscriptions & Billing'];

  const filteredFaqs = useMemo(() => {
    return FAQS_DATA.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAll = () => {
    const all: Record<string, boolean> = {};
    filteredFaqs.forEach((f) => (all[f.id] = true));
    setOpenIds(all);
  };

  const collapseAll = () => {
    setOpenIds({});
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Header */}
      <section className="bg-[#021e40] text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#28897d]/20 border border-[#28897d]/40 text-[#3ac2b8] text-xs font-semibold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Help &amp; Knowledge Base</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about the UKMLA exam, question bank features, NICE guidelines alignment, and subscriptions.
          </p>

          {/* Search Box */}
          <div className="max-w-xl mx-auto pt-4">
            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search FAQs by keyword (e.g., PLAB, GMC, refund, mock)..."
                className="w-full pl-12 pr-10 py-3 rounded-xl bg-white text-slate-800 text-sm placeholder-slate-400 shadow-lg focus:outline-none focus:ring-2 focus:ring-[#3ac2b8]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3 p-1 text-slate-400 hover:text-slate-600 rounded-full"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-[#021e40] text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-[#28897d]">
            <button onClick={expandAll} className="hover:underline">
              Expand All
            </button>
            <span className="text-slate-300">|</span>
            <button onClick={collapseAll} className="hover:underline">
              Collapse All
            </button>
          </div>
        </div>

        {/* FAQs List */}
        {filteredFaqs.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
            <p className="text-sm text-slate-600">No questions found matching your search term.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="mt-4 px-4 py-2 bg-[#28897d] text-white text-xs font-semibold rounded-lg"
            >
              Reset Search &amp; Filters
            </button>
          </div>
        ) : (
          <div className="space-y-3.5">
            {filteredFaqs.map((faq) => {
              const isOpen = openIds[faq.id] ?? false;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs"
                >
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full text-left px-5 py-4 flex justify-between items-center text-sm sm:text-base font-semibold text-slate-900 hover:text-[#28897d] transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <HelpCircle className="w-4 h-4 text-[#28897d] flex-shrink-0" />
                      <span>{faq.question}</span>
                    </span>
                    <span className="text-slate-400 text-lg ml-2 font-bold flex-shrink-0">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3.5">
                      <p>{faq.answer}</p>
                      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                        <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-600 font-medium">
                          {faq.category}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Still have questions */}
        <div className="mt-16 bg-white rounded-2xl p-8 border border-slate-200 text-center space-y-3 shadow-xs">
          <div className="w-12 h-12 rounded-xl bg-[#28897d]/10 text-[#28897d] flex items-center justify-center mx-auto">
            <MessageSquare className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Still have questions?</h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
            Can’t find what you’re looking for? Reach out to our medical support team and we will get back to you promptly.
          </p>
          <div className="pt-2">
            <button
              onClick={() => navigate('/contact/')}
              className="px-6 py-2.5 bg-[#28897d] hover:bg-[#206f65] text-white text-xs sm:text-sm font-bold rounded-lg shadow transition-all inline-flex items-center gap-1.5"
            >
              <span>Contact Support</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
