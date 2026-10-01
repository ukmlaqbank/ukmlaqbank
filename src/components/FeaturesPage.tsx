import React from 'react';
import {
  CheckCircle2,
  BarChart3,
  Clock,
  BookOpen,
  Smartphone,
  Award,
  Zap,
  ShieldCheck,
  ArrowRight,
  Filter,
  Layers,
  Sparkles
} from 'lucide-react';

interface FeaturesPageProps {
  navigate: (path: string) => void;
}

export const FeaturesPage: React.FC<FeaturesPageProps> = ({ navigate }) => {
  const coreFeatures = [
    {
      icon: BookOpen,
      title: '5,000+ High-Yield MCQs',
      desc: 'Extensive bank of Single Best Answer (SBA) questions reflecting the difficulty, style, and breadth of the real UKMLA Applied Knowledge Test (AKT).'
    },
    {
      icon: Award,
      title: '100% GMC Blueprint Aligned',
      desc: 'Mapped meticulously to the General Medical Council (GMC) UKMLA Content Map, ensuring every specialty, condition, and presentation is tested.'
    },
    {
      icon: ShieldCheck,
      title: 'NICE Guideline Explanations',
      desc: 'Comprehensive rationales explaining not just why the right answer is correct, but why distractors are incorrect, directly backed by UK clinical guidelines.'
    },
    {
      icon: Clock,
      title: 'Realistic Mock Exam Mode',
      desc: 'Simulate official testing conditions with full 200-question timed mock exams split into two 2-hour papers, matching real testing stamina.'
    },
    {
      icon: BarChart3,
      title: 'Smart Performance Heatmap',
      desc: 'Identify weak clinical domains instantly. Track your score trajectory, peer percentile ranking, and time spent per question.'
    },
    {
      icon: Smartphone,
      title: 'Seamless Mobile & Tablet Study',
      desc: 'Study on ward rounds, commutes, or at home. Fully responsive interface with real-time cloud synchronization across all your devices.'
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Header */}
      <section className="bg-[#021e40] text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#28897d]/20 border border-[#28897d]/40 text-[#3ac2b8] text-xs font-semibold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            <span>Engineered for UKMLA High Scores</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Features Built for Complete Exam Mastery
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Everything you need to master the UKMLA AKT with confidence, from high-yield clinical questions to in-depth NICE guideline explanations.
          </p>
          <div className="pt-4">
            <button
              onClick={() => navigate('/subscription/')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-[#28897d] hover:bg-[#206f65] shadow-lg shadow-[#28897d]/30 transition-all"
            >
              <span>Explore Revision Packages</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Why Candidates Choose UKMLA Question Bank
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Designed by NHS clinicians to provide the most realistic, high-yield preparation available.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreFeatures.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-8 border border-slate-200 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-[#28897d]/10 text-[#28897d] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Deep-Dive Comparison */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-bold text-[#28897d] uppercase tracking-wider">
                Clinical Precision
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Detailed Explanations Backed by UK National Guidelines
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Memorizing answers won’t help you on exam day. That’s why our questions teach clinical reasoning:
              </p>
              <ul className="space-y-3">
                {[
                  'NICE guideline references for first-line vs. second-line interventions',
                  'British National Formulary (BNF) drug protocols, contraindications, and adverse effects',
                  'High-yield clinical diagnostic algorithms & investigation interpretations',
                  'Distractor breakdowns explaining why each option is not the single best answer'
                ].map((pt, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#28897d] flex-shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <button
                  onClick={() => navigate('/blog/')}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#28897d] hover:text-[#206f65]"
                >
                  <span>Browse Sample Clinical Guides in our Blog</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-slate-900 text-white p-8 sm:p-10 rounded-2xl border border-slate-800 shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#3ac2b8]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Live Performance Analytics Preview
                  </span>
                </div>
                <span className="text-xs text-emerald-400 font-semibold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                  Ready for AKT
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-300">Cardiovascular Medicine</span>
                    <span className="font-bold text-emerald-400">88%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className="bg-[#28897d] h-2 rounded-full w-[88%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-300">Respiratory &amp; Critical Care</span>
                    <span className="font-bold text-emerald-400">92%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className="bg-[#28897d] h-2 rounded-full w-[92%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-300">Medical Ethics &amp; Law</span>
                    <span className="font-bold text-emerald-400">95%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className="bg-[#28897d] h-2 rounded-full w-[95%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-300">Obstetrics &amp; Gynaecology</span>
                    <span className="font-bold text-amber-400">74%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className="bg-amber-500 h-2 rounded-full w-[74%]" />
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 pt-2 leading-relaxed border-t border-slate-800">
                Custom test creation lets you target questions from areas scoring below 75%, rapidly turning weak points into strengths.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-50 py-16 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Start Practicing Today
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
            Gain immediate access to 5,000+ questions, performance analytics, and timed mock tests.
          </p>
          <button
            onClick={() => navigate('/subscription/')}
            className="px-8 py-3.5 bg-[#28897d] hover:bg-[#206f65] text-white font-bold text-sm rounded-xl shadow-md transition-all"
          >
            Choose a Plan &amp; Start
          </button>
        </div>
      </section>
    </div>
  );
};
