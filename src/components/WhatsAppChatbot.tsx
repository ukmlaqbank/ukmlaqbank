import React, { useState, useRef, useEffect } from 'react';
import { 
  X, Send, ArrowRight, ExternalLink, RotateCcw, Check, Sparkles, 
  HelpCircle, BookOpen, CreditCard, ShieldCheck, Users, Zap, 
  MessageCircle, Info
} from 'lucide-react';
import { SocialIcon } from './SocialIcons';

interface WhatsAppChatbotProps {
  navigate: (path: string) => void;
}

interface ChatOption {
  id: string;
  label: string;
  icon: React.ReactNode;
  userPrompt: string;
  botReply: {
    text: string;
    details?: string[];
    actionType?: 'whatsapp' | 'page' | 'both';
    whatsappText: string;
    pagePath?: string;
    pageLabel?: string;
  };
}

const WHATSAPP_NUMBER = '447520656830';
const FORMATTED_PHONE = '+44 7520 656830';

const CHAT_OPTIONS: ChatOption[] = [
  {
    id: 'whatsapp_direct',
    label: 'Chat Directly on WhatsApp',
    icon: <SocialIcon name="whatsapp" className="w-4 h-4 text-emerald-500" />,
    userPrompt: 'I would like to speak directly with an advisor on WhatsApp.',
    botReply: {
      text: `You can chat with our senior medical advisors directly on WhatsApp at ${FORMATTED_PHONE}. We provide instant assistance with subscriptions, syllabus coverage, and revision planning!`,
      details: [
        'Instant response from medical academic advisors',
        'Help with UKMLA AKT & PLAB 1 study plans',
        'Direct resolution for payment or access questions'
      ],
      actionType: 'whatsapp',
      whatsappText: 'Hello UKMLA Question Bank team! I would like to speak directly with an academic advisor regarding the question bank.'
    }
  },
  {
    id: 'pricing',
    label: 'Subscription Plans & Pricing',
    icon: <CreditCard className="w-4 h-4 text-blue-500" />,
    userPrompt: 'What are your subscription plans and pricing options?',
    botReply: {
      text: 'We offer three flexible plans with complete access to all 5,000+ GMC-aligned questions, realistic timed mock exams, and in-depth clinical rationales:',
      details: [
        'Quarterly (3 Months): £49.99 — Ideal for final 90-day AKT sprint',
        'Half Yearly (6 Months): £79.99 (Best Value) — Comprehensive revision with full analytics',
        'Yearly (12 Months): £99.99 — Unlimited practice for foundation year prep'
      ],
      actionType: 'both',
      whatsappText: 'Hi UKMLA Team! I have an inquiry about your subscription plans and pricing.',
      pagePath: '/subscription/',
      pageLabel: 'View Subscription Plans'
    }
  },
  {
    id: 'features',
    label: 'Question Bank & Mock Exams',
    icon: <BookOpen className="w-4 h-4 text-teal-600" />,
    userPrompt: 'Tell me about the question bank features and mock exams.',
    botReply: {
      text: 'UKMLA Question Bank is specifically built for the UK Medical Licensing Assessment Applied Knowledge Test (AKT):',
      details: [
        '5,000+ high-yield Single Best Answer (SBA) questions mapped to the GMC MLA Content Map',
        'Detailed clinical rationales with references to NICE Guidelines, BNF, and CKS',
        'Realistic exam mode replicating official test conditions and timer',
        'Personalised performance analytics tracking weak clinical areas and peer ranking'
      ],
      actionType: 'both',
      whatsappText: 'Hi UKMLA Team! I would like to learn more about the 5,000+ SBA question bank and mock exams.',
      pagePath: '/features/',
      pageLabel: 'Explore All Features'
    }
  },
  {
    id: 'akt_vs_plab',
    label: 'UKMLA AKT vs PLAB 1 Guidance',
    icon: <HelpCircle className="w-4 h-4 text-amber-500" />,
    userPrompt: 'What is the difference between UKMLA AKT and PLAB 1?',
    botReply: {
      text: 'The UKMLA AKT is the GMC assessment framework replacing PLAB 1 for all International Medical Graduates (IMGs) and graduating UK medical students.',
      details: [
        'Both exams follow the exact same GMC MLA Content Map blueprint',
        'Our questions test clinical presentations, investigations, emergency management, and ethical scenarios',
        'Practicing with our AKT questions ensures full coverage whether you are a UK candidate or IMG'
      ],
      actionType: 'whatsapp',
      whatsappText: 'Hi UKMLA Team! Can you guide me on preparing for UKMLA AKT / PLAB 1?'
    }
  },
  {
    id: 'instant_access',
    label: 'Instant Access & Login Assistance',
    icon: <Zap className="w-4 h-4 text-indigo-500" />,
    userPrompt: 'How quickly do I get access after subscribing?',
    botReply: {
      text: 'Access is instantaneous! Immediately after completing checkout through our secure payment gateway, your account is activated and confirmation is emailed to you.',
      details: [
        'Immediate online access to all questions & mock tests',
        'Works smoothly on desktop, tablet, and mobile devices',
        'Need help with your account? Message us on WhatsApp for rapid support'
      ],
      actionType: 'both',
      whatsappText: 'Hi UKMLA Support! I need assistance with my account access.',
      pagePath: '/subscription/',
      pageLabel: 'Get Instant Access'
    }
  },
  {
    id: 'group_discounts',
    label: 'Group & University Discounts',
    icon: <Users className="w-4 h-4 text-rose-500" />,
    userPrompt: 'Do you offer group discounts for student societies or hospital trusts?',
    botReply: {
      text: 'Yes! We offer exclusive group discounts for medical student societies, university cohorts, and NHS trusts with 5 or more candidates.',
      details: [
        'Special bulk pricing tiers up to 30% off standard rates',
        'Centralised administrative onboarding available for societies',
        'Contact our team on WhatsApp for a custom group proposal'
      ],
      actionType: 'whatsapp',
      whatsappText: 'Hello UKMLA Team! I am inquiring about group/university cohort discounts for our students.'
    }
  }
];

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  details?: string[];
  timestamp: string;
  whatsappLink?: string;
  pagePath?: string;
  pageLabel?: string;
  showAllOptionsPrompt?: boolean;
  wasForwardedToWhatsApp?: boolean;
}

