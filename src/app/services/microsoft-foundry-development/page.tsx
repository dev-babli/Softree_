import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { applyPageOg } from "@/lib/site-metadata";
import NavigationClient from "@/components/sections/navigation-client";
import MicrosoftFoundryHero from "./components/MicrosoftFoundryHero";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import MicrosoftFoundryReadinessBanner from "./components/MicrosoftFoundryReadinessBanner";
import { MicrosoftFoundryServicesSection } from "./components/MicrosoftFoundryServicesSection";
import { MicrosoftFoundryStickyScroll } from "./components/MicrosoftFoundryStickyScroll";
import { MicrosoftFoundrySuccessStories } from "./components/MicrosoftFoundrySuccessStories";
import { MicrosoftFoundryTechnologyStack } from "./components/MicrosoftFoundryTechnologyStack";
import MicrosoftFoundryWhyChooseWithTestimonials from "./components/MicrosoftFoundryWhyChooseWithTestimonials";
import MicrosoftFoundryFAQ from "./components/MicrosoftFoundryFAQ";
import Footer from "@/components/sections/footer";
import { faqs } from "./data/faqs";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

const LightContactSection = dynamic(
  () => import("@/components/homepage-light/LightContactSection"),
  { ssr: true }
);

export const metadata: Metadata = applyPageOg(
  "/services/microsoft-foundry-development",
  {
    title: {
      absolute: "Microsoft Foundry Development Services | Softree Technology",
    },
    description:
      "Build enterprise AI agents and applications with Microsoft Foundry. Softree Technology delivers agent development, enterprise integrations, evaluation and secure deployment.",
    keywords: [
      // Primary keyword
      "Microsoft Foundry Development Services",

      // Supporting keywords
      "Microsoft Foundry Consulting Services",
      "Microsoft Foundry Implementation Services",
      "Microsoft Foundry AI Agent Development",
      "Foundry Agent Service Development",
      "Enterprise AI Agent Development",
      "Microsoft Foundry Integration Services",
      "Azure AI Foundry Development Partner",
      "Microsoft Foundry Enterprise Solutions",
      "Multi-Agent AI Development",
      "Microsoft Foundry Application Development",
      "AI Agent Orchestration Services",
      "Enterprise AI Agent Integration",
      "Microsoft Foundry Security and Governance",
      "AI Agent Evaluation and Monitoring",
      "Microsoft Foundry Deployment Services",
      "MCP Server Integration for AI Agents",
    ],
    alternates: {
      canonical:
        "https://www.softreetechnology.com/services/microsoft-foundry-development/",
    },
    openGraph: {
      title: "Microsoft Foundry Development Services | Softree Technology",
      description:
        "Build enterprise AI agents and applications with Microsoft Foundry. Softree Technology delivers agent development, enterprise integrations, evaluation and secure deployment.",
      url: "https://www.softreetechnology.com/services/microsoft-foundry-development/",
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Microsoft Foundry Development Services | Softree Technology",
      description:
        "Build enterprise AI agents and applications with Microsoft Foundry. Softree Technology delivers agent development, enterprise integrations, evaluation and secure deployment.",
    },
  }
);

export default function MicrosoftFoundryDevelopmentPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.softreetechnology.com/#organization",
        name: "Softree Technology",
        url: "https://www.softreetechnology.com",
        logo: {
          "@type": "ImageObject",
          url: "https://www.softreetechnology.com/logo/Softree-Technology-Final-Logo.png",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id":
          "https://www.softreetechnology.com/services/microsoft-foundry-development/#breadcrumb",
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
            name: "Microsoft Foundry Development",
            item: "https://www.softreetechnology.com/services/microsoft-foundry-development/",
          },
        ],
      },
      {
        "@type": "Service",
        "@id":
          "https://www.softreetechnology.com/services/microsoft-foundry-development/#service",
        name: "Microsoft Foundry Development Services",
        serviceType:
          "Microsoft Foundry Implementation, AI Agent Development & Integration",
        provider: {
          "@id": "https://www.softreetechnology.com/#organization",
        },
        description:
          "Build enterprise AI agents and applications with Microsoft Foundry. Softree Technology delivers Foundry Agent Service implementation, multi-agent orchestration, MCP and API integrations, evaluation, tracing, and secure deployment.",
        areaServed: "Worldwide",
        url: "https://www.softreetechnology.com/services/microsoft-foundry-development/",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Microsoft Foundry Development Capabilities",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Microsoft Foundry Platform Implementation & Foundry Agent Service Setup",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Enterprise AI Agent Development & Multi-Agent Workflow Orchestration",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Model Context Protocol (MCP), REST API & Enterprise Data Integration",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Agent Evaluation, Execution Tracing & Monitoring",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Microsoft Entra ID Security, RBAC & AI Governance",
              },
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id":
          "https://www.softreetechnology.com/services/microsoft-foundry-development/#faq",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <main className="relative min-h-screen bg-white selection:bg-orange-500 selection:text-white overflow-x-clip">
      {/* Centralized JSON-LD Structured Data Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <NavigationClient />

      <MicrosoftFoundryHero />

      <TrustedBrandsMarquee />

      <MicrosoftFoundryReadinessBanner />

      <MicrosoftFoundryServicesSection />

      <MicrosoftFoundryStickyScroll />

      <MicrosoftFoundrySuccessStories />

      <MicrosoftFoundryTechnologyStack />

      <MicrosoftFoundryWhyChooseWithTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>

      <MicrosoftFoundryFAQ />

      <LightContactSection />

      <Footer />
    </main>
  );
}
