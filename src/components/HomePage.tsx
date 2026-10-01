import React, { useState } from 'react';
import { HomeHeroSlider } from './HomeHeroSlider';
import {
  BookOpen,
  Award,
  ShieldCheck,
  Clock,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  Sparkles,
  Users,
  Star,
  Activity,
  ChevronRight,
  TrendingUp,
  Brain,
  FileCheck2
} from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '../data/plans';
import { FAQS_DATA } from '../data/faqs';
import postsSummaryData from '../data/posts_summary.json';
import { PostSummary } from '../types';
import { normalizeImagePath, handlePostImageError } from '../utils/imageHelper';

interface HomePageProps {
  navigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');

  // Interactive sample questions
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);

  const sampleQuestions = [
    {
      specialty: "Respiratory Medicine / Emergency",
      stem: "A 62-year-old male with a 40 pack-year smoking history presents to the Emergency Department with acute shortness of breath, productive cough with purulent green sputum, and increased wheeze. On examination, respiratory rate is 28/min, pulse 105 bpm, blood pressure 135/85 mmHg, and oxygen saturation is 87% on room air. Arterial Blood Gas (ABG) shows pH 7.31, PaCO2 6.8 kPa, PaO2 7.1 kPa, HCO3- 29 mmol/L. According to NICE guidelines, what is the most appropriate initial oxygen therapy target and delivery system?",
      options: [
        "Target SpO2 94-98% via high-flow reservoir mask (15 L/min)",
        "Target SpO2 88-92% via 24% or 28% Venturi mask",
        "Immediate endotracheal intubation and invasive mechanical ventilation",
        "Target SpO2 90-94% via simple face mask (6 L/min)",
        "Room air observation until chest radiography is completed"
      ],
      correctIndex: 1,
      explanation: "In acute exacerbation of COPD (AECOPD) complicated by hypercapnic respiratory acidosis (pH < 7.35, PaCO2 > 6.0 kPa with compensatory elevated bicarbonate indicating chronic retention), NICE guidelines recommend a controlled target oxygen saturation of 88-92% using a Venturi mask (starting at 24% or 28%) to prevent worsening hypercapnia and loss of hypoxic respiratory drive.",
      guideline: "NICE Guideline [NG115] - Chronic obstructive pulmonary disease: diagnosis & management"
    },
    {
      specialty: "Cardiology / Acute Medicine",
      stem: "A 58-year-old female presents with acute onset central crushing chest pain radiating to her left arm of 45 minutes duration. The ECG demonstrates 3 mm ST-segment elevation in leads V1 to V4. Her blood pressure is 140/90 mmHg, and heart rate is 84 bpm. What is the most appropriate immediate definitive management strategy according to NICE guidelines?",
      options: [
        "Intravenous thrombolysis with tenecteplase within 60 minutes",
        "Emergency coronary artery bypass grafting (CABG)",
        "Primary percutaneous coronary intervention (PPCI) if deliverable within 120 minutes of anticipated fibrinolysis",
        "High-dose aspirin and clopidogrel with outpatient angiography referral",
        "Sublingual glyceryl trinitrate with urgent echocardiography"
      ],
      correctIndex: 2,
      explanation: "NICE guidelines [CG95/CG167] recommend primary percutaneous coronary intervention (PPCI) as the preferred reperfusion strategy for patients with ST-segment elevation myocardial infarction (STEMI) presenting within 12 hours of symptom onset, provided it can be delivered within 120 minutes of when fibrinolysis could have been given.",
      guideline: "NICE Guideline [CG167] - Acute coronary syndromes in adults"
    }
  ];

  const currentQ = sampleQuestions[activeQuestionIndex];
  const latestPosts = (postsSummaryData as PostSummary[]).slice(0, 3);

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const handleSwitchQuestion = (index: number) => {
    setActiveQuestionIndex(index);
    setSelectedOption(null);
    setShowExplanation(false);
  };

  return (
    <div className="bg-white">
      {/* 1. Hero Carousel Banner */}
      <HomeHeroSlider navigate={navigate} />

      {/* 2. Key Metrics Bar */}
      <section className="bg-[#021e40] text-white py-10 border-t border-[#092d5c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
            <div className="space-y-1 pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#3ac2b8]">5,000+</div>
              <div className="text-xs sm:text-sm text-slate-300 font-medium">Exam-Style MCQs</div>
            </div>
            <div className="space-y-1 pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#3ac2b8]">98.2%</div>
              <div className="text-xs sm:text-sm text-slate-300 font-medium">First-Time Pass Rate</div>
            </div>
            <div className="space-y-1 pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#3ac2b8]">12,000+</div>
              <div className="text-xs sm:text-sm text-slate-300 font-medium">UK &amp; IMG Candidates</div>
            </div>
            <div className="space-y-1 pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#3ac2b8]">100%</div>
              <div className="text-xs sm:text-sm text-slate-300 font-medium">GMC Blueprint Aligned</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Highlights */}
      <section className="py-20 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-[#28897d] uppercase tracking-wider">
              Comprehensive AKT Preparation
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Built Specifically for the UK Medical Licensing Assessment
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Every feature is engineered to simulate the actual exam, reinforce high-yield clinical facts, and sharpen your diagnostic instincts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs hover:shadow-lg transition-all duration-200">
              <div className="w-12 h-12 rounded-xl bg-[#28897d]/10 text-[#28897d] flex items-center justify-center mb-5">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">5,000+ High-Yield Questions</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Thousands of Single Best Answer (SBA) scenarios written to mirror the difficulty, clinical tone, and depth of the actual exam.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs hover:shadow-lg transition-all duration-200">
              <div className="w-12 h-12 rounded-xl bg-[#28897d]/10 text-[#28897d] flex items-center justify-center mb-5">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">GMC Blueprint Aligned</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Mapped to the official GMC content map, ensuring complete coverage across medicine, surgery, paediatrics, O&amp;G, and ethics.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs hover:shadow-lg transition-all duration-200">
              <div className="w-12 h-12 rounded-xl bg-[#28897d]/10 text-[#28897d] flex items-center justify-center mb-5">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">NICE Guideline Rationale</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Detailed explanations for every question explaining why the correct answer is right and why distractors are incorrect.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs hover:shadow-lg transition-all duration-200">
              <div className="w-12 h-12 rounded-xl bg-[#28897d]/10 text-[#28897d] flex items-center justify-center mb-5">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Timed Mock Exams</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Build exam stamina with full-length 200-question timed mocks split into two 2-hour papers matching real test day conditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Sample Question (Try Before Subscribing) */}
      <section className="py-20 md:py-24 bg-white border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-10">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
              <Activity className="w-3.5 h-3.5" />
              <span>Interactive Practice Experience</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Sample UKMLA Question of the Day
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Experience the realistic question style and detailed clinical explanations provided for all 5,000+ questions.
            </p>

            {/* Question Switcher Tabs */}
            <div className="pt-4 flex justify-center gap-2">
              {sampleQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSwitchQuestion(idx)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeQuestionIndex === idx
                      ? 'bg-[#021e40] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Case {idx + 1}: {q.specialty.split('/')[0].trim()}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-300 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between text-xs text-slate-500 border-b border-slate-200 pb-3 gap-2">
              <span className="font-bold text-[#021e40]">{currentQ.specialty}</span>
              <span className="font-medium bg-slate-200/80 px-2.5 py-0.5 rounded text-slate-700">
                Single Best Answer (SBA)
              </span>
            </div>

            <p className="text-sm sm:text-base text-slate-800 font-medium leading-relaxed">
              {currentQ.stem}
            </p>

            {/* Options */}
            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                let btnStyle = 'border-slate-300 bg-white text-slate-800 hover:border-[#28897d]';
                if (showExplanation) {
                  if (idx === currentQ.correctIndex) {
                    btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold ring-1 ring-emerald-500';
                  } else if (selectedOption === idx) {
                    btnStyle = 'border-rose-400 bg-rose-50 text-rose-900';
                  }
                } else if (selectedOption === idx) {
                  btnStyle = 'border-[#28897d] bg-[#28897d]/10 text-[#021e40] font-semibold ring-1 ring-[#28897d]';
                }

                return (
                  <button
                    key={idx}
                    disabled={showExplanation}
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-all flex items-start gap-3 ${btnStyle}`}
                  >
                    <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="leading-relaxed">{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center justify-between pt-2 gap-3">
              {!showExplanation ? (
                <button
                  disabled={selectedOption === null}
                  onClick={() => setShowExplanation(true)}
                  className="px-6 py-2.5 bg-[#28897d] hover:bg-[#206f65] text-white text-xs sm:text-sm font-semibold rounded-lg shadow disabled:opacity-40 transition-all"
                >
                  Submit &amp; View Explanation
                </button>
              ) : (
                <button
                  onClick={() => {
                    setSelectedOption(null);
                    setShowExplanation(false);
                  }}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-medium rounded-lg"
                >
                  Try Again
                </button>
              )}

              <button
                onClick={() => navigate('/subscription/')}
                className="text-xs font-semibold text-[#28897d] hover:underline flex items-center gap-1"
              >
                <span>Unlock All 5,000+ Questions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Explanation card */}
            {showExplanation && (
              <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-3 animate-in fade-in duration-300">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Clinical Reasoning &amp; NICE Guidelines</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                  {currentQ.explanation}
                </p>
                <div className="pt-2 text-[11px] text-slate-600 font-medium flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{currentQ.guideline}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. Subscription Plans Section */}
      <section className="py-20 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-[#28897d] uppercase tracking-wider">
              Flexible Revision Packages
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Choose Your Subscription Plan
            </h2>
            <p className="text-base text-slate-600">
              Start preparing with the UK’s leading medical exam question bank today.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {SUBSCRIPTION_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`relative bg-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all ${
                  plan.popular
                    ? 'border-2 border-[#28897d] shadow-xl ring-4 ring-[#28897d]/10 scale-[1.02] z-10'
                    : 'border border-slate-200 shadow-sm hover:shadow-md'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-[#28897d] text-white text-[11px] font-bold px-3.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-xs">
                    <Sparkles className="w-3 h-3" />
                    <span>Popular</span>
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                    <p className="text-xs text-slate-500 mt-1 min-h-[32px]">{plan.description}</p>
                  </div>

                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                      {plan.price}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      /{plan.period.toLowerCase()}
                    </span>
                  </div>

                  <button
                    onClick={() => navigate(`/register/?subscription_plan=${plan.id}`)}
                    className={`w-full py-2.5 px-4 rounded-lg text-xs font-bold transition-all ${
                      plan.popular
                        ? 'bg-[#28897d] text-white hover:bg-[#206f65] shadow'
                        : 'bg-[#021e40] text-white hover:bg-[#0a2f5e]'
                    }`}
                  >
                    Subscribe Now
                  </button>

                  <div className="pt-3 border-t border-slate-100">
                    <ul className="space-y-2">
                      {plan.features.slice(0, 5).map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#28897d] flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 text-center">
                  <a
                    href="/subscription/"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/subscription/');
                    }}
                    className="text-[11px] text-[#28897d] font-semibold hover:underline"
                  >
                    View all plan details &rarr;
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Candidate Testimonials */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-[#28897d] uppercase tracking-wider">
              Candidate Feedback
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Trusted by Thousands of Doctors
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Read feedback from doctors who passed their UK Medical Licensing Assessment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 shadow-xs flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <h4 className="font-bold text-slate-900 text-base">Invaluable Resource!</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                  “The question bank was incredibly comprehensive, and the explanations were crystal clear. I felt so much more confident. The mock exams were particularly helpful.”
                </p>
              </div>
              <div className="pt-6 border-t border-slate-200 mt-6">
                <p className="text-xs font-bold text-slate-900">Dr. Sarah K.</p>
                <p className="text-[11px] text-slate-500">UK Medical Graduate (Passed AKT)</p>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 shadow-xs flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <h4 className="font-bold text-slate-900 text-base">Best UKMLA Prep I Found</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                  “As an IMG, this Qbank aligned perfectly with the UKMLA blueprint. The detailed explanations linked to NICE guidelines were a game-changer. Highly recommended!”
                </p>
              </div>
              <div className="pt-6 border-t border-slate-200 mt-6">
                <p className="text-xs font-bold text-slate-900">Dr. Ahmed M.</p>
                <p className="text-[11px] text-slate-500">International Medical Graduate</p>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 shadow-xs flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <h4 className="font-bold text-slate-900 text-base">Boosted My Score Significantly</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                  “Custom quizzes helped me focus on weaknesses. Performance analytics showed where to improve. My practice scores shot up within weeks. Thank you!”
                </p>
              </div>
              <div className="pt-6 border-t border-slate-200 mt-6">
                <p className="text-xs font-bold text-slate-900">Dr. Priya R.</p>
                <p className="text-[11px] text-slate-500">FY1 Foundation Doctor</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Recent High-Yield Blog Articles */}
      <section className="py-20 md:py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
            <div>
              <span className="text-xs font-bold text-[#28897d] uppercase tracking-wider">
                Clinical Knowledge Base
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Latest UKMLA Guides &amp; NICE Updates
              </h2>
            </div>
            <button
              onClick={() => navigate('/blog/')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#28897d] hover:underline"
            >
              <span>Explore All 170+ Articles</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestPosts.map((post) => (
              <article
                key={post.id}
                onClick={() => navigate(`/${post.slug}/`)}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#28897d]/50 shadow-xs hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-video bg-slate-100 overflow-hidden">
                    <img
                      src={normalizeImagePath(post.featuredImage)}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-300"
                      onError={(e) => handlePostImageError(e, post)}
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 space-y-2">
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#28897d] transition-colors line-clamp-2 leading-snug">
                      {post.title.replace(/&amp;/g, '&')}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {post.excerpt.replace(/<[^>]+>/g, '').replace(/&hellip;/g, '...').slice(0, 110)}...
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#28897d]">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Frequently Asked Questions */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-12">
            <span className="text-xs font-bold text-[#28897d] uppercase tracking-wider">
              Got Questions?
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS_DATA.slice(0, 5).map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left px-5 py-4 flex justify-between items-center text-sm sm:text-base font-semibold text-slate-900 hover:text-[#28897d] transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-[#28897d] flex-shrink-0" />
                      <span>{faq.question}</span>
                    </span>
                    <span className="text-slate-400 text-lg ml-2 font-bold">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200 pt-3">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-center mt-8">
            <button
              onClick={() => navigate('/faqs/')}
              className="text-xs font-bold text-[#28897d] hover:underline"
            >
              View all frequently asked questions &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* 9. Final Call to Action */}
      <section className="bg-[#021e40] text-white py-16 md:py-20 border-t border-[#092d5c]">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Ace Your UKMLA Exam?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Get instant access to 5,000+ GMC blueprint aligned MCQs, in-depth clinical rationales, and full-length timed mock papers.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <button
              onClick={() => navigate('/subscription/')}
              className="px-8 py-3.5 bg-[#28897d] hover:bg-[#206f65] text-white font-bold text-sm rounded-xl shadow-lg shadow-[#28897d]/30 transition-all"
            >
              Choose Your Subscription
            </button>
            <button
              onClick={() => navigate('/contact/')}
              className="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-xl border border-white/20 transition-all"
            >
              Contact Academic Team
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
