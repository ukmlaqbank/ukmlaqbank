/**
 * UKMLA Question Bank - Post Image & Cover Resolver
 * Resolves local verified uploads and inline clinical SVG covers.
 * Guarantees 100% instant rendering on both live domain and preview environments without 404s.
 */

import { CLINICAL_COVER_DATA_URIS } from './clinicalCoverDataUris';

// List of actual image files present in public/wp-content/uploads/
export const VERIFIED_LOCAL_UPLOADS: Set<string> = new Set([
  '/wp-content/uploads/2025/09/imposter-syndrome-ukmla.png',
  '/wp-content/uploads/2025/09/managing-clinical-uncertainty-ukmla.png',
  '/wp-content/uploads/2025/09/post-operative-complications-ukmla.png',
  '/wp-content/uploads/2025/08/how-to-use-gmc-ukmla-resources.png',
  '/wp-content/uploads/2025/08/how-to-manage-ukmla-exam-anxiety.png',
  '/wp-content/uploads/2025/08/high-yield-ecg-topics-ukmla.png',
  '/wp-content/uploads/2025/08/high-yield-rheumatology-for-ukmla.png',
  '/wp-content/uploads/2025/07/challenging-scenarios-for-ukmla-cpsa.png',
  '/wp-content/uploads/2025/07/high-yield-psychiatry-for-ukmla.png',
  '/wp-content/uploads/2025/07/UKMLA-Medical-Ethics-and-Law.png',
  '/wp-content/uploads/2025/06/Nephrology-Urology-Essentials-for-UKMLA.png',
  '/wp-content/uploads/2025/06/Infectious-Disease-Essentials-for-UKMLA.png',
  '/wp-content/uploads/2025/06/Medical-student-diligently-preparing-for-the-UKMLA-AKT-exam-with-books-and-a-laptop.png',
  '/wp-content/uploads/2025/04/Blog-10.png',
  '/wp-content/uploads/2025/04/Blog-8.png',
  '/wp-content/uploads/2025/04/Blog-7-1.png',
  '/wp-content/uploads/2025/03/Blog-6.png',
  '/wp-content/uploads/2025/03/Copy-of-Blog-5.png',
  '/wp-content/uploads/2025/03/Blog-4.png',
  '/wp-content/uploads/2025/03/blog-03.png',
  '/wp-content/uploads/2025/02/Blog-2.png',
  '/wp-content/uploads/2025/02/Blog-1.png',
  '/wp-content/uploads/2025/02/Doctor.png',
  '/wp-content/uploads/2024/02/ukmla-logo-1.png'
]);

export interface PostImageMeta {
  slug?: string;
  title?: string;
  featuredImage?: string;
  categories?: number[];
}

/**
 * Returns the best image for a post. If it has a verified upload photo, returns it.
 * Otherwise returns a pre-compiled clinical vector cover Data URI that renders instantly.
 */
