import React, { useState } from 'react';
import { Check, ShieldCheck, Zap, Sparkles, HelpCircle, ArrowRight, X, CreditCard, Lock } from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '../data/plans';
import { FAQS_DATA } from '../data/faqs';

interface SubscriptionPageProps {
  navigate: (path: string) => void;
}

export const SubscriptionPage: React.FC<SubscriptionPageProps> = ({ navigate }) => {
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const comparisonFeatures = [
    { feature: '5,000+ High-Yield Questions', quarterly: true, halfYearly: true, yearly: true },
    { feature: 'GMC Blueprint 100% Aligned', quarterly: true, halfYearly: true, yearly: true },
    { feature: 'Detailed NICE Guidelines References', quarterly: true, halfYearly: true, yearly: true },
    { feature: 'Unlimited Custom Mock Exams', quarterly: true, halfYearly: true, yearly: true },
    { feature: 'Personal Performance Heatmap', quarterly: true, halfYearly: true, yearly: true },
    { feature: 'Cross-Device Multi-Sync', quarterly: true, halfYearly: true, yearly: true },
    { feature: 'Specialty-Wise Question Filter', quarterly: true, halfYearly: true, yearly: true },
    { feature: 'Spaced Repetition & Flagging', quarterly: true, halfYearly: true, yearly: true },
    { feature: 'CPSA & Clinical Skills Pearl Guides', quarterly: true, halfYearly: true, yearly: true },
    { feature: 'FY1 Prescribing & Transition Guides', quarterly: false, halfYearly: true, yearly: true },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#021e40] text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#28897d]/20 border border-[#28897d]/40 text-[#3ac2b8] text-xs font-semibold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            <span>Transparent, Flexible Revision Plans</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Choose Your Path to UKMLA Success
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Get unlimited access to 5,000+ expert-crafted Single Best Answer (SBA) questions, realistic mock tests, and NICE guideline clinical explanations.
          </p>
        </div>
      </section>

      {/* Pricing Cards Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 ${
                plan.popular
                  ? 'border-2 border-[#28897d] shadow-xl ring-4 ring-[#28897d]/10 z-10'
                  : 'border border-slate-200 shadow-sm hover:shadow-md'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-[#28897d] text-white text-[11px] font-bold px-4 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm">
                  <Sparkles className="w-3 h-3" />
                  <span>Most Popular</span>
                </div>
              )}

              <div>
                <div className="space-y-2 mb-6">
                  <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed min-h-[36px]">
                    {plan.description}
                  </p>
                </div>

                <div className="flex items-baseline gap-1.5 pb-6 border-b border-slate-100">
                  <span className="text-4xl font-extrabold text-[#021e40]">
                    {plan.price}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 uppercase">
                    / {plan.period}
                  </span>
                </div>

                <div className="py-6 space-y-3">
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">
                    What’s Included:
                  </span>
                  <ul className="space-y-2.5">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600">
                        <Check className="w-4 h-4 text-[#28897d] flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 mt-6">
                <button
                  onClick={() => navigate(`/register/?subscription_plan=${plan.id}`)}
                  className={`w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-150 flex items-center justify-center gap-2 ${
                    plan.popular
                      ? 'bg-[#28897d] hover:bg-[#206f65] text-white shadow-md shadow-[#28897d]/20'
                      : 'bg-[#021e40] hover:bg-[#0a2f5e] text-white'
                  }`}
                >
                  <span>Select Plan</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trust & Guarantee Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-base font-bold text-slate-900">
                100% Satisfaction &amp; Risk-Free Subscription
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Practice with peace of mind. Transparent billing with easy self-service cancellation at any time.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-slate-400 text-xs font-medium">
            <Lock className="w-4 h-4 text-[#28897d]" />
            <span>256-bit Encrypted Checkout • Cards, Apple Pay &amp; Google Pay</span>
          </div>
        </div>
      </section>

      {/* Plan Feature Comparison Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Compare Features Side-by-Side
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Find the right revision duration for your exam date.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xs border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="p-4 sm:p-5 text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Features
                  </th>
                  <th className="p-4 sm:p-5 text-xs font-bold text-[#28897d] uppercase tracking-wider text-center bg-[#28897d]/5">
                    Quarterly ($79)
                  </th>
                  <th className="p-4 sm:p-5 text-xs font-bold text-slate-700 uppercase tracking-wider text-center">
                    6 Months ($149)
                  </th>
                  <th className="p-4 sm:p-5 text-xs font-bold text-slate-700 uppercase tracking-wider text-center">
                    1 Year ($249)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm text-slate-600">
                {comparisonFeatures.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50/60 transition-colors">
                    <td className="p-4 sm:p-5 font-medium text-slate-800">
                      {row.feature}
                    </td>
                    <td className="p-4 sm:p-5 text-center bg-[#28897d]/5">
                      {row.quarterly ? (
                        <Check className="w-4 h-4 text-emerald-500 mx-auto" />
                      ) : (
                        <X className="w-4 h-4 text-slate-300 mx-auto" />
                      )}
                    </td>
                    <td className="p-4 sm:p-5 text-center">
                      {row.halfYearly ? (
                        <Check className="w-4 h-4 text-emerald-500 mx-auto" />
                      ) : (
                        <X className="w-4 h-4 text-slate-300 mx-auto" />
                      )}
                    </td>
                    <td className="p-4 sm:p-5 text-center">
                      {row.yearly ? (
                        <Check className="w-4 h-4 text-emerald-500 mx-auto" />
                      ) : (
                        <X className="w-4 h-4 text-slate-300 mx-auto" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Subscription FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="text-center space-y-2 mb-10">
          <span className="text-xs font-bold text-[#28897d] uppercase tracking-wider">
            Got Questions?
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Subscription FAQs
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS_DATA.slice(0, 5).map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left px-5 py-4 flex justify-between items-center text-sm font-semibold text-slate-900 hover:text-[#28897d] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#28897d] flex-shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <span className="text-slate-400 font-bold ml-2">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
