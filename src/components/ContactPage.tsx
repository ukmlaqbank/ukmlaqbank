import React, { useState } from 'react';
import { Mail, Clock, Send, CheckCircle2, MessageSquare, HelpCircle, ShieldCheck, ArrowRight, ExternalLink } from 'lucide-react';
import { SocialIcon } from './SocialIcons';

interface ContactPageProps {
  navigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ navigate }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.email && formData.message) {
      setSubmitted(true);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Header */}
      <section className="bg-[#021e40] text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#28897d]/20 border border-[#28897d]/40 text-[#3ac2b8] text-xs font-semibold uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Support &amp; Academic Inquiries</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Contact Our Academic Support Team
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto leading-relaxed">
            Have a question regarding subscriptions, medical question clarifications, or medical school partnerships? We’re here to help.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#021e40] text-white rounded-2xl p-8 sm:p-10 shadow-lg space-y-6">
              <h2 className="text-2xl font-bold text-white">Get in Touch</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Whether you need assistance with your subscription, have feedback on an exam scenario, or want to discuss group licensing for your trust or university society, our clinical support desk responds promptly.
              </p>

              <div className="space-y-5 pt-4 border-t border-slate-700/60">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#25D366] flex items-center justify-center flex-shrink-0 shadow-xs">
                    <SocialIcon name="whatsapp" className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase tracking-wider text-emerald-400 font-bold">WhatsApp Support (Instant)</h3>
                    <a
                      href="https://wa.me/447520656830?text=Hello%20UKMLA%20Team%2C%20I%20have%20an%20inquiry%20regarding%20the%20question%20bank"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-white hover:text-emerald-300 hover:underline inline-flex items-center gap-1.5 mt-0.5"
                    >
                      <span>+44 7520 656830</span>
                      <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                    </a>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Fastest response for subscription inquiries, study guidance, and technical help.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#28897d] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase tracking-wider text-slate-400 font-bold">Email Us</h3>
                    <a
                      href="mailto:info@ukmlaquestionbank.com"
                      className="text-sm font-semibold text-[#3ac2b8] hover:underline"
                    >
                      info@ukmlaquestionbank.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#28897d] flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase tracking-wider text-slate-400 font-bold">Support Hours</h3>
                    <p className="text-xs text-slate-200 mt-0.5">
                      Monday – Friday: 9:00 AM – 6:00 PM GMT<br />
                      Weekend: Priority triage for urgent exam queries
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://wa.me/447520656830?text=Hello%20UKMLA%20Team%2C%20I%20have%20an%20inquiry%20regarding%20the%20question%20bank"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-bold shadow-md hover:shadow-lg transition-all"
                >
                  <SocialIcon name="whatsapp" className="w-5 h-5 text-white" />
                  <span>Chat on WhatsApp (+44 7520 656830)</span>
                </a>
              </div>

              <div className="pt-6 border-t border-slate-700/60 flex items-center gap-3 text-xs text-slate-300">
                <ShieldCheck className="w-4 h-4 text-[#3ac2b8]" />
                <span>UK Registered Medical Education Service</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#28897d]" />
                <span>Looking for immediate answers?</span>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Check our Frequently Asked Questions covering exam structure, blueprint mapping, billing, and cancellations.
              </p>
              <button
                onClick={() => navigate('/faqs/')}
                className="text-xs font-bold text-[#28897d] hover:underline inline-flex items-center gap-1"
              >
                <span>Browse FAQ Knowledge Base</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-8 sm:p-10 border border-slate-200 shadow-sm">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Message Received!</h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you for contacting UKMLA Question Bank. A member of our clinical or support team will review your inquiry and get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ firstName: '', lastName: '', email: '', subject: '', message: '' });
                    }}
                    className="mt-4 px-5 py-2.5 bg-[#28897d] text-white text-xs font-bold rounded-lg hover:bg-[#206f65] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-slate-100 pb-4 mb-2">
                    <h2 className="text-xl font-bold text-slate-900">Send an Inquiry</h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Fill out the form below and our team will get in touch.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        placeholder="Sarah"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#28897d]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        placeholder="Khan"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#28897d]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="sarah.khan@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#28897d]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Subscription query / Question feedback"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#28897d]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="How can our academic team help you today?"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#28897d]"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-6 bg-[#28897d] hover:bg-[#206f65] text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
