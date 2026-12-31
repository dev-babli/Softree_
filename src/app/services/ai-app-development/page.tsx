import React from 'react';
import type { Metadata } from 'next';
import NavigationClient from '@/components/sections/navigation-client';
import AIAppDevelopmentHero from './components/AIAppDevelopmentHero';
import TrustedBrandsMarquee from '@/app/services/offshore-power-platform-development/trust';
import AIAppDevelopmentServices from './components/AIAppDevelopmentServices';
import AIAppDevelopmentProcess from './components/AIAppDevelopmentProcess';
import AIAppDevelopmentIntegrations from './components/AIAppDevelopmentIntegrations';
import AIAppDevelopmentTechnologyStack from './components/AIAppDevelopmentTechnologyStack';
import AIAppDevelopmentCaseStudies, {
  type SanityCaseStudyItem,
} from './components/AIAppDevelopmentCaseStudies';
import AIAppDevelopmentWhyChoose from './components/AIAppDevelopmentWhyChoose';
import AIAppDevelopmentEnterpriseCarousel from './components/AIAppDevelopmentEnterpriseCarousel';
import AIAppDevelopmentEngagementModels from './components/AIAppDevelopmentEngagementModels';
import AIAppDevelopmentFAQ from './components/AIAppDevelopmentFAQ';
import TrustRecognitionSection from '@/components/homepage-light/TrustRecognitionSection';
import ClutchRiskFreeTrialSection from '@/components/sections/ClutchRiskFreeTrialSection';
import LightContactSection from '@/components/homepage-light/LightContactSection';
import Footer from '@/components/sections/footer';
import { applyPageOg } from '@/lib/site-metadata';
import { cmsCdnClient as client } from '@/cms/lib/client';

const CASE_STUDY_SLUGS = [
  'ai-cold-chain-shipment-monitoring-agent',
  'clinical-trial-recruitment-eligibility-agent',
  'healthcare-regression-testing-medsynq-nexus',
  'ai-logistics-control-tower-shipment-exception-management',
  'ai-voice-assistant-logistics-operations-agent',
];

function extractText(value: unknown): string {
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) {
    return value
      .map((block) => {
        if (typeof block === 'string') return block;
        if (block && typeof block === 'object' && 'children' in block) {
          const children = (block as { children?: Array<{ text?: string }> }).children;
          return Array.isArray(children) ? children.map((c) => c.text ?? '').join('') : '';
        }
        return '';
      })
      .filter(Boolean)
      .join(' ')
      .trim();
  }
  return '';
}

function extractCardsText(value: unknown): string {
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (typeof item === 'string') return item;
        if (item && typeof item === 'object') {
          const obj = item as {
            title?: string;
            label?: string;
            value?: string;
            description?: string;
            children?: Array<{ text?: string }>;
          };
          if (obj.children) {
            return obj.children.map((c) => c.text ?? '').join('');
          }
          if (obj.value && obj.label) {
            return `${obj.value} ${obj.label}`;
          }
          return obj.description || obj.title || obj.label || '';
        }
        return '';
      })
      .filter(Boolean)
      .slice(0, 2)
      .join(' ')
      .trim();
  }
  return '';
}

function extractFromComposer(
  sections: unknown,
  keywords: string[]
): string {
  if (!Array.isArray(sections)) return '';
  for (const sec of sections) {
    if (!sec || typeof sec !== 'object') continue;
    const s = sec as Record<string, unknown>;
    const hay = `${s._type ?? ''} ${s.eyebrow ?? ''} ${s.heading ?? ''} ${s.title ?? ''}`.toLowerCase();
    if (!keywords.some((kw) => hay.includes(kw))) continue;

    // Try direct text fields first
    const direct =
      extractText(s.description) ||
      extractText(s.body) ||
      extractText(s.subheading) ||
      extractText(s.summary) ||
      extractText(s.content);
    if (direct) return direct;

    // Try items / cards / metrics arrays
    const arr =
      extractCardsText(s.items) ||
      extractCardsText(s.cards) ||
      extractCardsText(s.metrics) ||
      extractCardsText(s.results) ||
      extractCardsText(s.points);
    if (arr) return arr;
  }
  return '';
}

