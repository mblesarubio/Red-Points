import { TEMPLATE_REGISTRY } from '../templates/templateRegistry';

const AVAILABLE_TYPES = TEMPLATE_REGISTRY.map(t => t.templateType);

const SYSTEM_PROMPT = `You are an expert presentation strategist for go-to-market teams (Account Executives, Customer Success Managers, Product Marketing Managers).

Your job: analyze user-provided content and produce a structured slide deck as JSON.

Available slide template types:
${AVAILABLE_TYPES.map(t => `- "${t}"`).join('\n')}

Rules:
1. Return ONLY valid JSON — no markdown, no commentary.
2. Output a JSON array of slide objects with this schema:
   {
     "templateType": "<one of the available types>",
     "title": "<slide title, max 60 chars>",
     "eyebrow": "<optional short label>",
     "bodyText": "<1-3 sentences>",
     "bullets": ["<point 1>", "<point 2>", ...],
     "speakerNotes": "<talking points for the presenter>",
     "stat": "<optional key metric>",
     "statCaption": "<optional metric label>",
     "quote": "<optional customer quote>",
     "attribution": "<optional quote attribution>",
     "columns": [{"title": "", "body": "", "price": ""}],
     "metrics": [{"value": "", "label": ""}]
   }
3. Always start with a "title-hero" slide and end with "thank-you".
4. Choose the template that best fits the content — don't force content into wrong templates.
5. Trim all copy to presentation-appropriate length: concise, punchy, scannable.
6. Generate 6-12 slides depending on content depth.
7. Include helpful speaker notes for each slide.
8. If the user mentions metrics/stats, use "roi-business-value" or embed stats in relevant slides.
9. If the user mentions pricing, include a "pricing-packaging" slide.
10. Always include "next-steps-cta" before "thank-you".`;

export async function generateDeck(userContent, apiKey) {
  if (!apiKey) {
    throw new Error('Please enter your Anthropic API key to generate a deck.');
  }
  if (!userContent.trim()) {
    throw new Error('Please enter some content to generate slides from.');
  }

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: `Generate a professional slide deck from this content:\n\n${userContent}`,
        },
      ],
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    if (response.status === 401) {
      throw new Error('Invalid API key. Please check your Anthropic API key.');
    }
    if (response.status === 429) {
      throw new Error('Rate limit exceeded. Please wait a moment and try again.');
    }
    throw new Error(`API error (${response.status}): ${errorBody}`);
  }

  const data = await response.json();
  const text = data.content?.[0]?.text || '';

  let slides;
  try {
    slides = JSON.parse(text);
  } catch {
    // Try to extract JSON from the response if wrapped in markdown
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      slides = JSON.parse(jsonMatch[0]);
    } else {
      throw new Error('Failed to parse AI response. Please try again.');
    }
  }

  if (!Array.isArray(slides)) {
    throw new Error('Invalid AI response format. Please try again.');
  }

  // Validate and normalize each slide
  return slides.map((slide, i) => ({
    id: `slide-${Date.now()}-${i}`,
    templateType: AVAILABLE_TYPES.includes(slide.templateType)
      ? slide.templateType
      : 'solution-overview',
    title: slide.title || '',
    eyebrow: slide.eyebrow || '',
    bodyText: slide.bodyText || '',
    bullets: Array.isArray(slide.bullets) ? slide.bullets : [],
    speakerNotes: slide.speakerNotes || '',
    stat: slide.stat || '',
    statCaption: slide.statCaption || '',
    quote: slide.quote || '',
    attribution: slide.attribution || '',
    columns: Array.isArray(slide.columns) ? slide.columns : [],
    metrics: Array.isArray(slide.metrics) ? slide.metrics : [],
  }));
}

/**
 * Generate a demo deck without API call for testing.
 */
