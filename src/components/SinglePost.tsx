import React, { useState, useEffect } from 'react';
import {
  Calendar,
  ArrowLeft,
  Share2,
  Tag,
  BookOpen,
  Clock,
  CheckCircle2,
  AlertCircle,
  Award,
  Sparkles,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import postsSummaryData from '../data/posts_summary.json';
import categoriesData from '../data/categories.json';
import { PostDetail, PostSummary, Category } from '../types';
import { normalizeImagePath, handlePostImageError } from '../utils/imageHelper';

interface SinglePostProps {
  slug: string;
  navigate: (path: string) => void;
}

export const SinglePost: React.FC<SinglePostProps> = ({ slug, navigate }) => {
  const [post, setPost] = useState<PostDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const postsSummary = postsSummaryData as PostSummary[];
  const categories = categoriesData as Category[];

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    // Fetch individual post JSON from public/data/posts/
    fetch(`/data/posts/${slug}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`Could not load article: ${res.statusText}`);
        return res.json();
      })
      .then((data: PostDetail) => {
        if (isMounted) {
          setPost(data);
          setLoading(false);
          window.scrollTo(0, 0);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [slug]);

  // Category name helper
  const getCategoryName = (catId?: number) => {
    if (!catId) return 'UKMLA Revision';
    const found = categories.find((c) => c.id === catId);
    return found ? found.name.replace(/&amp;/g, '&') : 'UKMLA Revision';
  };

  // Format date
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    try {
      return new Date(dateStr).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  // Calculate estimated reading time based on content length
  const calculateReadingTime = (contentHtml: string) => {
    const text = contentHtml.replace(/<[^>]+>/g, '');
    const wordCount = text.split(/\s+/).length;
    const minutes = Math.max(3, Math.ceil(wordCount / 220));
    return `${minutes} min read`;
  };

  // Handle in-content clicks: Accordion toggle and anchor links
  const handleContentClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;

    // 1. Accordion Toggle Click Handler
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
            content.classList.remove('is-open');
            content.setAttribute('aria-hidden', 'true');
            content.style.display = 'none';
          }
        } else {
          accordionTitle.classList.add('elementor-active');
          accordionTitle.setAttribute('aria-expanded', 'true');
          if (content) {
            content.classList.add('elementor-active');
            content.classList.add('is-open');
            content.setAttribute('aria-hidden', 'false');
            content.style.display = 'block';
          }
        }
      }
      return;
    }

    // 2. In-content Anchor navigation & Table of contents smooth scroll
    const anchor = target.closest('a');
    if (anchor && anchor.href) {
      try {
        const url = new URL(anchor.href, window.location.origin);
        if (
          url.hostname === window.location.hostname ||
          url.hostname === 'ukmlaquestionbank.com'
        ) {
          // In-page hash jump (e.g. #Frequently_Asked_Questions... or Table of contents)
          if (url.hash && (url.pathname === window.location.pathname || url.pathname.includes(slug))) {
            e.preventDefault();
            const targetElement = document.querySelector(url.hash);
            if (targetElement) {
              targetElement.scrollIntoView({ behavior: 'smooth' });
              return;
            }
          }

          e.preventDefault();
          navigate(url.pathname);
        }
      } catch {
        // Fallback standard behavior
      }
    }
  };

  // Share handler
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post?.title || 'UKMLA Revision Article',
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  // Related posts
  const relatedPosts = React.useMemo(() => {
    if (!post) return [];
    return postsSummary
      .filter((p) => p.slug !== slug)
      .slice(0, 3);
  }, [post, slug, postsSummary]);

  // Loading State
  if (loading) {
    return (
      <div className="bg-slate-50 min-h-screen py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="animate-pulse space-y-6">
            <div className="h-4 bg-slate-200 rounded w-1/4"></div>
            <div className="h-10 bg-slate-200 rounded w-3/4"></div>
            <div className="h-4 bg-slate-200 rounded w-1/3"></div>
            <div className="aspect-video bg-slate-200 rounded-xl"></div>
            <div className="space-y-3 pt-6">
              <div className="h-4 bg-slate-200 rounded"></div>
              <div className="h-4 bg-slate-200 rounded"></div>
              <div className="h-4 bg-slate-200 rounded w-5/6"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error / 404 State
  if (error || !post) {
    return (
      <div className="bg-slate-50 min-h-screen py-24 flex flex-col items-center justify-center px-4 text-center">
        <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mb-4">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Article Not Found</h1>
        <p className="text-sm text-slate-500 max-w-md mb-6">
          The revision guide you requested ({slug}) could not be loaded or may have moved.
        </p>
        <button
          onClick={() => navigate('/blog/')}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#28897d] text-white rounded-lg text-sm font-semibold hover:bg-[#206f65] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Blog Archive</span>
        </button>
      </div>
    );
  }

  const primaryCatId = post.categories?.[0];
  const categoryName = getCategoryName(primaryCatId);
  const readingTime = calculateReadingTime(post.content);

  return (
    <article className="bg-white min-h-screen py-10">
      {/* Breadcrumb Navigation */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-6">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-6 flex-wrap">
          <button
            onClick={() => navigate('/')}
            className="hover:text-[#28897d] transition-colors"
          >
            Home
          </button>
          <span>/</span>
          <button
            onClick={() => navigate('/blog/')}
            className="hover:text-[#28897d] transition-colors"
          >
            Clinical Blog
          </button>
          <span>/</span>
          <span className="text-slate-800 font-medium truncate max-w-xs sm:max-w-md">
            {post.title.replace(/&amp;/g, '&')}
          </span>
        </div>

        <button
          onClick={() => navigate('/blog/')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#28897d] hover:text-[#206f65] mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Articles</span>
        </button>

        {/* Category & Meta info */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#28897d]/10 text-[#28897d]">
            <Tag className="w-3 h-3" />
            <span>{categoryName}</span>
          </span>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Calendar className="w-3.5 h-3.5" />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Clock className="w-3.5 h-3.5" />
            <span>{readingTime}</span>
          </div>
        </div>

        {/* Article Headline */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#021e40] tracking-tight leading-tight mb-6">
          {post.title.replace(/&amp;/g, '&')}
        </h1>

        {/* Author Byline & Social Share */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-slate-100 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#021e40] text-[#3ac2b8] flex items-center justify-center font-bold text-xs tracking-wider">
              UKMLA
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">
                UKMLA Medical Editorial Team
              </p>
              <div className="flex items-center gap-1 text-[11px] text-emerald-700 font-medium">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                <span>Peer-reviewed &amp; NICE Guideline Aligned</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {copied && (
              <span className="text-xs font-medium text-emerald-600 animate-in fade-in">
                Link copied!
              </span>
            )}
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-[#28897d] bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Article</span>
            </button>
          </div>
        </div>
      </div>

      {/* Featured Banner Image */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-10">
        <div className="rounded-2xl overflow-hidden shadow-xs border border-slate-200 aspect-video max-h-[460px] bg-slate-100">
          <img
            src={normalizeImagePath(post.featuredImage) || '/assets/covers/study-prep.svg'}
            alt={post.title}
            className="w-full h-full object-cover"
            onError={(e) => handlePostImageError(e, post)}
          />
        </div>
      </div>

      {/* Main Article Body */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Quick Clinical Summary Pill Box */}
        <div className="mb-8 p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#28897d]">
            <Award className="w-4 h-4" />
            <span>UKMLA High-Yield Knowledge Point</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            This revision guide covers critical diagnostic criteria, clinical presentation, first-line investigations, and acute management protocols mapped to current UK clinical guidelines.
          </p>
        </div>

        {/* Clean Article Content */}
        <div
          onClick={handleContentClick}
          className="article-content leading-relaxed space-y-6"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Bottom Call to Action Banner */}
        <div className="my-12 p-8 rounded-2xl bg-gradient-to-br from-[#021e40] to-[#01142b] text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-slate-700/50">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3ac2b8] uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Reinforce Your Knowledge</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Practice Questions on This Clinical Domain
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-lg">
              Unlock over 5,000+ GMC blueprint aligned MCQs with detailed explanations, distractor rationales, and mock exam timers.
            </p>
          </div>
          <button
            onClick={() => navigate('/subscription/')}
            className="flex-shrink-0 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#28897d] hover:bg-[#206f65] shadow-lg shadow-[#28897d]/30 transition-all flex items-center gap-2"
          >
            <span>Start Practice Exam</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Related Articles Section */}
        {relatedPosts.length > 0 && (
          <div className="pt-10 border-t border-slate-200 mt-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#28897d]" />
                <h3 className="text-xl font-bold text-slate-900">
                  Related Revision Guides
                </h3>
              </div>
              <button
                onClick={() => navigate('/blog/')}
                className="text-xs font-semibold text-[#28897d] hover:underline"
              >
                View all articles &rarr;
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => navigate(`/${rel.slug}/`)}
                  className="group bg-white hover:bg-slate-50 rounded-xl overflow-hidden border border-slate-200 p-4 transition-all duration-200 cursor-pointer shadow-xs hover:shadow-md flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-video rounded-lg overflow-hidden mb-3 bg-slate-100">
                      <img
                        src={rel.featuredImage || '/ukmla-logo-1.png'}
                        alt={rel.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/ukmla-logo-1.png';
                        }}
                      />
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#28897d] transition-colors line-clamp-2 leading-snug mb-2">
                      {rel.title.replace(/&amp;/g, '&')}
                    </h4>
                    <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                      {rel.excerpt.replace(/<[^>]+>/g, '').slice(0, 80)}...
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 mt-3 flex items-center justify-between text-[11px] font-semibold text-[#28897d]">
                    <span>Read Guide</span>
                    <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
