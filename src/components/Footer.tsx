import React, { useState } from 'react';
import { Mail, ArrowRight, Heart, CheckCircle2, ShieldCheck, Award, Lock, ExternalLink } from 'lucide-react';
import { SocialIcon } from './SocialIcons';

interface FooterProps {
  navigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    navigate(path);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setNewsletterEmail('');
        setSubscribed(false);
      }, 5000);
    }
  };

  const socialLinks = [
    { name: 'whatsapp', url: 'https://wa.me/447520656830?text=Hello%20UKMLA%20Team%2C%20I%20have%20an%20inquiry' },
    { name: 'facebook', url: 'https://www.facebook.com/ukmlaquestionbank/' },
    { name: 'instagram', url: 'https://www.instagram.com/ukmlaquestionbank/' },
    { name: 'youtube', url: 'https://www.youtube.com/@ukmlaquestionbank' },
    { name: 'linkedin', url: 'https://www.linkedin.com/in/ukmlaquestionbank/' },
    { name: 'x', url: 'https://x.com/ukmlaQbank' },
    { name: 'tiktok', url: 'https://www.tiktok.com/@ukmlaquestionbank' },
  ];

  return (
    <footer className="bg-[#021e40] text-slate-300 pt-16 pb-10 border-t border-[#092d5c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-700/60">
          {/* Col 1: Brand & Mission */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-block"
            >
              <img
                src="/ukmla-logo-2.png"
                alt="UKMLA Question Bank"
                className="h-14 w-auto object-contain brightness-110"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://ukmlaquestionbank.com/wp-content/uploads/2024/01/ukmla-logo-2.png';
                }}
              />
            </a>
            <p className="text-sm leading-relaxed text-slate-300">
              The leading revision resource for the UK Medical Licensing Assessment (UKMLA) Applied Knowledge Test (AKT) and Clinical &amp; Professional Skills Assessment (CPSA). Mapped directly to GMC standards.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/10 text-[#3ac2b8] text-xs font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>GMC Blueprint Aligned</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/10 text-[#3ac2b8] text-xs font-medium">
                <Award className="w-3.5 h-3.5" />
                <span>NICE Guidelines</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="pt-2">
              <div className="text-xs uppercase font-semibold text-slate-400 tracking-wider mb-3">
                Join Our Medical Community
              </div>
              <div className="flex items-center gap-2.5">
                {socialLinks.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-[#28897d] text-slate-300 hover:text-white flex items-center justify-center transition-all"
                  >
                    <SocialIcon name={item.name} className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, '/')}
                  className="hover:text-[#3ac2b8] transition-colors inline-flex items-center gap-1 text-slate-300"
                >
                  <span>Home</span>
                </a>
              </li>
              <li>
                <a
                  href="/about-us/"
                  onClick={(e) => handleLinkClick(e, '/about-us/')}
                  className="hover:text-[#3ac2b8] transition-colors inline-flex items-center gap-1 text-slate-300"
                >
                  <span>About Us</span>
                </a>
              </li>
              <li>
                <a
                  href="/features/"
                  onClick={(e) => handleLinkClick(e, '/features/')}
                  className="hover:text-[#3ac2b8] transition-colors inline-flex items-center gap-1 text-slate-300"
                >
                  <span>Question Bank Features</span>
                </a>
              </li>
              <li>
                <a
                  href="/subscription/"
                  onClick={(e) => handleLinkClick(e, '/subscription/')}
                  className="hover:text-[#3ac2b8] transition-colors inline-flex items-center gap-1 text-slate-300"
                >
                  <span>Subscription Plans</span>
                </a>
              </li>
              <li>
                <a
                  href="/blog/"
                  onClick={(e) => handleLinkClick(e, '/blog/')}
                  className="hover:text-[#3ac2b8] transition-colors inline-flex items-center gap-1 text-slate-300"
                >
                  <span>Medical Blog &amp; Revision Guides</span>
                </a>
              </li>
              <li>
                <a
                  href="/faqs/"
                  onClick={(e) => handleLinkClick(e, '/faqs/')}
                  className="hover:text-[#3ac2b8] transition-colors inline-flex items-center gap-1 text-slate-300"
                >
                  <span>Frequently Asked Questions</span>
                </a>
              </li>
              <li>
                <a
                  href="/contact/"
                  onClick={(e) => handleLinkClick(e, '/contact/')}
                  className="hover:text-[#3ac2b8] transition-colors inline-flex items-center gap-1 text-slate-300"
                >
                  <span>Contact Academic Team</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/447520656830?text=Hello%20UKMLA%20Team%2C%20I%20have%20an%20inquiry"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 transition-colors inline-flex items-center gap-1 font-semibold"
                >
                  <SocialIcon name="whatsapp" className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>WhatsApp: +44 7520 656830</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Candidate Portal & Policies */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">
              Candidate Portal
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/login/"
                  onClick={(e) => handleLinkClick(e, '/login/')}
                  className="hover:text-[#3ac2b8] transition-colors text-slate-300"
                >
                  Member Sign In
                </a>
              </li>
              <li>
                <a
                  href="/register/"
                  onClick={(e) => handleLinkClick(e, '/register/')}
                  className="hover:text-[#3ac2b8] transition-colors text-slate-300"
                >
                  Create New Account
                </a>
              </li>
              <li>
                <a
                  href="/manage-subscriptions/"
                  onClick={(e) => handleLinkClick(e, '/manage-subscriptions/')}
                  className="hover:text-[#3ac2b8] transition-colors text-slate-300"
                >
                  Manage Subscriptions
                </a>
              </li>
              <li>
                <a
                  href="/password-reset/"
                  onClick={(e) => handleLinkClick(e, '/password-reset/')}
                  className="hover:text-[#3ac2b8] transition-colors text-slate-300"
                >
                  Reset Forgotten Password
                </a>
              </li>
              <li>
                <a
                  href="/refund-policy/"
                  onClick={(e) => handleLinkClick(e, '/refund-policy/')}
                  className="hover:text-[#3ac2b8] transition-colors text-slate-300"
                >
                  Refund &amp; Returns Policy
                </a>
              </li>
              <li>
                <a
                  href="/term-conditions/"
                  onClick={(e) => handleLinkClick(e, '/term-conditions/')}
                  className="hover:text-[#3ac2b8] transition-colors text-slate-300"
                >
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter & High-Yield Updates */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">
              High-Yield Updates
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Subscribe for weekly UKMLA single best answer (SBA) questions, NICE clinical guidelines summaries, and AKT exam updates.
            </p>

            {subscribed ? (
              <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/50 text-emerald-200 text-xs flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>Thank you! You are subscribed to our UKMLA revision dispatch.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-900/90 rounded-lg border border-slate-700 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#28897d]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-[#28897d] hover:bg-[#206f65] text-white text-xs font-bold rounded-lg transition-colors shadow-sm flex items-center justify-center gap-1.5"
                >
                  <span>Subscribe to Updates</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}

            <div className="pt-2 text-xs text-slate-400 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#3ac2b8]" />
              <span>Zero spam. Strict medical privacy respected.</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright and legal disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p className="text-center md:text-left">
            &copy; {new Date().getFullYear()} UKMLA Question Bank. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-slate-400">
            <a
              href="/term-conditions/"
              onClick={(e) => handleLinkClick(e, '/term-conditions/')}
              className="hover:text-slate-200 transition-colors"
            >
              Terms of Service
            </a>
            <span>•</span>
            <a
              href="/refund-policy/"
              onClick={(e) => handleLinkClick(e, '/refund-policy/')}
              className="hover:text-slate-200 transition-colors"
            >
              Refund Policy
            </a>
            <span>•</span>
            <a
              href="/contact/"
              onClick={(e) => handleLinkClick(e, '/contact/')}
              className="hover:text-slate-200 transition-colors"
            >
              Academic Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
