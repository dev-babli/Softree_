import type { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import HireAIDeveloperHero from "./components/HireAIDeveloperHero";
import HireAIDeveloperAIReadinessBanner from "./components/HireAIDeveloperAIReadinessBanner";
import HireAIDeveloperStickyScroll from "./components/HireAIDeveloperStickyScroll";
import HireAIDeveloperCaseStudies from "./components/HireAIDeveloperCaseStudies";
import HireAIDeveloperClientLogos from "./components/HireAIDeveloperClientLogos";
import HireAIDeveloperTestimonials from "./components/HireAIDeveloperTestimonials";
import HireAIDeveloperEngagementModels from "./components/HireAIDeveloperEngagementModels";
import HireAIDeveloperProcess from "./components/HireAIDeveloperProcess";
import HireAIDeveloperFAQ from "./components/HireAIDeveloperFAQ";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import { applyPageOg } from "@/lib/site-metadata";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = applyPageOg(
  "/services/hire-ai-developer",
  {
    title: {
      absolute: "Hire Offshore AI Developers | Softree Technology",
    },
    description:
      "Hire offshore AI developers from Softree to build LLM apps, RAG pipelines, AI agents, machine learning models, and intelligent automation with ease.",
    keywords: [
      // Primary Keyword
      "Hire AI Developer",

      // High-Intent Hiring & Offshore Keywords (Google Keyword Planner)
      "Hire AI Developers",
      "Offshore AI Developers",
      "Dedicated AI Developers",
      "Hire Offshore AI Developer",
      "AI Development Services",
      "Offshore AI Engineering Team",
      "Remote AI Engineers",
      "Custom AI App Development",
      "White-Label AI Development",

      // Generative AI, LLM & ML Keywords
      "Hire Generative AI Developers",
      "Hire LLM Developers",
      "Hire Machine Learning Engineers",
      "AI Agent Developers for Hire",
      "RAG Pipeline Development Services",
      "LangChain and LangGraph Developers",
      "Python AI Developers for Hire",
      "Azure OpenAI & AWS Bedrock Developers",
    ],
    openGraph: {
      title: "Hire Offshore AI Developers | Softree Technology",
      description:
        "Hire offshore AI developers from Softree to build LLM apps, RAG pipelines, AI agents, machine learning models, and intelligent automation with ease.",
      url: "https://www.softreetechnology.com/services/hire-ai-developer",
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Hire Offshore AI Developers | Softree Technology",
      description:
        "Hire offshore AI developers from Softree to build LLM apps, RAG pipelines, AI agents, machine learning models, and intelligent automation with ease.",
    },
    alternates: {
      canonical:
        "https://www.softreetechnology.com/services/hire-ai-developer",
    },
  },
  "Softree Technology"
);

export default function HireAIDeveloperPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.softreetechnology.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: "https://www.softreetechnology.com/services",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Hire AI Developer",
            item: "https://www.softreetechnology.com/services/hire-ai-developer",
          },
        ],
      },
      {
        "@type": "Service",
        name: "Hire Offshore AI Developers",
        description:
          "Hire offshore AI developers from Softree to build LLM apps, RAG pipelines, AI agents, machine learning models, and intelligent automation.",
        provider: {
          "@type": "Organization",
          name: "Softree Technology",
          url: "https://www.softreetechnology.com",
        },
        serviceType: "Offshore AI & Machine Learning Development",
        areaServed: "Worldwide",
      },
    ],
  };

  return (
    <main className="relative min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <NavigationClient />
      <HireAIDeveloperHero />
      <HireAIDeveloperAIReadinessBanner />
      <HireAIDeveloperStickyScroll />
      <HireAIDeveloperCaseStudies />
      <HireAIDeveloperClientLogos />
      <HireAIDeveloperTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <HireAIDeveloperEngagementModels />
      <HireAIDeveloperProcess />
      <HireAIDeveloperFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