export function getPostCoverImage(post: PostImageMeta): string {
  // 1. If post already has a verified upload photo on the filesystem
  if (post.featuredImage) {
    const cleanPath = post.featuredImage.replace(/^https?:\/\/[^\/]+/, '');
    if (VERIFIED_LOCAL_UPLOADS.has(cleanPath)) {
      return cleanPath;
    }
    // If it points to an asset cover path, extract the id and return the data URI
    if (cleanPath.startsWith('/assets/covers/')) {
      const match = cleanPath.match(/\/assets\/covers\/([a-z0-9-]+)\.svg/);
      if (match && CLINICAL_COVER_DATA_URIS[match[1]]) {
        return CLINICAL_COVER_DATA_URIS[match[1]];
      }
    }
  }

  // 2. Identify clinical specialty from slug and title keywords
  const text = `${post.slug || ''} ${post.title || ''}`.toLowerCase();

  // Cardiology & Vascular
  if (/cardio|heart|ecg|arrhythmia|dvt|vte|angina|stemi|nstemi|troponin|coronary|acs|pericard|valve|murmur|hypertension/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['cardiology'] || '/assets/covers/cardiology.svg';
  }

  // Respiratory Medicine
  if (/copd|asthma|respiratory|lung|spirometry|bts|pneumonia|breathless|pleural|pneumothorax|bronch/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['respiratory'] || '/assets/covers/respiratory.svg';
  }

  // Acute Surgery & Perioperative Care
  if (/acute-abdomen|surgery|surgical|perioperative|anaesthesia|post-operative|appendic|hernia|cholecyst|laparotomy|bowel-obstruction/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['surgery'] || '/assets/covers/surgery.svg';
  }

  // Neurology & Neurosciences
  if (/status-epilepticus|gcs|guillain|neurology|stroke|cranial|seizure|dementia|delirium|parkinson|multiple-sclerosis|headache|meningitis/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['neurology'] || '/assets/covers/neurology.svg';
  }

  // Paediatrics & Child Health
  if (/paediatric|child|immunisation|rash|bronchiolitis|croup|neonat|infant|congenital|kawasaki|measles/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['paediatrics'] || '/assets/covers/paediatrics.svg';
  }

  // Obstetrics & Gynaecology
  if (/pre-eclampsia|obstetric|gynaecolog|pregnancy|maternal|labour|birth|ectopic|menopause|cervical|placenta/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['obs-gynae'] || '/assets/covers/obs-gynae.svg';
  }

  // Endocrinology & Metabolic Medicine
  if (/addison|phaeochromocytoma|dka|hhs|acromegaly|carcinoid|tft|endocrine|diabetes|cushing|thyroid|pituitary|parathyroid|calcium/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['endocrinology'] || '/assets/covers/endocrinology.svg';
  }

  // Nephrology, Urology & Fluid Balance
  if (/renal|nephrology|urology|aki|fluid-balance|dipstick|urine|haematuria|catheter|dialysis|prostate/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['renal'] || '/assets/covers/renal.svg';
  }

  // Emergency Medicine, Sepsis & Resuscitation
  if (/anaphylaxis|sepsis|overdose|emergency|resus|unconscious|poisoning|intoxication|arrest|bls|als|trauma|burns/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['emergency'] || '/assets/covers/emergency.svg';
  }

  // Clinical Radiology & Diagnostic Imaging
  if (/chest-x-ray|abdominal-x-ray|ct-head|radiology|x-ray|imaging|mri|ultrasound/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['radiology'] || '/assets/covers/radiology.svg';
  }

  // Laboratory Investigations & Data Interpretation
  if (/fbc|coagulation|tumour-marker|lab-value|abg|investigation|blood-gas|lumbar-puncture|tft-interpretation|biochemistry/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['investigations'] || '/assets/covers/investigations.svg';
  }

  // Psychiatry & Mental Health
  if (/psychiatry|depression|anxiety|burnout|imposter|mental-health|bipolar|schiz|psychosis|antidepressant|eating-disorder/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['psychiatry'] || '/assets/covers/psychiatry.svg';
  }

  // Medical Ethics, Law & GMC Regulations
  if (/ethics|mental-capacity|dnacpr|consent|law|gmc|death-certificate|safeguarding|notifiable|confidentiality|duties-of-a-doctor/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['ethics-law'] || '/assets/covers/ethics-law.svg';
  }

  // Junior Doctor / FY1 Skills & NHS System
  if (/ward-round|sbar|discharge-summary|referral|first-on-call|portfolio|oriel|fpas|nhs|fy1|doctor|foundation|handover|audit/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['fy1-clinical'] || '/assets/covers/fy1-clinical.svg';
  }

  // CPSA & OSCE Clinical Communication Stations
  if (/cpsa|osce|communication|breaking-bad-news|angry-patient|consultation|history-taking|examination|procedural|phone-consultation|explaining-diagnosis/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['cpsa-skills'] || '/assets/covers/cpsa-skills.svg';
  }

  // Infectious Diseases & Clinical Microbiology
  if (/infectious|microbiology|hiv|tuberculosis|malaria|antibiotic|cellulitis|covid|hepatitis/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['infectious-disease'] || '/assets/covers/infectious-disease.svg';
  }

  // Rheumatology & Musculoskeletal
  if (/rheumatology|arthritis|lupus|vasculitis|gout|joint|musculoskeletal|fibromyalgia/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['rheumatology'] || '/assets/covers/rheumatology.svg';
  }

  // Gastroenterology & Hepatology
  if (/gastroenterology|hepatology|liver|ibd|crohn|colitis|coeliac|jaundice|cirrhosis|pancreatitis|gallstone/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['gastroenterology'] || '/assets/covers/gastroenterology.svg';
  }

  // Dermatology
  if (/dermatology|skin|melanoma|eczema|psoriasis|acne|urticaria|lesion/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['dermatology'] || '/assets/covers/dermatology.svg';
  }

  // Ophthalmology
  if (/ophthalmology|eye|glaucoma|retina|vision|cataract|cornea/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['ophthalmology'] || '/assets/covers/ophthalmology.svg';
  }

  // ENT (Ear, Nose & Throat)
  if (/ent|ear|nose|throat|tonsillitis|otitis|vertigo|epistaxis|tinnitus/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['ent'] || '/assets/covers/ent.svg';
  }

  // Haematology & Oncology
  if (/haematology|oncology|cancer|lymphoma|leukaemia|myeloma|anaemia|thrombocytopenia/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['haematology-oncology'] || '/assets/covers/haematology-oncology.svg';
  }

  // Prescribing & Pharmacology
  if (/prescribing|pharmacology|bnf|drug|toxicity|adverse-reaction|interactions/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['pharmacology'] || '/assets/covers/pharmacology.svg';
  }

  // Study Prep, Strategies, Question Banks & Exam Structure
  if (/study|prep|revision|question-bank|mock|hours|schedule|timetable|active-recall|feynman|technique|anxiety|strategy|exam|akt|plab|usmle|score|results|blueprint|content-map|tips|mindset|retaking/.test(text)) {
    return CLINICAL_COVER_DATA_URIS['study-prep'] || '/assets/covers/study-prep.svg';
  }

  // Default Clinical Medicine cover
  return CLINICAL_COVER_DATA_URIS['general-medicine'] || '/assets/covers/general-medicine.svg';
}

/**
 * Robust image error handler ensuring an image never breaks or hides.
 */
export function handleImageError(
  e: React.SyntheticEvent<HTMLImageElement, Event>,
  fallback?: string
) {
  const target = e.target as HTMLImageElement;
  const safeFallback = fallback || CLINICAL_COVER_DATA_URIS['general-medicine'] || '/wp-content/uploads/2025/02/Doctor.png';
  if (target.src === safeFallback) {
    return; // Prevent infinite loop
  }
  target.src = safeFallback;
}

/**
 * Constructs an absolute image URL on the live domain (for OpenGraph or external sharing).
 */
export function getAbsoluteImageUrl(relativeOrAbsolute: string): string {
  if (relativeOrAbsolute.startsWith('data:') || relativeOrAbsolute.startsWith('http://') || relativeOrAbsolute.startsWith('https://')) {
    return relativeOrAbsolute;
  }
  const clean = relativeOrAbsolute.startsWith('/') ? relativeOrAbsolute : `/${relativeOrAbsolute}`;
  return `https://ukmlaquestionbank.com${clean}`;
}
