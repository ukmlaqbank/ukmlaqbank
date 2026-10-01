import { SubscriptionPlan } from '../types';

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'quarterly',
    name: 'Quarterly Plan',
    price: '$79',
    period: 'Per 3 Months',
    description: 'Our foundational revision plan. Ideal for dedicated 12-week preparation cycles leading up to exam day.',
    popular: true,
    features: [
      '5,000+ High-Yield UKMLA & PLAB Questions',
      '100% GMC Blueprint Aligned Questions',
      'In-Depth NICE Guideline Explanations',
      'Full Specialty-Wise Question Filtering',
      'Unlimited Timed & Untimed Mock Exams',
      'Detailed Subject Weakness Heatmaps',
      'Personal Performance Dashboard & Analytics',
      'Seamless Multi-Device Cloud Sync'
    ],
    link: '/register/?subscription_plan=quarterly'
  },
  {
    id: 'half-yearly',
    name: 'Half Yearly Plan',
    price: '$149',
    period: 'Per 6 Months',
    description: 'Designed for international medical graduates (IMGs) and final-year UK students pacing out their studies.',
    popular: false,
    features: [
      'All Quarterly Plan Features Included',
      'Save Over 15% Compared to Quarterly Rate',
      'Spaced Repetition & Flagged Question System',
      'CPSA / Clinical Skills Preparation Tips',
      'Comprehensive Drug Dosages & Protocol Flashcards',
      'Custom Peer Percentile Rankings',
      'Continuous Content Updates & New Releases'
    ],
    link: '/register/?subscription_plan=half-yearly'
  },
  {
    id: 'yearly',
    name: 'Yearly Plan',
    price: '$249',
    period: 'Per Year',
    description: 'Complete peace of mind for candidates preparing for both AKT and long-term Foundation Programme success.',
    popular: false,
    features: [
      '365 Days of Unlimited Platform Access',
      'Maximum Value & Biggest Savings',
      'All Future Mock Exams & Question Additions',
      'FY1 Transition & Prescribing Prep Guides',
      'Exclusive Webinar & Study Strategy Archives',
      'Unlimited Custom Exam Re-attempts',
      'Dedicated 1-on-1 Academic Support'
    ],
    link: '/register/?subscription_plan=yearly'
  }
];
