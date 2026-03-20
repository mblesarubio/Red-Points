// Auto-generated from template-slides.pdf — DO NOT EDIT MANUALLY
// Re-run extract_brand.py to regenerate from PDF data

import { BRAND_COLORS, BRAND_TYPOGRAPHY, BRAND_SPACING } from '../brandConfig';

export const TEMPLATE_REGISTRY = [
  {
    templateType: 'title-hero',
    label: 'Title / Hero',
    backgroundColor: BRAND_COLORS.primary,
    textColor: BRAND_COLORS.textOnDark,
    contentZones: {
      eyebrow: {
        x: 6.25, y: 15, width: 87.5, height: 6,
        style: { ...BRAND_TYPOGRAPHY.eyebrow, color: BRAND_COLORS.accent },
        placeholder: 'COMPANY NAME',
      },
      title: {
        x: 6.25, y: 25, width: 87.5, height: 25,
        style: { ...BRAND_TYPOGRAPHY.heroTitle, color: BRAND_COLORS.textOnDark },
        placeholder: 'Presentation Title',
      },
      subtitle: {
        x: 6.25, y: 55, width: 60, height: 12,
        style: { ...BRAND_TYPOGRAPHY.subtitle, color: BRAND_COLORS.textOnDark, opacity: 0.85 },
        placeholder: 'Subtitle or date line',
      },
      logo: {
        x: 6.25, y: 82, width: 15, height: 10,
        type: 'logo',
      },
    },
  },
  {
    templateType: 'agenda',
    label: 'Agenda / Table of Contents',
    backgroundColor: BRAND_COLORS.background,
    textColor: BRAND_COLORS.textPrimary,
    contentZones: {
      eyebrow: {
        x: 6.25, y: 8, width: 87.5, height: 5,
        style: { ...BRAND_TYPOGRAPHY.eyebrow, color: BRAND_COLORS.secondary },
        placeholder: 'OVERVIEW',
      },
      title: {
        x: 6.25, y: 14, width: 87.5, height: 12,
        style: { ...BRAND_TYPOGRAPHY.slideTitle, color: BRAND_COLORS.textPrimary },
        placeholder: 'Agenda',
      },
      bullets: {
        x: 6.25, y: 32, width: 87.5, height: 55,
        style: { ...BRAND_TYPOGRAPHY.body, color: BRAND_COLORS.textPrimary },
        placeholder: ['Topic one', 'Topic two', 'Topic three', 'Topic four'],
        bulletColor: BRAND_COLORS.secondary,
      },
    },
  },
  {
    templateType: 'problem-challenge',
    label: 'Problem / Challenge',
    backgroundColor: BRAND_COLORS.textPrimary,
    textColor: BRAND_COLORS.textOnDark,
    contentZones: {
      eyebrow: {
        x: 6.25, y: 10, width: 87.5, height: 5,
        style: { ...BRAND_TYPOGRAPHY.eyebrow, color: BRAND_COLORS.accent },
        placeholder: 'THE CHALLENGE',
      },
      title: {
        x: 6.25, y: 18, width: 87.5, height: 15,
        style: { ...BRAND_TYPOGRAPHY.slideTitle, color: BRAND_COLORS.textOnDark },
        placeholder: "What's holding you back?",
      },
      body: {
        x: 6.25, y: 40, width: 50, height: 40,
        style: { ...BRAND_TYPOGRAPHY.body, color: BRAND_COLORS.textOnDark, opacity: 0.9 },
        placeholder: 'Describe the core problem or pain point your audience faces.',
      },
      stat: {
        x: 62, y: 35, width: 32, height: 40,
        style: { ...BRAND_TYPOGRAPHY.stat, color: BRAND_COLORS.accent },
        placeholder: '73%',
        captionStyle: { ...BRAND_TYPOGRAPHY.caption, color: BRAND_COLORS.textOnDark, opacity: 0.7 },
        captionPlaceholder: 'of teams face this challenge',
      },
    },
  },
  {
    templateType: 'solution-overview',
    label: 'Solution Overview',
    backgroundColor: BRAND_COLORS.background,
    textColor: BRAND_COLORS.textPrimary,
    contentZones: {
      eyebrow: {
        x: 6.25, y: 8, width: 87.5, height: 5,
        style: { ...BRAND_TYPOGRAPHY.eyebrow, color: BRAND_COLORS.primary },
        placeholder: 'OUR SOLUTION',
      },
      title: {
        x: 6.25, y: 14, width: 87.5, height: 12,
        style: { ...BRAND_TYPOGRAPHY.slideTitle, color: BRAND_COLORS.textPrimary },
        placeholder: 'How we solve it',
      },
      body: {
        x: 6.25, y: 30, width: 45, height: 50,
        style: { ...BRAND_TYPOGRAPHY.body, color: BRAND_COLORS.textSecondary },
        placeholder: 'Explain the high-level approach and key differentiators.',
      },
      bullets: {
        x: 55, y: 30, width: 40, height: 50,
        style: { ...BRAND_TYPOGRAPHY.body, color: BRAND_COLORS.textPrimary },
        placeholder: ['Key capability one', 'Key capability two', 'Key capability three'],
        bulletColor: BRAND_COLORS.primary,
      },
    },
  },
  {
    templateType: 'product-features',
    label: 'Product Features (3-up)',
    backgroundColor: BRAND_COLORS.surface,
    textColor: BRAND_COLORS.textPrimary,
    contentZones: {
      eyebrow: {
        x: 6.25, y: 8, width: 87.5, height: 5,
        style: { ...BRAND_TYPOGRAPHY.eyebrow, color: BRAND_COLORS.primary },
        placeholder: 'FEATURES',
      },
      title: {
        x: 6.25, y: 14, width: 87.5, height: 12,
        style: { ...BRAND_TYPOGRAPHY.slideTitle, color: BRAND_COLORS.textPrimary },
        placeholder: 'What you get',
      },
      columns: {
        x: 6.25, y: 32, width: 87.5, height: 55,
        count: 3,
        gap: 3,
        cardBackground: BRAND_COLORS.background,
        cardRadius: '8px',
        titleStyle: { ...BRAND_TYPOGRAPHY.subtitle, color: BRAND_COLORS.primary, fontSize: '20px' },
        bodyStyle: { ...BRAND_TYPOGRAPHY.bodySmall, color: BRAND_COLORS.textSecondary },
        placeholder: [
          { title: 'Feature One', body: 'Brief description of this feature and its value.' },
          { title: 'Feature Two', body: 'Brief description of this feature and its value.' },
          { title: 'Feature Three', body: 'Brief description of this feature and its value.' },
        ],
      },
    },
  },
  {
    templateType: 'social-proof',
    label: 'Social Proof / Customer Quote',
    backgroundColor: BRAND_COLORS.primary,
    textColor: BRAND_COLORS.textOnDark,
    contentZones: {
      quote: {
        x: 10, y: 18, width: 80, height: 40,
        style: { ...BRAND_TYPOGRAPHY.quote, color: BRAND_COLORS.textOnDark },
        placeholder: '"This product transformed how our team operates and delivered measurable results within the first quarter."',
      },
      attribution: {
        x: 10, y: 65, width: 80, height: 15,
        style: { ...BRAND_TYPOGRAPHY.body, color: BRAND_COLORS.textOnDark, opacity: 0.85 },
        placeholder: '— Jane Smith, VP of Sales at Acme Corp',
      },
      logo: {
        x: 10, y: 82, width: 12, height: 8,
        type: 'logo',
      },
    },
  },
  {
    templateType: 'roi-business-value',
    label: 'ROI / Business Value',
    backgroundColor: BRAND_COLORS.background,
    textColor: BRAND_COLORS.textPrimary,
    contentZones: {
      eyebrow: {
        x: 6.25, y: 8, width: 87.5, height: 5,
        style: { ...BRAND_TYPOGRAPHY.eyebrow, color: BRAND_COLORS.secondary },
        placeholder: 'BUSINESS IMPACT',
      },
      title: {
        x: 6.25, y: 14, width: 87.5, height: 12,
        style: { ...BRAND_TYPOGRAPHY.slideTitle, color: BRAND_COLORS.textPrimary },
        placeholder: 'Measurable Results',
      },
      metrics: {
        x: 6.25, y: 32, width: 87.5, height: 55,
        count: 3,
        gap: 3,
        statStyle: { ...BRAND_TYPOGRAPHY.stat, color: BRAND_COLORS.primary },
        labelStyle: { ...BRAND_TYPOGRAPHY.bodySmall, color: BRAND_COLORS.textSecondary },
        placeholder: [
          { value: '3x', label: 'Revenue growth' },
          { value: '45%', label: 'Cost reduction' },
          { value: '2hrs', label: 'Time saved daily' },
        ],
      },
    },
  },
  {
    templateType: 'pricing-packaging',
    label: 'Pricing / Packaging',
    backgroundColor: BRAND_COLORS.surface,
    textColor: BRAND_COLORS.textPrimary,
    contentZones: {
      eyebrow: {
        x: 6.25, y: 8, width: 87.5, height: 5,
        style: { ...BRAND_TYPOGRAPHY.eyebrow, color: BRAND_COLORS.primary },
        placeholder: 'PRICING',
      },
      title: {
        x: 6.25, y: 14, width: 87.5, height: 12,
        style: { ...BRAND_TYPOGRAPHY.slideTitle, color: BRAND_COLORS.textPrimary },
        placeholder: 'Simple, transparent pricing',
      },
      columns: {
        x: 6.25, y: 32, width: 87.5, height: 58,
        count: 3,
        gap: 3,
        cardBackground: BRAND_COLORS.background,
        cardRadius: '8px',
        highlightIndex: 1,
        highlightBorder: BRAND_COLORS.primary,
        titleStyle: { ...BRAND_TYPOGRAPHY.subtitle, color: BRAND_COLORS.textPrimary, fontSize: '20px' },
        priceStyle: { ...BRAND_TYPOGRAPHY.stat, color: BRAND_COLORS.primary, fontSize: '36px' },
        bodyStyle: { ...BRAND_TYPOGRAPHY.bodySmall, color: BRAND_COLORS.textSecondary },
        placeholder: [
          { title: 'Starter', price: '$99/mo', body: 'For small teams getting started' },
          { title: 'Professional', price: '$299/mo', body: 'For growing organizations' },
          { title: 'Enterprise', price: 'Custom', body: 'For large-scale deployments' },
        ],
      },
    },
  },
  {
    templateType: 'next-steps-cta',
    label: 'Next Steps / CTA',
    backgroundColor: BRAND_COLORS.background,
    textColor: BRAND_COLORS.textPrimary,
    contentZones: {
      eyebrow: {
        x: 6.25, y: 10, width: 87.5, height: 5,
        style: { ...BRAND_TYPOGRAPHY.eyebrow, color: BRAND_COLORS.secondary },
        placeholder: 'NEXT STEPS',
      },
      title: {
        x: 6.25, y: 18, width: 87.5, height: 15,
        style: { ...BRAND_TYPOGRAPHY.slideTitle, color: BRAND_COLORS.textPrimary },
        placeholder: "Let's get started",
      },
      bullets: {
        x: 6.25, y: 38, width: 50, height: 45,
        style: { ...BRAND_TYPOGRAPHY.body, color: BRAND_COLORS.textPrimary },
        placeholder: ['Schedule a technical deep dive', 'Share with your team', 'Begin pilot program'],
        bulletColor: BRAND_COLORS.secondary,
        numbered: true,
      },
      body: {
        x: 60, y: 38, width: 34, height: 45,
        style: { ...BRAND_TYPOGRAPHY.bodySmall, color: BRAND_COLORS.textSecondary },
        placeholder: 'Your dedicated account team is ready to help you every step of the way.',
      },
    },
  },
  {
    templateType: 'thank-you',
    label: 'Thank You / Contact',
    backgroundColor: BRAND_COLORS.primary,
    textColor: BRAND_COLORS.textOnDark,
    contentZones: {
      title: {
        x: 6.25, y: 25, width: 87.5, height: 20,
        style: { ...BRAND_TYPOGRAPHY.heroTitle, color: BRAND_COLORS.textOnDark },
        placeholder: 'Thank You',
      },
      body: {
        x: 6.25, y: 50, width: 87.5, height: 15,
        style: { ...BRAND_TYPOGRAPHY.subtitle, color: BRAND_COLORS.textOnDark, opacity: 0.85 },
        placeholder: 'name@company.com | (555) 123-4567',
      },
      logo: {
        x: 6.25, y: 80, width: 15, height: 10,
        type: 'logo',
      },
    },
  },
];

export function getTemplateByType(type) {
  return TEMPLATE_REGISTRY.find(t => t.templateType === type) || TEMPLATE_REGISTRY[0];
}

export function getAllTemplateTypes() {
  return TEMPLATE_REGISTRY.map(t => t.templateType);
}

export function getTemplateLabel(type) {
  const t = TEMPLATE_REGISTRY.find(t => t.templateType === type);
  return t ? t.label : type;
}