export const WhatsAppChatbot: React.FC<WhatsAppChatbotProps> = ({ navigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [autoForwardWhatsApp, setAutoForwardWhatsApp] = useState(true);
  const [recentForwardStatus, setRecentForwardStatus] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const getWhatsAppUrl = (customText?: string) => {
    const text = customText || 'Hello UKMLA Team! I have an inquiry about the question bank.';
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  const getFormattedTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Directly forwards the message to WhatsApp in a new tab
  const forwardDirectlyToWhatsApp = (text: string) => {
    const url = getWhatsAppUrl(text);
    try {
      const win = window.open(url, '_blank', 'noopener,noreferrer');
      if (win) {
        setRecentForwardStatus('Sent directly to WhatsApp!');
        setTimeout(() => setRecentForwardStatus(null), 4000);
        return true;
      }
    } catch {
      // Ignored if window.open fails
    }
    return false;
  };

  // Initialize initial greeting when opened for first time
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: 'welcome_1',
          sender: 'bot',
          text: 'Hello! 👋 Welcome to UKMLA Question Bank.',
          timestamp: getFormattedTime()
        },
        {
          id: 'welcome_2',
          sender: 'bot',
          text: 'You can chat with me here anytime! Any question you type is also automatically sent directly to our medical support team on WhatsApp (' + FORMATTED_PHONE + ') so you never miss an answer.',
          timestamp: getFormattedTime(),
          showAllOptionsPrompt: true
        }
      ]);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      setHasUnread(false);
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [isOpen, messages, isTyping]);

  const handleOptionClick = (option: ChatOption) => {
    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text: option.userPrompt,
      timestamp: getFormattedTime(),
      wasForwardedToWhatsApp: autoForwardWhatsApp
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // If autoForwardWhatsApp is enabled, send direct to WhatsApp
    if (autoForwardWhatsApp) {
      forwardDirectlyToWhatsApp(option.botReply.whatsappText);
    }

    setTimeout(() => {
      setIsTyping(false);
      const botMsg: ChatMessage = {
        id: `bot_${Date.now()}`,
        sender: 'bot',
        text: option.botReply.text,
        details: option.botReply.details,
        timestamp: getFormattedTime(),
        whatsappLink: getWhatsAppUrl(option.botReply.whatsappText),
        pagePath: option.botReply.pagePath,
        pageLabel: option.botReply.pageLabel,
        showAllOptionsPrompt: true
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 400);
  };

  // Rich AI-like conversational response generator
  const generateConversationalResponse = (query: string): {
    text: string;
    details?: string[];
    pagePath?: string;
    pageLabel?: string;
    whatsappText: string;
  } => {
    const q = query.toLowerCase().trim();

    // 1. Greetings
    if (q === 'hi' || q === 'hello' || q === 'hey' || q.startsWith('good morning') || q.startsWith('good afternoon') || q.startsWith('good evening')) {
      return {
        text: `Hello! 👋 How is your UKMLA / PLAB 1 preparation going? Feel free to ask me anything about our 5,000+ question bank, pricing plans, GMC blueprint alignment, or mock tests. We've also forwarded your message to our WhatsApp support at ${FORMATTED_PHONE}!`,
        whatsappText: `Hi UKMLA Team! I'm preparing for the exam and would like to ask a question.`
      };
    }

    // 2. Thank you
    if (q.includes('thank') || q.includes('cheers') || q.includes('great')) {
      return {
        text: 'You are very welcome! Best of luck with your revision. Our clinical tutors are always here on WhatsApp (+44 7520 656830) whenever you have questions on tough clinical scenarios.',
        whatsappText: 'Thank you UKMLA Team for the support!'
      };
    }

    // 3. Pricing / Subscriptions / Cost
    if (q.includes('price') || q.includes('cost') || q.includes('how much') || q.includes('subscription') || q.includes('plan') || q.includes('fee') || q.includes('pay')) {
      return {
        text: 'Here is our transparent pricing structure with full access to all 5,000+ questions and mock tests:',
        details: [
          'Quarterly Plan (3 Months): £49.99 — Best for high-yield 90-day exam prep',
          'Half Yearly Plan (6 Months): £79.99 — Most popular choice for thorough revision',
          'Yearly Plan (12 Months): £99.99 — Unlimited access with all updates included',
          'All plans include timed mock exams, performance analytics, and NICE guideline rationales'
        ],
        pagePath: '/subscription/',
        pageLabel: 'View Subscription Options',
        whatsappText: `Hi UKMLA Team! I would like to inquire about your subscription pricing: "${query}"`
      };
    }

    // 4. Questions / Bank / Content Map / Mock tests
    if (q.includes('how many question') || q.includes('number of question') || q.includes('mock') || q.includes('sba') || q.includes('feature') || q.includes('blueprint') || q.includes('gmc')) {
      return {
        text: 'Our question bank is purpose-built to match the official UKMLA Applied Knowledge Test (AKT):',
        details: [
          '5,000+ high-yield Single Best Answer (SBA) clinical vignettes',
          '100% mapped to the official GMC MLA Content Map areas of clinical practice',
          'Detailed clinical explanations with NICE guidelines and BNF references',
          'Full-length 200-question timed mock exams simulating real exam day conditions'
        ],
        pagePath: '/features/',
        pageLabel: 'Explore Question Features',
        whatsappText: `Hi UKMLA Team! Tell me more about your mock exams and questions: "${query}"`
      };
    }

    // 5. Exam structure & format
    if (q.includes('format') || q.includes('structure') || q.includes('passing mark') || q.includes('pass mark') || q.includes('two paper') || q.includes('time') || q.includes('duration')) {
      return {
        text: 'The UKMLA AKT exam structure consists of:',
        details: [
          '200 Single Best Answer (SBA) questions in total',
          'Split into two papers of 100 questions each, lasting 2 hours per paper',
          'A 45-minute scheduled break between Paper 1 and Paper 2',
          'Questions test clinical knowledge, diagnosis, investigations, management, and medical ethics'
        ],
        pagePath: '/features/',
        pageLabel: 'Read Exam Blueprint Guide',
        whatsappText: `Hi UKMLA Team! I have a question about the UKMLA AKT exam format: "${query}"`
      };
    }

    // 6. AKT vs PLAB 1
    if (q.includes('plab') || q.includes('akt') || q.includes('difference') || q.includes('img') || q.includes('international')) {
      return {
        text: 'The UKMLA AKT is the unified assessment that replaces PLAB 1 for all international medical graduates (IMGs) and is taken by graduating UK medical students.',
        details: [
          'Both follow the identical GMC MLA Content Map syllabus',
          'High focus on UK clinical protocols, NICE guidelines, and NHS pathway decisions',
          'Our platform prepares both UK students and IMGs with the exact same rigor'
        ],
        whatsappText: `Hi UKMLA Team! Can you guide me on PLAB 1 vs UKMLA AKT? "${query}"`
      };
    }

    // 7. Login / Account / Password / Access
    if (q.includes('login') || q.includes('account') || q.includes('password') || q.includes('access') || q.includes('email') || q.includes('register') || q.includes('sign in')) {
      return {
        text: 'Access to the question bank is generated immediately upon subscribing! Here are quick solutions for account queries:',
        details: [
          'Check your inbox/spam folder for your activation email with login credentials',
          'Instant account recovery is available on our password reset page',
          'If you need immediate live assistance, our technical support is online on WhatsApp'
        ],
        pagePath: '/password-reset/',
        pageLabel: 'Reset Password',
        whatsappText: `Hi UKMLA Technical Support! I need help with my account/login: "${query}"`
      };
    }

    // 8. Discounts / Coupons / University / Society
    if (q.includes('discount') || q.includes('coupon') || q.includes('promo') || q.includes('code') || q.includes('group') || q.includes('university') || q.includes('society')) {
      return {
        text: 'We support medical students and doctors with cohort discounts:',
        details: [
          'Up to 30% group discounts for university medical societies and cohorts (5+ students)',
          'NHS Trust training discounts available for foundation doctors and clinical fellows',
          'Message us on WhatsApp to receive an instant group discount code'
        ],
        whatsappText: `Hi UKMLA Team! I would like to request a student society/group discount code: "${query}"`
      };
    }

    // 9. Free trial / Demo
    if (q.includes('free') || q.includes('trial') || q.includes('sample') || q.includes('demo')) {
      return {
        text: 'We provide sample questions and clinical breakdowns in our Medical Blog. You can also message our medical advisor on WhatsApp for sample question packs and study checklists!',
        pagePath: '/blog/',
        pageLabel: 'Read Sample Questions & Guides',
        whatsappText: `Hi UKMLA Team! Can I see sample questions or a demo of the question bank? "${query}"`
      };
    }

    // Default conversational response
    return {
      text: `Thank you for asking: "${query}". I've recorded your question and forwarded it directly to our senior medical education advisor on WhatsApp (${FORMATTED_PHONE}).\n\nYou can continue chatting with me here, or check out our popular topics below:`,
      details: [
        'Our clinical team answers questions regarding syllabus, high-yield topics, and questions',
        'Direct WhatsApp contact: +44 7520 656830'
      ],
      whatsappText: `Hi UKMLA Team! I have an inquiry: "${query}"`
    };
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userText = inputText.trim();
    setInputText('');

    // 1. Immediately forward to WhatsApp if autoForwardWhatsApp is enabled!
    // Even if user forgot to click "Continue on WhatsApp", it opens automatically!
    if (autoForwardWhatsApp) {
      forwardDirectlyToWhatsApp(`Hello UKMLA Support! My question is: "${userText}"`);
    }

    // 2. Add message to the in-app chat
    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: getFormattedTime(),
      wasForwardedToWhatsApp: autoForwardWhatsApp
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // 3. Generate rich in-app conversational response
    setTimeout(() => {
      setIsTyping(false);
      const generated = generateConversationalResponse(userText);

      const botMsg: ChatMessage = {
        id: `bot_${Date.now()}`,
        sender: 'bot',
        text: generated.text,
        details: generated.details,
        timestamp: getFormattedTime(),
        whatsappLink: getWhatsAppUrl(generated.whatsappText),
        pagePath: generated.pagePath,
        pageLabel: generated.pageLabel,
        showAllOptionsPrompt: true
      };

      setMessages((prev) => [...prev, botMsg]);
    }, 450);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: `welcome_reset_${Date.now()}`,
        sender: 'bot',
        text: 'Chat history refreshed! 👋 How can we help your UKMLA preparation today? Feel free to type any query or pick an option below:',
        timestamp: getFormattedTime(),
        showAllOptionsPrompt: true
      }
    ]);
  };

  const QUICK_PROMPTS = [
    'Subscription pricing?',
    'How many questions?',
    'UKMLA AKT vs PLAB 1',
    'Do you have mock exams?',
    'Group discounts?'
  ];

  return (
    <div id="ukmla-whatsapp-chatbot-container" className="relative z-50">
      {/* Floating Action Button */}
      {!isOpen && (
        <div className="fixed bottom-5 right-5 flex items-center gap-3">
          {/* Tooltip Badge */}
          <div
            onClick={() => setIsOpen(true)}
            className="hidden sm:flex items-center gap-2 bg-white text-slate-800 text-xs font-semibold py-2 px-3.5 rounded-full shadow-lg border border-slate-200 cursor-pointer hover:shadow-xl hover:border-emerald-300 transition-all transform hover:-translate-y-0.5"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Ask a Question / Chat on WhatsApp</span>
          </div>

          <button
            onClick={() => setIsOpen(true)}
            id="whatsapp-chat-open-btn"
            aria-label="Open WhatsApp Chat Assistant"
            className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-emerald-300"
          >
            <SocialIcon name="whatsapp" className="w-7 h-7 text-white" />
            {hasUnread && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full flex items-center justify-center text-[10px] font-bold text-white">
                1
              </span>
            )}
          </button>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          id="whatsapp-chat-window"
          className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 w-[calc(100vw-1.5rem)] sm:w-[430px] max-h-[660px] h-[86vh] bg-white rounded-2xl shadow-2xl border border-slate-200/90 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200"
        >
          {/* Header */}
          <div className="bg-[#021e40] text-white p-3.5 sm:p-4 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-inner">
                  <SocialIcon name="whatsapp" className="w-5 h-5 text-white" />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-[#021e40] rounded-full"></span>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-bold leading-tight">UKMLA Academic Support</h3>
                  <span className="px-1.5 py-0.5 bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] text-[10px] font-semibold rounded">
                    Direct WhatsApp
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 flex items-center gap-1 mt-0.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>Online • {FORMATTED_PHONE}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleResetChat}
                title="Restart Chat"
                className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title="Close Chat"
                className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Direct WhatsApp Notice & Auto-forward Toggle Bar */}
          <div className="bg-emerald-50 border-b border-emerald-200/80 px-3.5 py-2 flex items-center justify-between text-xs text-emerald-950">
            <div className="flex items-center gap-1.5">
              <SocialIcon name="whatsapp" className="w-3.5 h-3.5 text-[#25D366]" />
              <span className="font-medium text-[11px]">
                Direct to WhatsApp ({FORMATTED_PHONE})
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <label className="text-[10px] text-emerald-800 font-semibold cursor-pointer flex items-center gap-1">
                <input
                  type="checkbox"
                  checked={autoForwardWhatsApp}
                  onChange={(e) => setAutoForwardWhatsApp(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500 w-3 h-3 cursor-pointer"
                />
                <span>Auto-open WhatsApp</span>
              </label>
            </div>
          </div>

          {/* Temporary Status Toast when sent */}
          {recentForwardStatus && (
            <div className="bg-emerald-600 text-white text-[11px] font-semibold py-1 px-3 text-center flex items-center justify-center gap-1.5 animate-in fade-in duration-150">
              <Check className="w-3 h-3" />
              <span>{recentForwardStatus}</span>
            </div>
          )}

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/70 text-xs sm:text-sm">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} space-y-1.5`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl p-3.5 shadow-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#28897d] text-white rounded-tr-xs'
                      : 'bg-white text-slate-800 border border-slate-200/80 rounded-tl-xs'
                  }`}
                >
                  <p className="whitespace-pre-line text-xs sm:text-sm">{msg.text}</p>

                  {/* If user message was auto forwarded */}
                  {msg.sender === 'user' && msg.wasForwardedToWhatsApp && (
                    <div className="mt-1.5 flex items-center gap-1 text-[10px] text-emerald-200">
                      <SocialIcon name="whatsapp" className="w-3 h-3 text-emerald-300" />
                      <span>Sent direct to WhatsApp (+44 7520 656830)</span>
                    </div>
                  )}

                  {/* Bullet details */}
                  {msg.details && (
                    <ul className="mt-2.5 space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-700">
                      {msg.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Action buttons inside response */}
                  {(msg.whatsappLink || msg.pagePath) && (
                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-col gap-2">
                      {msg.whatsappLink && (
                        <a
                          href={msg.whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold shadow-xs hover:shadow transition-all"
                        >
                          <SocialIcon name="whatsapp" className="w-4 h-4 text-white" />
                          <span>Open on WhatsApp ({FORMATTED_PHONE})</span>
                        </a>
                      )}

                      {msg.pagePath && (
                        <button
                          onClick={() => {
                            setIsOpen(false);
                            navigate(msg.pagePath!);
                          }}
                          className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
                        >
                          <span>{msg.pageLabel || 'Learn More'}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
                <span className="text-[10px] text-slate-400 px-1">{msg.timestamp}</span>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-1.5 bg-white border border-slate-200/80 rounded-2xl rounded-tl-xs px-3.5 py-2.5 w-20 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:0.4s]"></span>
              </div>
            )}

            {/* Quick Option Buttons Display */}
            <div className="pt-2 space-y-2">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider px-1">
                Frequently Requested Topics:
              </div>
              <div className="grid grid-cols-1 gap-2">
                {CHAT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => handleOptionClick(opt)}
                    className="w-full text-left p-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 hover:border-emerald-300 text-slate-800 text-xs font-semibold flex items-center justify-between gap-2 shadow-xs hover:shadow-sm transition-all group"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-slate-50 group-hover:bg-emerald-50 flex items-center justify-center flex-shrink-0 transition-colors">
                        {opt.icon}
                      </div>
                      <span className="group-hover:text-emerald-800 transition-colors">{opt.label}</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all" />
                  </button>
                ))}
              </div>
            </div>

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Suggestions Bar */}
          <div className="px-3 pt-2 bg-white border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 text-[11px]">
            <span className="text-slate-400 flex-shrink-0 font-medium">Quick:</span>
            {QUICK_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setInputText(prompt);
                }}
                className="flex-shrink-0 px-2.5 py-1 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-600 text-[11px] font-medium transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-white border-t border-slate-200/90 space-y-1.5">
            <form onSubmit={handleSendMessage} className="flex items-center gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type your question (goes direct to WhatsApp)..."
                className="flex-1 bg-slate-100 hover:bg-slate-50 focus:bg-white text-xs text-slate-800 placeholder-slate-400 px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#25D366] transition-all"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="w-10 h-10 rounded-xl bg-[#25D366] hover:bg-[#20ba59] disabled:opacity-40 disabled:hover:bg-[#25D366] text-white flex items-center justify-center flex-shrink-0 shadow-xs transition-colors"
                title="Send Message (Direct to WhatsApp)"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="flex items-center justify-between text-[10px] text-slate-400 px-1">
              <span>Messages auto-open on WhatsApp: {FORMATTED_PHONE}</span>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-600 hover:text-emerald-700 font-semibold inline-flex items-center gap-1 hover:underline"
              >
                <span>WhatsApp Web/App</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