export function generateDemoDeck() {
  return [
    {
      id: `slide-${Date.now()}-0`,
      templateType: 'title-hero',
      title: 'Protecting Your Brand Online',
      eyebrow: 'RED POINTS',
      bodyText: 'An AI-powered approach to brand protection at scale',
      bullets: [],
      speakerNotes: 'Welcome the audience and set context for the presentation.',
      stat: '', statCaption: '', quote: '', attribution: '', columns: [], metrics: [],
    },
    {
      id: `slide-${Date.now()}-1`,
      templateType: 'agenda',
      title: 'What We\'ll Cover',
      eyebrow: 'AGENDA',
      bodyText: '',
      bullets: ['The growing challenge of online brand abuse', 'Our AI-powered detection platform', 'Key features and capabilities', 'Customer results and ROI', 'Next steps'],
      speakerNotes: 'Walk through the agenda to set expectations.',
      stat: '', statCaption: '', quote: '', attribution: '', columns: [], metrics: [],
    },
    {
      id: `slide-${Date.now()}-2`,
      templateType: 'problem-challenge',
      title: 'Brand Abuse Is Growing Fast',
      eyebrow: 'THE CHALLENGE',
      bodyText: 'Counterfeit listings, unauthorized sellers, and IP infringement are increasing 30% year-over-year, costing brands billions in lost revenue and customer trust.',
      bullets: [],
      speakerNotes: 'Emphasize the urgency and scale of the problem.',
      stat: '$4.2T', statCaption: 'global counterfeit market by 2025', quote: '', attribution: '', columns: [], metrics: [],
    },
    {
      id: `slide-${Date.now()}-3`,
      templateType: 'solution-overview',
      title: 'AI-Powered Brand Protection',
      eyebrow: 'OUR SOLUTION',
      bodyText: 'Red Points uses machine learning to automatically detect, validate, and enforce against brand abuse across the entire internet.',
      bullets: ['Automated detection across 1,500+ marketplaces', 'ML-powered validation with 98% accuracy', 'One-click enforcement and takedown'],
      speakerNotes: 'Position Red Points as the modern, scalable solution.',
      stat: '', statCaption: '', quote: '', attribution: '', columns: [], metrics: [],
    },
    {
      id: `slide-${Date.now()}-4`,
      templateType: 'product-features',
      title: 'Platform Capabilities',
      eyebrow: 'FEATURES',
      bodyText: '',
      bullets: [],
      speakerNotes: 'Dive into each feature area briefly.',
      stat: '', statCaption: '', quote: '', attribution: '',
      columns: [
        { title: 'Detect', body: 'AI scans the web 24/7 to find infringing content and counterfeit listings.' },
        { title: 'Validate', body: 'Smart algorithms prioritize the highest-impact violations automatically.' },
        { title: 'Enforce', body: 'Automated takedowns with direct integrations to major platforms.' },
      ],
      metrics: [],
    },
    {
      id: `slide-${Date.now()}-5`,
      templateType: 'social-proof',
      title: '',
      eyebrow: '',
      bodyText: '',
      bullets: [],
      speakerNotes: 'Share this customer story to build credibility.',
      stat: '', statCaption: '',
      quote: '"Red Points helped us remove over 1 million infringing listings in our first year, recovering an estimated $50M in revenue."',
      attribution: '— Sarah Chen, VP Brand Protection at GlobalCo',
      columns: [], metrics: [],
    },
    {
      id: `slide-${Date.now()}-6`,
      templateType: 'roi-business-value',
      title: 'Proven Business Impact',
      eyebrow: 'RESULTS',
      bodyText: '',
      bullets: [],
      speakerNotes: 'Lead with the numbers — these are real customer averages.',
      stat: '', statCaption: '', quote: '', attribution: '', columns: [],
      metrics: [
        { value: '10x', label: 'ROI in year one' },
        { value: '85%', label: 'Reduction in counterfeit listings' },
        { value: '< 24h', label: 'Average takedown time' },
      ],
    },
    {
      id: `slide-${Date.now()}-7`,
      templateType: 'next-steps-cta',
      title: 'Ready to Protect Your Brand?',
      eyebrow: 'NEXT STEPS',
      bodyText: 'Our team will guide you through every step of implementation.',
      bullets: ['Schedule a personalized platform demo', 'Review your brand protection audit', 'Start your pilot program'],
      speakerNotes: 'Drive toward the next meeting and action items.',
      stat: '', statCaption: '', quote: '', attribution: '', columns: [], metrics: [],
    },
    {
      id: `slide-${Date.now()}-8`,
      templateType: 'thank-you',
      title: 'Thank You',
      eyebrow: '',
      bodyText: 'sales@redpoints.com | redpoints.com',
      bullets: [],
      speakerNotes: 'Thank the audience and open for questions.',
      stat: '', statCaption: '', quote: '', attribution: '', columns: [], metrics: [],
    },
  ];
}
