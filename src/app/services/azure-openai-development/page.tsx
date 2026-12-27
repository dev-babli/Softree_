import type { Metadata } from "next";
import { applyPageOg } from "@/lib/site-metadata";
import dynamic from "next/dynamic";
import NavigationClient from "@/components/sections/navigation-client";
import AzureOpenAIHero2 from "./components/AzureOpenAIHero2";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import AzureOpenAIReadinessBanner from "./components/AzureOpenAIReadinessBanner";
import { AzureOpenAIServicesSection } from "./components/AzureOpenAIServicesSection";
import AzureOpenAIWhoDoWeServeSection from "./components/AzureOpenAIWhoDoWeServeSection";
import { AzureOpenAIStickyScroll } from "./components/AzureOpenAIStickyScroll";
import { AzureOpenAISuccessStories } from "./components/AzureOpenAISuccessStories";
import { AzureOpenAITechnologyStack } from "./components/AzureOpenAITechnologyStack";
import { AzureOpenAIOffshoreEngineeringSection } from "./components/AzureOpenAIOffshoreEngineeringSection";
import { AzureOpenAIHowWeWork } from "./components/AzureOpenAIHowWeWork";
import AzureOpenAIWhyChooseWithTestimonials from "./components/AzureOpenAIWhyChooseWithTestimonials";
import AzureOpenAIFAQNew from "./components/AzureOpenAIFAQNew";
import AzureOpenAIRelatedServicesNew from "./components/AzureOpenAIRelatedServicesNew";
import Footer from "@/components/sections/footer";
import { faqs } from "./data/faqs";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

const LightContactSection = dynamic(
  () => import("@/components/homepage-light/LightContactSection"),
  { ssr: true }
);

export const metadata: Metadata = applyPageOg(
  "/services/azure-openai-development",
  {
    title: "Azure OpenAI Development Services | Offshore GPT-4o, RAG & Copilot Engineers | Softree",
    description:
      "Hire Softree's offshore Azure OpenAI development team to build GPT-4o applications, RAG pipelines with Azure AI Search, Microsoft Copilot extensions, and governed AI Foundry deployments — all inside your own Azure subscription.",
    keywords: [
      // Primary keyword
      "Azure OpenAI Development Services",

      // Secondary keywords
      "Azure OpenAI Services",
      "Azure OpenAI Development",
      "Azure OpenAI Solutions",
      "Azure OpenAI Consulting Services",
      "Azure OpenAI Integration Services",
      "Hire Azure OpenAI Developers",
      "Offshore Azure OpenAI Developers",
      "Azure AI Foundry Development",
      "Azure AI Search RAG Development",
      "Azure OpenAI RAG Development",
      "GPT Application Development",
      "Enterprise Azure OpenAI Solutions",
      "Microsoft Copilot Development Services",
      "Azure OpenAI API Integration",
      "RAG Pipeline Development",
      "Enterprise Generative AI Development",
      "Secure Azure AI Deployment",
      "White-Label Azure OpenAI Development",
    ],
    alternates: {
      canonical: "https://www.softreetechnology.com/services/azure-openai-development",
    },
    openGraph: {
      title: "Azure OpenAI Development Services | Offshore GPT-4o, RAG & Copilot Engineers | Softree",
      description:
        "Softree's offshore Azure OpenAI development team builds GPT-4o apps, RAG pipelines, and Microsoft Copilot extensions inside your own Azure subscription. IP is yours. Teams scale on demand.",
      url: "https://www.softreetechnology.com/services/azure-openai-development",
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Azure OpenAI Development Services | Offshore GPT-4o, RAG & Copilot Engineers | Softree",
      description:
        "Hire Softree's offshore Azure OpenAI engineers to build GPT-4o apps, RAG search pipelines, and Microsoft Copilot extensions — deployed securely inside your Azure subscription.",
    },
  }
);


export default function AzureOpenAIDevelopmentPage() {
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
        "@id": "https://www.softreetechnology.com/services/azure-openai-development#breadcrumb",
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
            name: "Azure OpenAI Development",
            item: "https://www.softreetechnology.com/services/azure-openai-development",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.softreetechnology.com/services/azure-openai-development#service",
        name: "Azure OpenAI Development Services — Offshore GPT-4o, RAG Pipeline & Microsoft Copilot Engineering",
        serviceType: "Offshore Azure OpenAI Development & Generative AI Engineering",
        provider: {
          "@id": "https://www.softreetechnology.com/#organization",
        },
        description:
          "Softree provides offshore Azure OpenAI development services — hire a dedicated team to build GPT-4o applications, RAG pipelines with Azure AI Search, Microsoft Copilot extensions, and governed AI Foundry solutions deployed inside your own Azure subscription.",
        areaServed: "Worldwide",
        url: "https://www.softreetechnology.com/services/azure-openai-development",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Azure OpenAI Development Capabilities",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Offshore GPT-4o Application & REST API Development",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "RAG Pipeline Development with Azure AI Search, Hybrid Retrieval & Semantic Re-ranking",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Microsoft 365 Copilot, Teams AI Bot, Power Platform & SharePoint AI Integrations",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Secure VNet Landing Zone, Entra ID RBAC, Key Vault & AI Content Safety Setup",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Azure OpenAI Token Cost Optimisation, Semantic Caching & AI Governance",
              },
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.softreetechnology.com/services/azure-openai-development#faq",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "VideoObject",
        name: "Enterprise Azure OpenAI Development & AI Architecture Overview",
        description:
          "Discover how Softree Technology builds enterprise-grade Azure OpenAI solutions including GPT-4o integration, RAG architectures with Azure AI Search, and secure enterprise workflows.",
        thumbnailUrl: [
          "https://www.softreetechnology.com/ai-development-service-video/ai-agent-video-poster.webp",
          "https://www.softreetechnology.com/og-image.png"
        ],
        uploadDate: "2025-01-15T08:00:00+00:00",
        contentUrl: "https://www.softreetechnology.com/images/solutions/azure-openai-development/azure-openai-hero.mp4",
        embedUrl: "https://www.softreetechnology.com/services/azure-openai-development",
        duration: "PT45S",
        publisher: {
          "@type": "Organization",
          name: "Softree Technology",
          logo: {
            "@type": "ImageObject",
            url: "https://www.softreetechnology.com/logo/logo.png"
          }
        }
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

      {/* Hero Section */}
      <AzureOpenAIHero2 />

      {/* Trusted By Marquee */}
      <TrustedBrandsMarquee />

      {/* AI Readiness Banner */}
      <AzureOpenAIReadinessBanner />

      {/* Services Grid */}
      <AzureOpenAIServicesSection />

      {/* Who Do We Serve Section */}
      {/* <AzureOpenAIWhoDoWeServeSection className="bg-white" />

      {/* Sticky Scroll Section */}
      <AzureOpenAIStickyScroll />

      {/* Success Stories & Case Studies */}
      <AzureOpenAISuccessStories />

      {/* Technology Stack Marquee */}
      <AzureOpenAITechnologyStack />

      {/* Offshore Engineering & Scope Section */}
      {/* <AzureOpenAIOffshoreEngineeringSection /> */}

      {/* How We Work 5-Stage Process */}
      {/* <AzureOpenAIHowWeWork /> */}

      {/* Why Choose Softree with Client Testimonials */}
      <AzureOpenAIWhyChooseWithTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>

      {/* 8 FAQs Accordion */}
      <AzureOpenAIFAQNew />

      {/* Topic Cluster & Related AI Services */}
      {/* <AzureOpenAIRelatedServicesNew /> */}

      {/* Contact Section */}
      <LightContactSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
