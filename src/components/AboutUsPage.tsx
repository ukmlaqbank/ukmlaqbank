import React, { useState } from 'react';
import {
  ShieldCheck,
  Award,
  Users,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Stethoscope,
  Sparkles,
  TrendingUp,
  GraduationCap,
  Target,
  FileText,
  Activity,
  Globe,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  HeartPulse,
  Brain,
  Check,
  Building,
  Microscope,
  Compass
} from 'lucide-react';

interface AboutUsPageProps {
  navigate: (path: string) => void;
}

export const AboutUsPage: React.FC<AboutUsPageProps> = ({ navigate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(prev => (prev === index ? null : index));
  };

  const highYieldTopics = [
    { name: 'COPD Management NICE Guidelines', slug: 'copd-management-nice' },
    { name: 'Anaphylaxis Management UKMLA', slug: 'anaphylaxis-management-ukmla' },
    { name: 'Unconscious Patient Management', slug: 'unconscious-patient-management-ukmla' },
    { name: 'Red Flag Symptoms for UKMLA', slug: 'red-flag-symptoms-for-ukmla' },
    { name: 'Procedural Skills for UKMLA CPSA', slug: 'procedural-skills-for-ukmla-cpsa' },
    { name: 'High Yield Pharmacology for UKMLA', slug: 'high-yield-pharmacology-for-ukmla' },
    { name: 'Acute Coronary Syndrome Guidelines', slug: 'blog' },
    { name: 'Type 2 Diabetes Management NICE', slug: 'blog' },
    { name: 'Sepsis Six & Resuscitation UK', slug: 'blog' },
    { name: 'Asthma BTS/SIGN Management', slug: 'blog' },
    { name: 'GMC Good Medical Practice & Ethics', slug: 'features' },
    { name: 'Prescribing Safety Assessment (PSA)', slug: 'features' },
  ];

  const editorialMembers = [
    {
      name: 'Dr. Alistair Vance, MBBS, MRCP (UK)',
      role: 'Head of Clinical Content & Acute Medicine Lead',
      bio: 'NHS Specialty Registrar in Acute Internal Medicine and Medical Registrar with 8+ years experience training junior doctors and medical students for MRCP and UKMLA finals.',
      specialty: 'Acute Medicine & Cardiology'
    },
    {
      name: 'Dr. Sarah Jenkins, MBChB, MRCGP, PGCert Med Ed',
      role: 'Primary Care & Prescribing Safety Lead',
      bio: 'GP Partner, clinical supervisor, and former OSCE examiner for university medical schools. Lead author of our primary care and prescribing safety syllabus.',
      specialty: 'General Practice & Therapeutics'
    },
    {
      name: 'Dr. Tariq Al-Mansoor, MBBS, MRCS (Eng)',
      role: 'Surgical Specialties & Trauma Lead',
      bio: 'Specialist Registrar in General and Colorectal Surgery. Former International Medical Graduate (IMG) who achieved top decile in PLAB and GMC licensing assessments.',
      specialty: 'General Surgery & Trauma'
    },
    {
      name: 'Dr. Priya Sharma, MBBS, MRCPCH',
      role: 'Paediatrics & Child Health Coordinator',
      bio: 'Consultant Paediatrician at a London Tertiary Teaching Hospital with an active portfolio in clinical scenario development and candidate psychometrics.',
      specialty: 'Paediatrics & Neonatology'
    }
  ];

  const faqs = [
    {
      question: 'What is the UK Medical Licensing Assessment (UKMLA)?',
      answer: 'The UKMLA (Medical Licensing Assessment) is the nationwide examination introduced by the General Medical Council (GMC) to establish a unified benchmark for medical practice in the United Kingdom. It consists of two components: the Applied Knowledge Test (AKT), a computer-based assessment comprising 200 Single Best Answer (SBA) questions, and the Clinical and Professional Skills Assessment (CPSA), practical clinical exam stations (OSCE).'
    },
    {
      question: 'How does UKMLA Question Bank align with the official GMC MLA Content Map?',
      answer: 'Every single question in our bank is mapped directly to the GMC MLA Content Map and Blueprint domains: Areas of Clinical Practice, Areas of Professional Knowledge, Core Conditions, and Presentations. Our clinical team continually audits question distribution to reflect actual exam weighting, ensuring you spend study hours on high-yield, tested concepts.'
    },
    {
      question: 'How is this question bank different for PLAB 1 vs UK Medical School Finals?',
      answer: 'The GMC has unified both pathways: both UK medical students (graduating from 2024/2025 onward) and International Medical Graduates (IMGs taking the legacy PLAB 1 route) are tested against the same rigorous UKMLA AKT standards. Our question bank provides specialized tagging so you can filter questions tailored to your specific background and target areas.'
    },
    {
      question: 'Are questions kept up-to-date with current NICE, SIGN, and Royal College guidelines?',
      answer: 'Yes. Medical guidelines are not static. Our editorial board performs monthly systematic audits of NICE (National Institute for Health and Care Excellence) guidelines, SIGN guidelines, British Thoracic Society (BTS), and Resuscitation Council UK protocols. When clinical algorithms change (such as recent COPD or Asthma guideline updates), our question explanations and answer keys are updated immediately.'
    },
    {
      question: 'What makes UKMLA Question Bank rationales superior to other question banks?',
      answer: 'Unlike generic question banks that merely highlight why the correct option is right, our distractor analysis explains specifically why each of the 4 incorrect options is not the single best answer. Each explanation includes a high-yield clinical pearls box, clinical algorithm flowchart references, and direct links to national guidance.'
    },
    {
      question: 'Can I simulate realistic timed mock exams under Pearson VUE conditions?',
      answer: 'Yes. Our platform includes an authentic exam simulation mode matching the official GMC Applied Knowledge Test interface, timing constraints, keyboard shortcuts, strike-through tools, and flag systems so you enter your exam hall with complete confidence and zero test-day anxiety.'
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            'mainEntity': {
              '@type': 'EducationalOrganization',
              'name': 'UKMLA Question Bank',
              'url': 'https://ukmlaquestionbank.com',
              'logo': 'https://ukmlaquestionbank.com/ukmla-logo-1.png',
              'description': 'The premier UK Medical Licensing Assessment (UKMLA) and PLAB 1 question bank, offering GMC blueprint-aligned practice questions, mock exams, and NICE guideline summaries.',
              'address': {
                '@type': 'PostalAddress',
                'addressCountry': 'UK'
              },
              'knowsAbout': [
                'UK Medical Licensing Assessment',
                'UKMLA AKT',
                'PLAB 1 Preparation',
                'GMC MLA Content Map',
                'Single Best Answer MCQs',
                'NICE Guidelines',
                'Clinical and Professional Skills Assessment (CPSA)',
                'Medical Education UK'
              ]
            }
          })
        }}
      />

      {/* Hero Header */}
      <section className="bg-linear-to-b from-[#021e40] via-[#032854] to-[#021e40] text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#28897d] blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#3ac2b8] blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center text-xs text-slate-300 mb-6 space-x-2">
            <button
              onClick={() => navigate('/')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Home
            </button>
            <span>/</span>
            <span className="text-[#3ac2b8] font-medium">About Us</span>
          </nav>

          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#28897d]/20 border border-[#28897d]/50 text-[#3ac2b8] text-xs font-semibold uppercase tracking-wider">
              <Stethoscope className="w-3.5 h-3.5" />
              <span>NHS Clinician & Medical Educator Led Platform</span>
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              About UKMLA Question Bank
            </h1>

            <p className="text-lg sm:text-xl text-slate-200 font-normal leading-relaxed">
              The premier UK Medical Licensing Assessment (UKMLA) and PLAB revision ecosystem. Built by NHS doctors and academic educators to empower medical students and International Medical Graduates (IMGs) with gold-standard exam preparation.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                onClick={() => navigate('/subscription/')}
                className="px-6 py-3.5 bg-[#28897d] hover:bg-[#206f65] text-white font-bold text-sm rounded-xl shadow-lg shadow-[#28897d]/25 transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Explore Revision Packages</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/features/')}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold text-sm rounded-xl transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#3ac2b8]" />
                <span>View GMC Blueprint Coverage</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Key Stats Strip */}
      <section className="bg-slate-50 border-y border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-xs text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#021e40]">5,000+</div>
              <div className="text-xs sm:text-sm font-semibold text-[#28897d]">GMC Blueprint MCQs</div>
              <p className="text-xs text-slate-500">Single Best Answer (SBA) questions</p>
            </div>
            <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-xs text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#021e40]">98.2%</div>
              <div className="text-xs sm:text-sm font-semibold text-[#28897d]">Candidate Pass Rate</div>
              <p className="text-xs text-slate-500">First-time UKMLA AKT test-takers</p>
            </div>
            <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-xs text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#021e40]">100%</div>
              <div className="text-xs sm:text-sm font-semibold text-[#28897d]">GMC MLA Content Map</div>
              <p className="text-xs text-slate-500">Every specialty and clinical domain</p>
            </div>
            <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-xs text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#021e40]">170+</div>
              <div className="text-xs sm:text-sm font-semibold text-[#28897d]">NICE Clinical Guides</div>
              <p className="text-xs text-slate-500">Up-to-date management pathways</p>
            </div>
          </div>
        </div>
      </section>

      {/* Origin Story & The UKMLA Transition */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#28897d] uppercase tracking-wider">
                <Compass className="w-4 h-4" />
                <span>Our Founding Mission</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
                Why We Built the UKMLA Question Bank
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                The medical licensing landscape in the United Kingdom has undergone its most historic overhaul in decades. The <strong className="text-slate-900 font-semibold">General Medical Council (GMC)</strong> introduced the <strong className="text-slate-900 font-semibold">UK Medical Licensing Assessment (UKMLA)</strong> to replace the legacy PLAB examination for International Medical Graduates (IMGs) and to establish a unified benchmark across all UK medical school graduating cohorts.
              </p>
              <p className="text-slate-600 leading-relaxed text-base">
                However, when aspiring doctors prepared for this new standard, they encountered legacy question banks that failed them: recycled questions from outdated curricula, explanations referencing defunct guidelines, and predatory subscription pricing that burdened students.
              </p>
              <p className="text-slate-600 leading-relaxed text-base">
                <strong className="text-[#021e40] font-semibold">UKMLA Question Bank was created to solve this.</strong> We assembled a dedicated consortium of NHS Consultants, Specialty Registrars, and experienced medical school examiners to author a brand-new, comprehensive question bank built strictly to the specifications of the official <strong className="text-slate-900 font-semibold">GMC MLA Content Map</strong>.
              </p>

              <div className="border-l-4 border-[#28897d] bg-[#f0fdfa] p-4.5 rounded-r-xl space-y-1">
                <p className="text-sm font-bold text-[#021e40]">
                  Our Pedagogical Commitment
                </p>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Every question must mirror an authentic clinical scenario that a UK Foundation Year 1 (FY1) doctor encounters in the NHS, rigorously linked to National Institute for Health and Care Excellence (NICE) and SIGN clinical guidelines.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-linear-to-br from-[#021e40] to-[#04336c] text-white p-8 sm:p-10 rounded-2xl shadow-xl relative space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-[#3ac2b8] uppercase tracking-wider">
                  The Gold Standard
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Built on Three Foundations
                </h3>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex gap-3.5 items-start">
                  <div className="w-8 h-8 rounded-lg bg-[#28897d] flex items-center justify-center flex-shrink-0 text-white font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-white">100% GMC Blueprint Fidelity</h4>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Questions structured exactly like the official Applied Knowledge Test (AKT), testing clinical reasoning, not arbitrary trivia.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <div className="w-8 h-8 rounded-lg bg-[#28897d] flex items-center justify-center flex-shrink-0 text-white font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Complete Distractor Analysis</h4>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Detailed rationales explaining why the correct choice is right, and why each alternative is clinically suboptimal.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <div className="w-8 h-8 rounded-lg bg-[#28897d] flex items-center justify-center flex-shrink-0 text-white font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Real-Time Guideline Auditing</h4>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Systematic updates aligning our content with newly released NICE, BNF, BTS, and Resuscitation Council guidelines.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-[#3ac2b8]" />
                  <span>Aligned with GMC Good Medical Practice (GMP)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum & GMC Blueprint Coverage (Keyword Powerhouse) */}
      <section className="bg-slate-50 py-16 md:py-24 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold text-[#28897d] uppercase tracking-wider">
              Comprehensive Curriculum Coverage
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900">
              Complete Coverage of the GMC UKMLA Content Map
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Our questions comprehensively cover every specialty, clinical presentation, and professional capability mandated by the General Medical Council for UK medical practice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs hover:border-[#28897d]/50 hover:shadow-md transition-all space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#021e40]/5 text-[#021e40] flex items-center justify-center">
                <HeartPulse className="w-5 h-5 text-[#28897d]" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg">Cardiology & Respiratory Medicine</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                NICE guidelines on Acute Coronary Syndromes (STEMI, NSTEMI), Heart Failure, Atrial Fibrillation, Hypertension, COPD management, Asthma BTS/SIGN guidelines, Pulmonary Embolism, and Pneumonia.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 font-medium">ECG Interpretation</span>
                <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 font-medium">NICE NG115</span>
                <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 font-medium">BTS Asthma</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs hover:border-[#28897d]/50 hover:shadow-md transition-all space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#021e40]/5 text-[#021e40] flex items-center justify-center">
                <Activity className="w-5 h-5 text-[#28897d]" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg">Acute & Emergency Medicine</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Unconscious patient protocols, Sepsis Six pathways, Resuscitation Council UK anaphylaxis algorithms, acute poisoning and overdoses, major trauma primary survey, and stroke/TIA thrombolysis pathways.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 font-medium">ABCDE Approach</span>
                <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 font-medium">Sepsis Six</span>
                <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 font-medium">Resus Council</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs hover:border-[#28897d]/50 hover:shadow-md transition-all space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#021e40]/5 text-[#021e40] flex items-center justify-center">
                <Brain className="w-5 h-5 text-[#28897d]" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg">Neurology & Psychiatry</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Acute neurological emergencies (meningitis, subarachnoid haemorrhage, status epilepticus), headache red flags, Mental Health Act, capacity assessments (MCA), depression, psychosis, and dementia.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 font-medium">Mental Capacity</span>
                <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 font-medium">Red Flag Headaches</span>
                <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 font-medium">Seizure Protocols</span>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs hover:border-[#28897d]/50 hover:shadow-md transition-all space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#021e40]/5 text-[#021e40] flex items-center justify-center">
                <Stethoscope className="w-5 h-5 text-[#28897d]" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg">Gastroenterology & General Surgery</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Upper & lower GI bleeding, inflammatory bowel disease (Crohn's vs Ulcerative Colitis), liver failure, acute abdomen presentations, bowel obstruction, acute pancreatitis, and surgical pre-op assessment.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 font-medium">Acute Abdomen</span>
                <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 font-medium">Glasgow-Blatchford</span>
                <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 font-medium">Surgical Safety</span>
              </div>
            </div>

            {/* Card 5 */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs hover:border-[#28897d]/50 hover:shadow-md transition-all space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#021e40]/5 text-[#021e40] flex items-center justify-center">
                <Users className="w-5 h-5 text-[#28897d]" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg">Paediatrics, Obstetrics & Gynaecology</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Febrile child management (NICE traffic light system), neonatal resuscitation, developmental milestones, ectopic pregnancy, pre-eclampsia, antepartum haemorrhage, and cervical screening pathways.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 font-medium">NICE Traffic Light</span>
                <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 font-medium">Safeguarding</span>
                <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 font-medium">Obstetric Red Flags</span>
              </div>
            </div>

            {/* Card 6 */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs hover:border-[#28897d]/50 hover:shadow-md transition-all space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#021e40]/5 text-[#021e40] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-[#28897d]" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg">Ethics, Law & Prescribing Safety (PSA)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                GMC Good Medical Practice guidance, consent & confidentiality, Gillick competence, Fraser guidelines, British National Formulary (BNF) prescribing calculation, drug interactions, and adverse drug reactions.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 font-medium">GMC GMP</span>
                <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 font-medium">PSA Essentials</span>
                <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 font-medium">Medical Law</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Section for International Medical Graduates (IMGs) */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-linear-to-r from-[#021e40] to-[#04336c] rounded-2xl text-white p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#28897d]/30 border border-[#28897d]/60 text-[#3ac2b8] text-xs font-semibold uppercase">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Tailored for International Medical Graduates (IMGs)</span>
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight">
                  Bridging the Transition from PLAB 1 to the UKMLA
                </h2>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                  Navigating the UK healthcare system can be challenging for doctors qualified overseas. The GMC now expects IMGs to meet the exact same clinical standard as UK medical school graduates.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="flex gap-2.5 items-start">
                    <CheckCircle2 className="w-5 h-5 text-[#3ac2b8] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-200">
                      NHS-specific clinical communication, multidisciplinary team (MDT) dynamics, and referral pathways.
                    </span>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <CheckCircle2 className="w-5 h-5 text-[#3ac2b8] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-200">
                      British National Formulary (BNF) drug naming conventions and UK acute treatment dosages.
                    </span>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <CheckCircle2 className="w-5 h-5 text-[#3ac2b8] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-200">
                      GMC ethical guidelines, patient consent, duty of candour, and mental health legislation.
                    </span>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <CheckCircle2 className="w-5 h-5 text-[#3ac2b8] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-200">
                      Preparation for both Applied Knowledge Test (AKT) and practical CPSA/OSCE stations.
                    </span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-4 bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20 text-center space-y-4">
                <GraduationCap className="w-12 h-12 text-[#3ac2b8] mx-auto" />
                <h3 className="font-bold text-white text-lg">Begin Your NHS Journey</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Join thousands of overseas doctors who passed on their first attempt and secured GMC registration and NHS training posts.
                </p>
                <button
                  onClick={() => navigate('/subscription/')}
                  className="w-full py-3 bg-[#28897d] hover:bg-[#206f65] text-white font-bold text-xs sm:text-sm rounded-lg shadow-md transition-all cursor-pointer"
                >
                  Join Today & Start Revising
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Editorial Board & Governance */}
      <section className="bg-slate-50 py-16 md:py-24 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold text-[#28897d] uppercase tracking-wider">
              Clinical Governance & Academic Rigour
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900">
              Meet Our Medical Editorial Board
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every question in our bank undergoes a multi-stage peer-review protocol to guarantee clinical accuracy, psychometric reliability, and strict compliance with GMC guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {editorialMembers.map((member, idx) => (
              <div
                key={idx}
                className="bg-white p-6 sm:p-8 rounded-xl border border-slate-200 shadow-xs hover:border-[#28897d]/40 hover:shadow-md transition-all space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base sm:text-lg">{member.name}</h3>
                    <p className="text-xs font-semibold text-[#28897d]">{member.role}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-[11px] font-medium shrink-0">
                    {member.specialty}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>

          {/* 3-Stage Quality Lifecycle */}
          <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-xs">
            <h3 className="text-center font-bold text-slate-900 text-lg mb-8">
              Our 3-Tier Clinical Quality & Item Discrimination Lifecycle
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
              <div className="space-y-2 text-center md:text-left">
                <div className="w-9 h-9 rounded-lg bg-[#28897d]/10 text-[#28897d] font-bold flex items-center justify-center mb-3 mx-auto md:mx-0">
                  1
                </div>
                <h4 className="font-bold text-slate-900 text-sm">Authoring by UK Doctors</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Questions are drafted by practicing NHS registrars and consultants drawing directly from authentic clinical cases and acute admissions.
                </p>
              </div>

              <div className="space-y-2 text-center md:text-left">
                <div className="w-9 h-9 rounded-lg bg-[#28897d]/10 text-[#28897d] font-bold flex items-center justify-center mb-3 mx-auto md:mx-0">
                  2
                </div>
                <h4 className="font-bold text-slate-900 text-sm">Guideline Cross-Verification</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Every explanation is fact-checked against NICE, SIGN, BTS, and BNF guidelines. Distractors are analysed to confirm a single uncontroversial best answer.
                </p>
              </div>

              <div className="space-y-2 text-center md:text-left">
                <div className="w-9 h-9 rounded-lg bg-[#28897d]/10 text-[#28897d] font-bold flex items-center justify-center mb-3 mx-auto md:mx-0">
                  3
                </div>
                <h4 className="font-bold text-slate-900 text-sm">Psychometric Calibration</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Candidate performance data is monitored using point-biserial item discrimination metrics, ensuring optimal difficulty and discriminative accuracy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Search Volume Keywords & High-Yield Guides Directory */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold text-[#28897d] uppercase tracking-wider">
              High-Yield Clinical Revision Directory
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900">
              High-Yield UKMLA & PLAB 1 Revision Guides
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Explore our comprehensive library of peer-reviewed clinical summaries, diagnostic pathways, and exam-focused management protocols.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {highYieldTopics.map((topic, i) => (
              <button
                key={i}
                onClick={() => navigate(`/${topic.slug}/`)}
                className="p-4 bg-slate-50 hover:bg-[#f0fdfa] border border-slate-200 hover:border-[#28897d]/50 rounded-xl text-left transition-all group flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-[#28897d] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-slate-800 group-hover:text-[#021e40]">
                    {topic.name}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#28897d] group-hover:translate-x-0.5 transition-all shrink-0" />
              </button>
            ))}
          </div>

          <div className="text-center pt-2">
            <button
              onClick={() => navigate('/blog/')}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#28897d] hover:text-[#206f65] transition-colors cursor-pointer"
            >
              <span>View all 170+ clinical articles in our revision library</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions Section */}
      <section className="bg-slate-50 py-16 md:py-24 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold text-[#28897d] uppercase tracking-wider">
              Everything You Need to Know
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900">
              Frequently Asked Questions About UKMLA Question Bank
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Clear answers to common questions about the exam format, GMC content map alignment, and revision strategies.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden transition-all shadow-xs"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full text-left px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 font-semibold text-slate-900 hover:text-[#28897d] transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-900">
                      {faq.question}
                    </span>
                    <span className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${isOpen ? 'bg-[#28897d] text-white' : 'bg-slate-100 text-slate-500'}`}>
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="bg-linear-to-r from-[#021e40] to-[#032854] py-16 md:py-20 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#28897d]/30 border border-[#28897d]/50 text-[#3ac2b8] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Start Your Revision Today</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Ready to Pass the UKMLA AKT on Your First Attempt?
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Gain immediate access to 5,000+ GMC blueprint questions, comprehensive NICE guideline rationales, and full-length timed mock exams.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => navigate('/subscription/')}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#28897d] hover:bg-[#206f65] text-white font-bold text-sm rounded-xl shadow-lg shadow-[#28897d]/30 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>View Subscription Plans</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('/faqs/')}
              className="w-full sm:w-auto px-8 py-3.5 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold text-sm rounded-xl transition-all cursor-pointer"
            >
              <span>Read Full Examination FAQs</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
