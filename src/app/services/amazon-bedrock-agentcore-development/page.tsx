import { applyPageOg } from "@/lib/site-metadata";
import React from 'react';
import { Metadata } from 'next';
import NavigationClient from '@/components/sections/navigation-client';
import Footer from '@/components/sections/footer';
import AmazonBedrockHero from './components/AmazonBedrockHero';
import WhyAgentCoreSlider from './components/WhyAgentCoreSlider';
import AgentCoreSystems from "./components/AgentCoreSystems";
import WhyChooseWithTestimonials from "./components/WhyChooseWithTestimonials";
import AgentCoreFAQ from "./components/AgentCoreFAQ";
import AgentCoreFeaturedUseCase from "./components/AgentCoreFeaturedUseCase";
import TrustedBrandsMarquee from './components/trust';
import AmazonBedrockAgentCoreArc from './components/AmazonBedrockAgentCoreArc';
import AgentCoreBuildCapabilities from './components/AgentCoreBuildCapabilities';
import dynamic from 'next/dynamic';
import TrustRecognitionSection from '@/components/homepage-light/TrustRecognitionSection';
import ClutchRiskFreeTrialSection from '@/components/sections/ClutchRiskFreeTrialSection';

const LightContactSection = dynamic(() => import('@/components/homepage-light/LightContactSection'), { ssr: true });
const AgentCoreCapabilities = dynamic(() => import('./components/AgentCoreCapabilities'), { ssr: true });
const AgentCoreSuccessStories = dynamic(() => import('./components/AgentCoreSuccessStories'), { ssr: true });
const PAGE_URL = 'https://www.softreetechnology.com/services/amazon-bedrock-agentcore-development';
const SITE_URL = 'https://www.softreetechnology.com';

export const metadata: Metadata = applyPageOg("/services/amazon-bedrock-agentcore-development", {
  title: {
    absolute: "Amazon Bedrock Agent Development | Softree",
  },
  description:
    "Enterprise Amazon Bedrock agent development services. Build generative AI applications, Claude integrations, knowledge bases, and autonomous cloud agents.",
  keywords: [
    "Amazon Bedrock AgentCore development services",
    "Amazon Bedrock AgentCore development",
    "Amazon Bedrock AgentCore",
    "Amazon Bedrock AgentCore Runtime",
    "Amazon Bedrock AgentCore Gateway",
    "Amazon Bedrock AgentCore Memory",
    "Amazon Bedrock AgentCore SDK",
    "Amazon Bedrock AgentCore Workshop",
    "Amazon Bedrock AgentCore documentation",
    "Amazon Bedrock",
    "Amazon Bedrock agents",
    "Amazon Bedrock AI",
    "Amazon Bedrock API",
    "Amazon Bedrock models",
    "Amazon Bedrock services",
    "Amazon Bedrock knowledge base",
    "Amazon Bedrock pricing",
    "AWS AI agent development services",
    "AI agent development company",
    "Amazon Bedrock development services",
    "AWS generative AI development services",
    "Enterprise AI agent development",
  ],
  alternates: {
    canonical: "https://www.softreetechnology.com/services/amazon-bedrock-agentcore-development",
  },
  openGraph: {
    title: "Amazon Bedrock Agent Development | Softree",
    description:
      "Enterprise Amazon Bedrock agent development services. Build generative AI applications, Claude integrations, knowledge bases, and autonomous cloud agents.",
    url: "https://www.softreetechnology.com/services/amazon-bedrock-agentcore-development",
    siteName: "Softree Technology",
    type: "website",
  },
});

export default function AmazonBedrockAgentCoreDevelopmentPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 selection:bg-orange-500 selection:text-white overflow-x-clip">
      <NavigationClient />
      <AmazonBedrockHero />
      <TrustedBrandsMarquee />
      <AgentCoreBuildCapabilities />
      <AmazonBedrockAgentCoreArc />
      <WhyAgentCoreSlider />

      <AgentCoreCapabilities />
      <AgentCoreSuccessStories />

      <AgentCoreSystems />
      {/* <AgentCoreFeaturedUseCase /> */}

      <WhyChooseWithTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <AgentCoreFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
