import React from 'react';
import type { Metadata } from "next";
import Head from "next/head";
import { EnterpriseRAGHero } from './components/EnterpriseRAGHero';
import AIReadinessBanner from './components/AIReadinessBanner';
import { RAGServices } from './components/RAGServices';
import RAGWhoDoWeServeSection from './components/RAGWhoDoWeServeSection';
import NavigationClient from '@/components/sections/navigation-client';
import dynamic from 'next/dynamic';

const RAGStickyScroll = dynamic(() => import('./components/RAGStickyScroll').then(mod => mod.RAGStickyScroll), { ssr: true });
const RAGCaseStudies = dynamic(() => import('./components/RAGCaseStudies'), { ssr: true });
const RAGTechnologyStack = dynamic(() => import('./components/RAGTechnologyStack'), { ssr: true });
const RAGOffshoreEngineeringSection = dynamic(() => import('./components/RAGOffshoreEngineeringSection'), { ssr: true });
const RAGHowWeWork = dynamic(() => import('./components/RAGHowWeWork').then(mod => mod.RAGHowWeWork), { ssr: true });
const WhyChooseWithTestimonials = dynamic(() => import('./components/WhyChooseWithTestimonials'), { ssr: true });
const LightFAQExact = dynamic(() => import('./components/FAQ'), { ssr: true });
const LightContactSection = dynamic(() => import('@/components/homepage-light/LightContactSection'), { ssr: true });
const Footer = dynamic(() => import('@/components/sections/footer'), { ssr: true });
import TrustedBrandsMarquee from '@/app/services/offshore-power-platform-development/trust';

import { applyPageOg } from "@/lib/site-metadata";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection"
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection"

export const metadata: Metadata = applyPageOg("/services/enterprise-rag-development", {
  title: "Enterprise RAG Development Services | Offshore RAG Partner",

  description:
    "Build secure, production-ready RAG solutions with Softree’s offshore engineering team. Connect enterprise data, vector search, LLMs, and knowledge sources.",

  keywords: [
    // Primary Keyword
    "RAG Development Services",

    // Secondary Keywords
    "RAG Solutions",
    "RAG Services",
    "Enterprise RAG Development Services",
    "Enterprise RAG Development",
    "RAG Development Company",
    "Custom RAG Development",
    "RAG Application Development",
    "Enterprise RAG Solutions",
    "RAG Architecture",
    "RAG Consulting Services",
    "Enterprise Knowledge Retrieval",
    "RAG LLM Integration",
    "Vector Search",
    "Hybrid Search",
    "RAG Security",
    "RAG Evaluation",
    "Azure RAG Development",
    "Azure OpenAI RAG",
    "Azure AI Search RAG",
    "Offshore RAG Development",
    "Offshore RAG Developers",
    "Dedicated RAG Engineering Team",
    "White-Label RAG Development",
  ],

  alternates: {
    canonical:
      "https://www.softreetechnology.com/services/enterprise-rag-development",
  },

  openGraph: {
    title: "Enterprise RAG Development Services | Offshore RAG Partner | Softree Technology",
    description:
      "Build secure, production-ready RAG solutions with Softree’s offshore engineering team for enterprise data, intelligent retrieval, and LLM integration.",
    url: "https://www.softreetechnology.com/services/enterprise-rag-development",
    type: "website",
  },
});

export default function EnterpriseRAGDevelopmentPage() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-b from-zinc-50 via-white to-zinc-50 font-sans text-base text-[#0A0A1A] antialiased">
      <link rel="preload" href="/scene.splinecode" as="fetch" crossOrigin="anonymous" />
      <link rel="modulepreload" href="https://unpkg.com/@splinetool/viewer@1.9.59/build/spline-viewer.js" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              "name": "Enterprise RAG Development Services",
              "description": "Build secure, production-ready RAG solutions with Softree’s offshore engineering team. Connect enterprise data, vector search, LLMs, and knowledge sources.",
              "provider": {
                "@type": "Organization",
                "name": "Softree Technology",
                "url": "https://www.softreetechnology.com"
              },
              "url": "https://www.softreetechnology.com/services/enterprise-rag-development",
              "serviceType": "AI Development Services"
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://www.softreetechnology.com"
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
                  "name": "Enterprise RAG Development Services",
                  "item": "https://www.softreetechnology.com/services/enterprise-rag-development"
                }
              ]
            }
          ])
        }}
      />
      <NavigationClient />
      <EnterpriseRAGHero />
      <TrustedBrandsMarquee />
      <AIReadinessBanner />
      <RAGServices />
      {/* <RAGWhoDoWeServeSection className="bg-white" /> */}
      <RAGStickyScroll />
      <RAGCaseStudies />
      <RAGTechnologyStack />
      {/* <RAGOffshoreEngineeringSection /> */}
      {/* <RAGHowWeWork /> */}
      <WhyChooseWithTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <LightFAQExact />
      <LightContactSection />
      <Footer />
    </main>
  );
}
