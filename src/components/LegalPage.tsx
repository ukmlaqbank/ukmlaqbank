import React, { useState, useEffect } from 'react';
import { ShieldCheck, FileText, ArrowLeft } from 'lucide-react';

interface LegalPageProps {
  slug: 'refund-policy' | 'term-conditions' | 'pricing';
  navigate: (path: string) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ slug, navigate }) => {
  const [htmlContent, setHtmlContent] = useState<string>('');
  const [title, setTitle] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    fetch(`/data/pages/${slug}.json`)
      .then((res) => res.json())
      .then((data) => {
        if (isMounted) {
          setHtmlContent(data.content || '');
          setTitle(data.title || (slug === 'refund-policy' ? 'Refund Policy' : 'Terms and Conditions'));
          setLoading(false);
          window.scrollTo(0, 0);
        }
      })
      .catch(() => {
        if (isMounted) {
          setTitle(slug === 'refund-policy' ? 'Refund Policy' : 'Terms and Conditions');
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [slug]);

  const handleContentClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;

    // Accordion Toggle
    const accordionTitle = target.closest('.elementor-tab-title') as HTMLElement | null;
    if (accordionTitle) {
      e.preventDefault();
      const accordionItem = accordionTitle.closest('.elementor-accordion-item');
      if (accordionItem) {
        const content = accordionItem.querySelector('.elementor-tab-content') as HTMLElement | null;
        const isCurrentlyOpen =
          accordionTitle.classList.contains('elementor-active') ||
          accordionTitle.getAttribute('aria-expanded') === 'true';

        if (isCurrentlyOpen) {
          accordionTitle.classList.remove('elementor-active');
          accordionTitle.setAttribute('aria-expanded', 'false');
          if (content) {
            content.classList.remove('elementor-active');
            content.style.display = 'none';
          }
        } else {
          accordionTitle.classList.add('elementor-active');
          accordionTitle.setAttribute('aria-expanded', 'true');
          if (content) {
            content.classList.add('elementor-active');
            content.style.display = 'block';
          }
        }
      }
      return;
    }

    const anchor = target.closest('a');
    if (anchor && anchor.href) {
      const url = new URL(anchor.href, window.location.origin);
      if (
        url.hostname === window.location.hostname ||
        url.hostname === 'ukmlaquestionbank.com'
      ) {
        e.preventDefault();
        navigate(url.pathname);
      }
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#28897d] hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <div className="bg-white rounded-2xl p-8 sm:p-12 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-6 mb-8">
            <div className="w-12 h-12 rounded-xl bg-[#28897d]/10 text-[#28897d] flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                {title || (slug === 'refund-policy' ? 'Refund Policy' : 'Terms and Conditions')}
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                {slug === 'refund-policy'
                  ? 'UKMLA Question Bank • Strict Online Subscription & No Refund Policy'
                  : slug === 'term-conditions'
                  ? 'UKMLA Question Bank • User Agreement & Revision Terms • Last updated 2025'
                  : 'UKMLA Question Bank • Last updated 2025'}
              </p>
            </div>
          </div>

          {loading ? (
            <div className="py-12 text-center text-slate-500">Loading policy...</div>
          ) : htmlContent ? (
            <div
              onClick={handleContentClick}
              className="article-content leading-relaxed space-y-4 text-slate-700"
              dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
          ) : slug === 'refund-policy' ? (
            <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
              <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl">
                <h3 className="text-sm font-bold text-amber-900 mb-1">
                  Important Notice: Strict Digital Subscription Policy
                </h3>
                <p className="text-xs text-amber-800 leading-relaxed font-medium">
                  <strong>There is strictly NO REFUND, NO CANCELLATION, and NO CHANGE OF SUBSCRIPTION by all means.</strong> UKMLA Question Bank provides immediate online digital access to proprietary question banks, mock exams, and revision materials. Once your payment is verified and login details are sent or account access is granted, the subscription cannot be cancelled, refunded, exchanged, or transferred under any circumstances.
                </p>
              </div>

              <h2 className="text-lg font-bold text-slate-900">1. Digital Educational Services</h2>
              <p>
                UKMLA Question Bank is an online digital revision platform offering examination preparation resources for medical students and International Medical Graduates (IMGs) sitting the UKMLA AKT and PLAB 1. All services are intangible, digital-only goods provided immediately upon account creation and issuance of credentials.
              </p>

              <h2 className="text-lg font-bold text-slate-900">2. Absolute No-Refund, No-Cancellation &amp; No-Change Policy</h2>
              <p>
                <strong>Once login details or account access credentials have been sent to the user, all sales are absolute and final.</strong> We do not offer full, partial, or pro-rata refunds under any circumstances. In accordance with consumer regulations governing digital services, by subscribing and receiving access, you consent to immediate digital performance and expressly waive any statutory right to a cancellation or cooling-off period.
              </p>

              <h2 className="text-lg font-bold text-slate-900">3. Non-Eligible Circumstances</h2>
              <p>
                Refunds or plan changes will not be issued for exam rescheduling or postponement by the GMC, MSC, or candidate; early exam completion; personal circumstance changes; change of mind; or lack of platform usage.
              </p>

              <h2 className="text-lg font-bold text-slate-900">4. Support Inquiries</h2>
              <p>
                If you experience any difficulties accessing your account with your login details, our dedicated support team is available to assist at <a href="mailto:info@ukmlaquestionbank.com" className="text-[#28897d] font-semibold underline">info@ukmlaquestionbank.com</a> or <a href="mailto:ukmlaquestionbank@gmail.com" className="text-[#28897d] font-semibold underline">ukmlaquestionbank@gmail.com</a>.
              </p>
            </div>
          ) : (
            <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">
                  Official User Agreement &amp; Revision Terms
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  By accessing or subscribing to UKMLA Question Bank (<a href="https://ukmlaquestionbank.com" className="text-[#28897d] underline font-semibold">ukmlaquestionbank.com</a>), you agree to be legally bound by these Terms and Conditions.
                </p>
              </div>

              <h2 className="text-lg font-bold text-slate-900">1. Educational &amp; Medical Disclaimer</h2>
              <p>
                All 5,000+ Single Best Answer (SBA) MCQs, explanations, clinical vignettes, and mock exams are designed exclusively for medical examination revision (UKMLA AKT, CPSA, PLAB 1). Content is strictly for educational simulation and does not constitute clinical medical advice or patient care directives. Independent clinical judgment must always be exercised in actual healthcare settings.
              </p>

              <h2 className="text-lg font-bold text-slate-900">2. Single-User Personal License &amp; Security</h2>
              <p>
                Each subscription is licensed solely to the registered individual candidate. Account sharing, simultaneous multi-device credential pooling, question photography, screen recording, or automated web scraping is strictly prohibited and results in immediate account revocation without refund.
              </p>

              <h2 className="text-lg font-bold text-slate-900">3. Subscription Terms &amp; Strict No-Refund Policy</h2>
              <p>
                Subscriptions are provisioned on a fixed-term basis (Quarterly, Half Yearly, Yearly). In accordance with our Refund Policy, all purchases are final: there are strictly no refunds, cancellations, or subscription plan changes once login credentials or access details have been dispatched.
              </p>

              <h2 className="text-lg font-bold text-slate-900">4. Intellectual Property &amp; Governing Law</h2>
              <p>
                All questions, explanations, graphics, and platform code are the exclusive intellectual property of UKMLA Question Bank. These Terms are governed by and construed in accordance with the laws of England and Wales. For any inquiries, contact <a href="mailto:info@ukmlaquestionbank.com" className="text-[#28897d] font-semibold underline">info@ukmlaquestionbank.com</a>.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
