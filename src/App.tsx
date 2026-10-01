/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { AboutUsPage } from './components/AboutUsPage';
import { SubscriptionPage } from './components/SubscriptionPage';
import { FeaturesPage } from './components/FeaturesPage';
import { BlogArchive } from './components/BlogArchive';
import { SinglePost } from './components/SinglePost';
import { FaqsPage } from './components/FaqsPage';
import { ContactPage } from './components/ContactPage';
import { AuthPages } from './components/AuthPages';
import { LegalPage } from './components/LegalPage';
import { WhatsAppChatbot } from './components/WhatsAppChatbot';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    if (path.startsWith('http://') || path.startsWith('https://')) {
      window.location.href = path;
      return;
    }

    // Ensure leading slash
    const normalized = path.startsWith('/') ? path : `/${path}`;
    window.history.pushState({}, '', normalized);
    setCurrentPath(normalized);
    window.scrollTo(0, 0);
  };

  // Extract clean slug without leading or trailing slashes
  const cleanSlug = currentPath.replace(/^\/+|\/+$/g, '').toLowerCase();

  // Document title manager
  useEffect(() => {
    if (!cleanSlug || cleanSlug === 'home') {
      document.title = 'UK Medical Licensing Assessment | UKMLA Question Bank';
    } else if (cleanSlug === 'about-us') {
      document.title = 'About Us | Best UKMLA Question Bank & PLAB 1 Revision';
    } else if (cleanSlug === 'subscription' || cleanSlug === 'pricing') {
      document.title = 'UKMLA Subscription Plans | UKMLA Question Bank';
    } else if (cleanSlug === 'features') {
      document.title = 'Features & Blueprint Alignment | UKMLA Question Bank';
    } else if (cleanSlug === 'blog') {
      document.title = 'UKMLA Preparation Blog & Clinical Guides';
    } else if (cleanSlug === 'faqs') {
      document.title = 'Frequently Asked Questions | UKMLA Question Bank';
    } else if (cleanSlug === 'contact') {
      document.title = 'Contact Support | UKMLA Question Bank';
    } else if (cleanSlug === 'login' || cleanSlug === 'account') {
      document.title = 'Member Login | UKMLA Question Bank';
    } else if (cleanSlug === 'register') {
      document.title = 'Create Account & Subscribe | UKMLA Question Bank';
    } else if (cleanSlug === 'password-reset') {
      document.title = 'Password Reset | UKMLA Question Bank';
    } else if (cleanSlug === 'refund-policy') {
      document.title = 'Refund Policy | UKMLA Question Bank';
    } else if (cleanSlug === 'term-conditions') {
      document.title = 'Terms & Conditions | UKMLA Question Bank';
    } else {
      document.title = `${cleanSlug.replace(/-/g, ' ').toUpperCase()} | UKMLA Question Bank`;
    }
  }, [cleanSlug]);

  // Render view by slug
  const renderContent = () => {
    if (!cleanSlug || cleanSlug === 'home') {
      return <HomePage navigate={navigate} />;
    }
    if (cleanSlug === 'about-us') {
      return <AboutUsPage navigate={navigate} />;
    }
    if (cleanSlug === 'subscription' || cleanSlug === 'pricing') {
      return <SubscriptionPage navigate={navigate} />;
    }
    if (cleanSlug === 'features') {
      return <FeaturesPage navigate={navigate} />;
    }
    if (cleanSlug === 'blog') {
      return <BlogArchive navigate={navigate} />;
    }
    if (cleanSlug === 'faqs') {
      return <FaqsPage navigate={navigate} />;
    }
    if (cleanSlug === 'contact') {
      return <ContactPage navigate={navigate} />;
    }
    if (cleanSlug === 'login' || cleanSlug === 'account') {
      return <AuthPages navigate={navigate} type="login" />;
    }
    if (cleanSlug === 'register') {
      return <AuthPages navigate={navigate} type="register" />;
    }
    if (cleanSlug === 'password-reset') {
      return <AuthPages navigate={navigate} type="password-reset" />;
    }
    if (cleanSlug === 'manage-subscriptions') {
      return <AuthPages navigate={navigate} type="manage-subscriptions" />;
    }
    if (cleanSlug === 'refund-policy') {
      return <LegalPage slug="refund-policy" navigate={navigate} />;
    }
    if (cleanSlug === 'term-conditions') {
      return <LegalPage slug="term-conditions" navigate={navigate} />;
    }

    // Default to SinglePost for any blog post slug
    return <SinglePost slug={cleanSlug} navigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-slate-800 selection:bg-[#28897d]/20 selection:text-[#021e40]">
      <Header currentPath={currentPath} navigate={navigate} />
      <main className="flex-1">{renderContent()}</main>
      <Footer navigate={navigate} />
      <WhatsAppChatbot navigate={navigate} />
    </div>
  );
}

