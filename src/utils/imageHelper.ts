import React from 'react';

/**
 * Normalizes any WordPress image URL to be root-relative so it resolves
 * properly in development, AI Studio preview, and on any live/custom domain.
 */
export function normalizeImagePath(url?: string | null): string {
  if (!url || typeof url !== 'string' || url.trim() === '') {
    return '/assets/covers/study-prep.svg';
  }

  let cleaned = url.trim();

  // Strip hardcoded domain references (with or without protocol)
  cleaned = cleaned
    .replace(/^https?:\/\/(www\.)?ukmlaquestionbank\.com/i, '')
    .replace(/^\/\/(www\.)?ukmlaquestionbank\.com/i, '');

  // Ensure root-relative slash for wp-content and assets
  if (cleaned.startsWith('wp-content/')) {
    cleaned = '/' + cleaned;
  } else if (cleaned.startsWith('assets/')) {
    cleaned = '/' + cleaned;
  }

  return cleaned;
}

/**
 * Determines an appropriate high-yield clinical specialty illustration cover
 * based on post content, title keywords, and categories.
 */
export function getSpecialtyCover(post?: { title?: string; slug?: string; categories?: number[] } | null): string {
  if (!post) return '/assets/covers/study-prep.svg';

  const text = `${post.title || ''} ${post.slug || ''}`.toLowerCase();

  if (/\b(copd|asthma|respiratory|chest[- ]x[- ]ray|pleural|pneumonia|bts|sign)\b/.test(text)) {
    return '/assets/covers/respiratory.svg';
  }
  if (/\b(heart|cardio|ecg|acs|arrhythmia|dvt|vte|murmur|hypertension|stemi|nstemi|troponin)\b/.test(text)) {
    return '/assets/covers/cardiology.svg';
  }
  if (/\b(abdomen|gastro|liver|pancrea|bowel|coeliac|crohn|colitis|dysphagia|cirrhosis)\b/.test(text)) {
    return '/assets/covers/gastroenterology.svg';
  }
  if (/\b(neuro|epilep|seizure|stroke|lumbar[- ]puncture|gcs|headache|migraine|guillain|parkinson)\b/.test(text)) {
    return '/assets/covers/neurology.svg';
  }
  if (/\b(endocrin|tft|diabetes|thyroid|phaeo|carcinoid|adrenal|cushing|addison)\b/.test(text)) {
    return '/assets/covers/endocrinology.svg';
  }
  if (/\b(renal|kidney|urine|dipstick|fluid[- ]balance|aki|ckd|nephro)\b/.test(text)) {
    return '/assets/covers/renal.svg';
  }
  if (/\b(rheumat|joint|arthritis|lupus|gout|musculoskeletal)\b/.test(text)) {
    return '/assets/covers/rheumatology.svg';
  }
  if (/\b(dermat|skin|rash|melanoma|eczema|psoriasis|lesion)\b/.test(text)) {
    return '/assets/covers/dermatology.svg';
  }
  if (/\b(haemat|tumour|cancer|oncol|anaemia|leukaem|lymphoma|myeloma)\b/.test(text)) {
    return '/assets/covers/haematology-oncology.svg';
  }
  if (/\b(infect|sepsis|notifiable|disease|immunolog|antibiotic|hiv|meningitis|covid)\b/.test(text)) {
    return '/assets/covers/infectious-disease.svg';
  }
  if (/\b(paediatric|child|immunis|measles|chickenpox|infant|neonat)\b/.test(text)) {
    return '/assets/covers/paediatrics.svg';
  }
  if (/\b(eclamp|obstetric|gynaec|sexual[- ]health|pregnancy|antenatal|labour|contraception|cervical)\b/.test(text)) {
    return '/assets/covers/obs-gynae.svg';
  }
  if (/\b(psychiat|depress|mental|anxiety|burnout|mindset|imposter|psychosis|schizophrenia|bipolar)\b/.test(text)) {
    return '/assets/covers/psychiatry.svg';
  }
  if (/\b(surg|post[- ]operative|hernia|appendicitis|trauma|theatre)\b/.test(text)) {
    return '/assets/covers/surgery.svg';
  }
  if (/\b(anaphyla|emergency|overdose|unconscious|red[- ]flag|palliative|poison|abcde|shock)\b/.test(text)) {
    return '/assets/covers/emergency.svg';
  }
  if (/\b(ophthalm|eye|vision|glaucoma|retina)\b/.test(text)) {
    return '/assets/covers/ophthalmology.svg';
  }
  if (/\b(ent|ear|nose|throat|vertigo|otitis|epistaxis|hearing|sinusitis)\b/.test(text)) {
    return '/assets/covers/ent.svg';
  }
  if (/\b(ethics|dnacpr|capacity|consent|law|gmc|confidentiality|dilemma)\b/.test(text)) {
    return '/assets/covers/ethics-law.svg';
  }
  if (/\b(ward[- ]round|discharge|referral|sbar|handover|death[- ]cert|prescrib|fy1|lab[- ]values|abbreviations|tto|bleep)\b/.test(text)) {
    return '/assets/covers/fy1-clinical.svg';
  }
  if (/\b(cpsa|history[- ]taking|examination|consultation|procedural|mock[- ]station|osce|communication)\b/.test(text)) {
    return '/assets/covers/cpsa-skills.svg';
  }
  if (/\b(radiolog|x[- ]ray|ct[- ]scan|mri|ultrasound)\b/.test(text)) {
    return '/assets/covers/radiology.svg';
  }
  if (/\b(investigat|interpretation|biomarker)\b/.test(text)) {
    return '/assets/covers/investigations.svg';
  }
  if (/\b(pharmacology|drug|medication|toxicity)\b/.test(text)) {
    return '/assets/covers/pharmacology.svg';
  }

  return '/assets/covers/study-prep.svg';
}

/**
 * Robust image error handler that smoothly transitions to a fallback cover
 * without ever hiding the UI or looping.
 */
export function handlePostImageError(
  e: React.SyntheticEvent<HTMLImageElement>,
  post?: { title?: string; slug?: string; categories?: number[] } | null,
  customFallback?: string
) {
  const img = e.currentTarget;
  // Prevent infinite loops if fallback fails
  img.onerror = null;

  const fallback = customFallback || getSpecialtyCover(post) || '/wp-content/uploads/2024/02/ukmla-logo-1.png';
  if (img.src !== fallback) {
    img.src = fallback;
  }
}
