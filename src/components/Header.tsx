import React, { useState } from 'react';
import { Mail, Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { SocialIcon } from './SocialIcons';

interface HeaderProps {
  currentPath: string;
  navigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, navigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about-us/' },
    { label: 'Subscription', path: '/subscription/' },
    { label: 'Features', path: '/features/' },
    { label: 'Blog', path: '/blog/' },
    { label: 'FAQs', path: '/faqs/' },
    { label: 'Contact', path: '/contact/' },
  ];

  const socialLinks = [
    { name: 'whatsapp', url: 'https://wa.me/447520656830?text=Hello%20UKMLA%20Team%2C%20I%20have%20an%20inquiry' },
    { name: 'facebook', url: 'https://www.facebook.com/ukmlaquestionbank/' },
    { name: 'instagram', url: 'https://www.instagram.com/ukmlaquestionbank/' },
    { name: 'youtube', url: 'https://www.youtube.com/@ukmlaquestionbank' },
    { name: 'linkedin', url: 'https://www.linkedin.com/in/ukmlaquestionbank/' },
    { name: 'x', url: 'https://x.com/ukmlaQbank' },
    { name: 'tiktok', url: 'https://www.tiktok.com/@ukmlaquestionbank' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    navigate(path);
  };

  const isActive = (path: string) => {
    const normCurrent = currentPath.replace(/\/+$/, '') || '/';
    const normPath = path.replace(/\/+$/, '') || '/';
    return normCurrent === normPath;
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
      {/* Top Banner */}
      <div className="bg-[#021e40] text-slate-200 text-xs py-2.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-3">
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="mailto:info@ukmlaquestionbank.com"
              className="flex items-center gap-1.5 text-slate-200 hover:text-[#3ac2b8] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#3ac2b8]" />
              <span className="font-medium">info@ukmlaquestionbank.com</span>
            </a>
            <span className="text-slate-500">|</span>
            <a
              href="https://wa.me/447520656830?text=Hello%20UKMLA%20Team%2C%20I%20have%20an%20inquiry%20regarding%20the%20question%20bank"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-slate-200 hover:text-[#25D366] transition-colors"
            >
              <SocialIcon name="whatsapp" className="w-3.5 h-3.5 text-[#25D366]" />
              <span className="font-medium">+44 7520 656830</span>
            </a>
            <span className="hidden lg:inline text-slate-500">|</span>
            <div className="hidden lg:flex items-center gap-1.5 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-[#3ac2b8]" />
              <span>GMC Blueprint &amp; NICE Guideline Aligned</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-slate-400 text-[11px] hidden md:inline font-medium">Follow Us:</span>
            <div className="flex items-center gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="text-slate-300 hover:text-[#3ac2b8] transition-colors"
                >
                  <SocialIcon name={item.name} className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <div className="flex-shrink-0">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="flex items-center gap-3 group"
            >
              <img
                src="/ukmla-logo-1.png"
                alt="UKMLA Question Bank"
                className="h-12 md:h-14 w-auto object-contain transition-transform group-hover:scale-102"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://ukmlaquestionbank.com/wp-content/uploads/2024/02/ukmla-logo-1.png';
                }}
              />
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleLinkClick(e, link.path)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                    active
                      ? 'text-[#28897d] font-semibold bg-[#28897d]/10'
                      : 'text-slate-700 hover:text-[#28897d] hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* User Action CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/447520656830?text=Hello%20UKMLA%20Team%2C%20I%20have%20an%20inquiry%20regarding%20the%20question%20bank"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 rounded-lg transition-colors shadow-xs"
            >
              <SocialIcon name="whatsapp" className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp Us</span>
            </a>

            <a
              href="/subscription/"
              onClick={(e) => handleLinkClick(e, '/subscription/')}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#28897d] hover:bg-[#206f65] shadow-xs hover:shadow-md transition-all duration-150"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile hamburger menu toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href="/subscription/"
              onClick={(e) => handleLinkClick(e, '/subscription/')}
              className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-[#28897d] text-white shadow-xs"
            >
              Subscribe
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-700 hover:text-[#28897d] hover:bg-slate-100 focus:outline-none"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleLinkClick(e, link.path)}
                  className={`block px-3.5 py-2.5 rounded-lg text-base font-medium ${
                    active
                      ? 'text-[#28897d] bg-[#28897d]/10 font-semibold'
                      : 'text-slate-700 hover:text-[#28897d] hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
            <a
              href="https://wa.me/447520656830?text=Hello%20UKMLA%20Team%2C%20I%20have%20an%20inquiry"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-emerald-900 bg-emerald-50 hover:bg-emerald-100 rounded-lg border border-emerald-200 shadow-xs"
            >
              <SocialIcon name="whatsapp" className="w-4 h-4 text-[#25D366]" />
              <span>Chat on WhatsApp (+44 7520 656830)</span>
            </a>
            <a
              href="/subscription/"
              onClick={(e) => handleLinkClick(e, '/subscription/')}
              className="w-full text-center py-2.5 px-4 text-sm font-semibold text-white bg-[#28897d] hover:bg-[#206f65] rounded-lg shadow-sm"
            >
              Start Revision Now
            </a>
          </div>

          <div className="pt-4 flex justify-center items-center gap-5 text-slate-400">
            {socialLinks.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.name}
                className="text-slate-500 hover:text-[#28897d] transition-colors"
              >
                <SocialIcon name={item.name} className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
