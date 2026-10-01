export interface PostSummary {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  featuredImage: string;
  categories: number[];
  tags: number[];
}

export interface PostDetail extends PostSummary {
  content: string;
  modified?: string;
  link?: string;
}

export interface Category {
  id: number;
  count: number;
  description: string;
  link: string;
  name: string;
  slug: string;
}

export interface PageData {
  id: number;
  slug: string;
  title: string;
  content: string;
  link?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  popular?: boolean;
  features: string[];
  link: string;
}