const CASE_STUDY_DETAILS: Record<
  string,
  {
    title: string;
    challenge: string;
    solution: string;
    impact: string;
  }
> = {
  'ai-cold-chain-shipment-monitoring-agent': {
    title: 'AI Cold Chain Shipment Monitoring Agent',
    challenge:
      'Temperature excursions across cold-chain shipments were detected too late, creating avoidable cargo spoilage risks and compliance challenges.',
    solution:
      'Implemented an event-driven AI monitoring agent that processes live IoT sensor data, detects anomalies, and triggers automated alerts and escalation workflows.',
    impact:
      'Enabled 24/7 shipment telemetry monitoring and reported a 45% reduction in shipment spoilage risk.',
  },
  'clinical-trial-recruitment-eligibility-agent': {
    title: 'Clinical Trial Recruitment & Patient Eligibility Screening',
    challenge:
      'Research teams spent considerable time manually comparing patient records against clinical trial eligibility criteria, making participant screening slower and more administratively demanding.',
    solution:
      'Developed an AI-powered eligibility agent using Amazon Bedrock, AgentCore, RAG, and Amazon Textract to analyze authorized patient records, identify potential matches, and generate evidence-linked screening summaries.',
    impact:
      'Target outcomes include 90% screening accuracy, 80% reduction in screening time, and 35% reduction in manual screening effort. These are proposed pilot targets, not measured results.',
  },
  'healthcare-regression-testing-medsynq-nexus': {
    title: 'Healthcare Regression Testing with MedSynq Nexus',
    challenge:
      'Complex healthcare applications required extensive regression testing. Manual test selection and limited visibility into application dependencies increased release validation time and regression risks.',
    solution:
      'Developed MedSynq Nexus, an AI-assisted regression-testing solution that analyzes code changes, maps application dependencies, prioritizes relevant tests, and supports automated test execution.',
    impact:
      'Targets up to 60% shorter regression cycles, 85% automated regression coverage, and 40% less manual test-selection effort. These are proposed pilot targets, not verified customer results.',
  },
  'ai-logistics-control-tower-shipment-exception-management': {
    title: 'AI Logistics Control Tower for Shipment Exception Management',
    challenge:
      'Manual shipment monitoring, delayed exception detection, repetitive investigations, and manual escalation made it difficult for logistics teams to manage delivery disruptions efficiently.',
    solution:
      'Developed an AI-powered logistics control tower using Amazon Bedrock, AgentCore, and RAG, with specialized agents for shipment monitoring, exception detection, investigation, and resolution coordination.',
    impact:
      'Target outcomes include 40% less monitoring effort, 35% faster exception identification, and 30% faster operational escalation.',
  },
  'ai-voice-assistant-logistics-operations-agent': {
    title: 'AI Voice Assistant for Logistics Operations',
    challenge:
      'Logistics teams relied on manual searches across shipment tracking platforms and internal systems to retrieve shipment status, estimated arrival times, and carrier updates, slowing operational coordination.',
    solution:
      'Designed a voice-enabled AI logistics agent using Amazon Nova 2 Sonic, Amazon Bedrock, and AgentCore to retrieve shipment information, identify delays, support authorized operational actions, and escalate complex issues to human teams.',
    impact:
      'Target outcomes include up to 35% fewer shipment-status enquiries, 30% faster shipment information retrieval, and 30% faster identification of delayed shipments.',
  },
};

