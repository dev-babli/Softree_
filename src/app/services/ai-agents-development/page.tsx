import React from 'react';
import type { Metadata } from 'next';
import { Hero } from './components/Hero';

import AIAgentsFAQ from './components/AIAgentsFAQ';
import NavigationClient from '@/components/sections/navigation-client';
import LightContactSection from '@/components/homepage-light/LightContactSection';
import Footer from '@/components/sections/footer';
import WhyChooseWithTestimonials from './components/why';
import TrustedBrandsMarquee from '@/app/services/offshore-power-platform-development/trust';
import AIAgentsAIReadinessBanner from './components/AIAgentsAIReadinessBanner';
import { AIAgentsServices } from './components/AIAgentsServices';
import { AIAgentsStickyScroll } from './components/AIAgentsStickyScroll';
import AIAgentsSuccessStories from './components/AIAgentsSuccessStories';
import AIAgentsTechnologyStack from './components/AIAgentsTechnologyStack';
import { applyPageOg } from '@/lib/site-metadata';
import TrustRecognitionSection from '@/components/homepage-light/TrustRecognitionSection';
import ClutchRiskFreeTrialSection from '@/components/sections/ClutchRiskFreeTrialSection';

export const metadata: Metadata = applyPageOg('/services/ai-agents-development', {
  title: {
    absolute: 'AI Agent Development Services | Softree Technology',
  },
  description:
    'Build custom AI agents for enterprise workflows with Softree Technology. Explore LLM integration, RAG, business application connectivity, and AI engineering services.',
  keywords: [
    // Primary Keyword
    'AI Agent Development Services',

    // Secondary Keywords
    'AI Agent Development',
    'AI Agent Development Company',
    'Custom AI Agent Development',
    'Enterprise AI Agents',
    'Agentic AI Development Services',
    'Enterprise AI Agent Development',
    'AI Workflow Automation Services',
    'Autonomous AI Agents',
    'Offshore AI Agent Development',
    'Dedicated AI Agent Developers',
    'Tool Calling AI Agents',
    'Multi-Step AI Workflows',
    'RAG Knowledge Integration',
    'Enterprise System Integration',
    'AI Agent Orchestration',
    'LangChain Agent Development',
    'LangGraph Agent Development',
    'CrewAI Multi-Agent Development',
    'Azure OpenAI Agents',
    'Amazon Bedrock Agents',
    'Secure AI Agent Deployment',
    'Human in the Loop AI Governance',
    'White-Label AI Agent Engineering',
  ],
  alternates: {
    canonical: 'https://www.softreetechnology.com/services/ai-agents-development',
  },
  openGraph: {
    title: 'AI Agent Development Services | Softree Technology',
    description:
      'Build custom AI agents for enterprise workflows with Softree Technology. Explore LLM integration, RAG, business application connectivity, and AI engineering services.',
    url: 'https://www.softreetechnology.com/services/ai-agents-development',
    siteName: 'Softree Technology',
    type: 'website',
  },
});

export default function AIAgentsDevelopmentPage() {
  return (
    <main className="min-h-screen w-full bg-fixed bg-gradient-to-b from-zinc-50 via-white to-zinc-50 font-sans text-base text-[#0A0F3C] antialiased">
      <link rel="preload" href="/scene.splinecode" as="fetch" crossOrigin="anonymous" />
      <link rel="modulepreload" href="https://unpkg.com/@splinetool/viewer@1.9.59/build/spline-viewer.js" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              "name": "AI Agent Development Services",
              "description":
                "Build custom AI agents for enterprise workflows with Softree Technology. Explore LLM integration, RAG, business application connectivity, and AI engineering services.",
              "provider": {
                "@type": "Organization",
                "name": "Softree Technology",
                "url": "https://www.softreetechnology.com",
              },
              "url": "https://www.softreetechnology.com/services/ai-agents-development",
              "serviceType": "AI Agent Development Services",
            },
            {
              "@context": "https://schema.org",
              "@type": "VideoObject",
              "name": "Enterprise AI Agent Architecture & Workflow Automation",
              "description":
                "Explore enterprise-ready AI agents built by Softree Technology for intelligent workflow automation, RAG knowledge integration, and multi-step business logic execution.",
              "thumbnailUrl": [
                "https://www.softreetechnology.com/ai-development-service-video/ai-agent-video-poster.webp"
              ],
              "uploadDate": "2025-01-15T08:00:00+00:00",
              "contentUrl": "https://www.softreetechnology.com/ai-development-service-video/ai-agent-video.mp4",
              "embedUrl": "https://www.softreetechnology.com/services/ai-agents-development",
              "publisher": {
                "@type": "Organization",
                "name": "Softree Technology",
                "logo": {
                  "@type": "ImageObject",
                  "url": "https://www.softreetechnology.com/logo/logo.png"
                }
              }
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://www.softreetechnology.com",
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "AI Development Services",
                  "item": "https://www.softreetechnology.com/services/ai-development-services",
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": "AI Agent Development Services",
                  "item": "https://www.softreetechnology.com/services/ai-agents-development",
                },
              ],
            },
          ]),
        }}
      />
      <NavigationClient />
      <Hero />
      <TrustedBrandsMarquee />
      <AIAgentsAIReadinessBanner />
      <AIAgentsServices />
      <AIAgentsStickyScroll />
      <AIAgentsSuccessStories />
      <AIAgentsTechnologyStack />
      <WhyChooseWithTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <AIAgentsFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}