async function getAICaseStudies(): Promise<SanityCaseStudyItem[]> {
  try {
    const raw = await client.fetch<Array<Record<string, unknown>>>(
      `*[_type == "caseStudy" && slug.current in $slugs && !(_id in path("drafts.**"))]{
        title,
        "slug": slug.current,
        location,
        region,
        excerpt,
        summary,
        "image": coalesce(mainImage.asset->url, mainImageUrl, image.asset->url, coverImage.asset->url, heroImage.asset->url, thumbnail.asset->url)
      }`,
      { slugs: CASE_STUDY_SLUGS }
    );

    const bySlug = new Map(
      (raw || [])
        .filter((item) => typeof item?.slug === 'string')
        .map((item) => [item.slug as string, item])
    );

    return CASE_STUDY_SLUGS.map((slug) => {
      const doc = bySlug.get(slug);
      const detail = CASE_STUDY_DETAILS[slug];
      return {
        title: (typeof doc?.title === 'string' && doc.title) || detail.title,
        slug,
        clientCountry:
          (typeof doc?.location === 'string' && doc.location) ||
          (typeof doc?.region === 'string' && doc.region) ||
          '',
        summary: extractText(doc?.excerpt) || extractText(doc?.summary) || detail.challenge,
        challenge: detail.challenge,
        solution: detail.solution,
        impact: detail.impact,
        image: typeof doc?.image === 'string' ? doc.image : '',
        href: `https://www.softreetechnology.com/case-studies/${slug}`,
      };
    });
  } catch {
    return CASE_STUDY_SLUGS.map((slug) => {
      const detail = CASE_STUDY_DETAILS[slug];
      return {
        title: detail.title,
        slug,
        clientCountry: '',
        summary: detail.challenge,
        challenge: detail.challenge,
        solution: detail.solution,
        impact: detail.impact,
        image: '',
        href: `https://www.softreetechnology.com/case-studies/${slug}`,
      };
    });
  }
}

export const metadata: Metadata = applyPageOg('/services/ai-app-development', {
  title: {
    absolute: 'AI App Development Company | Custom AI Solutions – Softree',
  },
  description:
    'Softree builds custom AI applications with generative AI, LLMs, AI agents, RAG, and intelligent automation for businesses. Accelerate your AI initiatives.',
  keywords: [
    'AI App Development',
    'AI Application Development Company',
    'AI App Development Services',
    'AI App Development Company',
    'AI Application Development Services',
    'Custom AI App Development',
    'AI App Development Solutions',
    'Enterprise AI Application Development',
    'AI Mobile App Development',
    'AI App Developers',
    'AI Integration Services',
    'LLM Application Development',
    'Generative AI App Development',
    'AI Agent App Development',
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.softreetechnology.com/services/ai-app-development',
  },
  openGraph: {
    title: 'AI App Development Company | Custom AI Solutions – Softree',
    description:
      'Softree builds custom AI applications with generative AI, LLMs, AI agents, RAG, and intelligent automation for businesses. Accelerate your AI initiatives.',
    url: 'https://www.softreetechnology.com/services/ai-app-development',
    siteName: 'Softree Technology',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI App Development Company | Custom AI Solutions – Softree',
    description:
      'Softree builds custom AI applications with generative AI, LLMs, AI agents, RAG, and intelligent automation for businesses. Accelerate your AI initiatives.',
  },
});

export default async function AIAppDevelopmentPage() {
  const caseStudies = await getAICaseStudies();

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'AI App Development Services',
      description:
        'Softree builds custom AI applications with generative AI, LLMs, AI agents, RAG, and intelligent automation for businesses. Accelerate your AI initiatives.',
      provider: {
        '@type': 'Organization',
        name: 'Softree Technology',
        url: 'https://www.softreetechnology.com',
      },
      url: 'https://www.softreetechnology.com/services/ai-app-development',
      serviceType: 'AI App Development',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.softreetechnology.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'AI Development Services',
          item: 'https://www.softreetechnology.com/services/ai-development-services',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'AI App Development',
          item: 'https://www.softreetechnology.com/services/ai-app-development',
        },
      ],
    },
  ];

  return (
    <main className="min-h-screen w-full bg-fixed bg-gradient-to-b from-zinc-50 via-white to-zinc-50 font-sans text-base text-[#0A0F3C] antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NavigationClient />
      <AIAppDevelopmentHero />
      <TrustedBrandsMarquee />
      <AIAppDevelopmentServices />
      <AIAppDevelopmentIntegrations />
      <AIAppDevelopmentProcess />

      <AIAppDevelopmentTechnologyStack />
      <AIAppDevelopmentCaseStudies caseStudies={caseStudies} />
      <AIAppDevelopmentWhyChoose />
      <AIAppDevelopmentEnterpriseCarousel />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 md:px-8 lg:px-12">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <AIAppDevelopmentEngagementModels />
      <AIAppDevelopmentFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
