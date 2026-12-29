import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { applyPageOg } from "@/lib/site-metadata";
import NavigationClient from "@/components/sections/navigation-client";
import ETLProcessOptimizationHero from "./components/ETLProcessOptimizationHero";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import { ETLProcessOptimizationServices } from "./components/ETLProcessOptimizationServices";
import ETLProcessOptimizationChallenges from "./components/ETLProcessOptimizationChallenges";
import ETLProcessOptimizationProcess from "./components/ETLProcessOptimizationProcess";
import { ETLProcessOptimizationTechnologyStack } from "./components/ETLProcessOptimizationTechnologyStack";
import ETLProcessOptimizationCaseStudies from "./components/ETLProcessOptimizationCaseStudies";
import ETLProcessOptimizationWhyChoose from "./components/ETLProcessOptimizationWhyChoose";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";
import { ETLProcessOptimizationEngagementModels } from "./components/ETLProcessOptimizationEngagementModels";
import ETLProcessOptimizationFAQ from "./components/ETLProcessOptimizationFAQ";
import { etlFaqs } from "./data/faqs";
import Footer from "@/components/sections/footer";

const LightContactSection = dynamic(
  () => import("@/components/homepage-light/LightContactSection"),
  { ssr: true }
);

export const metadata: Metadata = applyPageOg(
  "/services/etl-process-optimization",
  {
    title: {
      absolute: "ETL Process Optimization Services | Softree Technology",
    },
    description:
      "Optimize ETL processes with Softree. Improve data pipeline performance, reduce processing costs, and build scalable ETL/ELT solutions for enterprise data.",
    keywords: [
      "ETL Process Optimization",
      "ETL Pipeline Optimization",
      "ETL Performance Optimization",
      "Data Pipeline Optimization",
      "ETL Development Services",
      "ETL and ELT Solutions",
      "Data Integration Services",
    ],
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: "https://www.softreetechnology.com/services/etl-process-optimization/",
    },
    openGraph: {
      title: "ETL Process Optimization Services | Softree Technology",
      description:
        "Optimize ETL processes with Softree. Improve data pipeline performance, reduce processing costs, and build scalable ETL/ELT solutions for enterprise data.",
      url: "https://www.softreetechnology.com/services/etl-process-optimization/",
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "ETL Process Optimization Services | Softree Technology",
      description:
        "Optimize ETL processes with Softree. Improve data pipeline performance, reduce processing costs, and build scalable ETL/ELT solutions for enterprise data.",
    },
  }
);

export default function ETLProcessOptimizationPage() {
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
          "https://www.softreetechnology.com/services/etl-process-optimization/#breadcrumb",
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
            name: "ETL Process Optimization",
            item: "https://www.softreetechnology.com/services/etl-process-optimization/",
          },
        ],
      },
      {
        "@type": "Service",
        "@id":
          "https://www.softreetechnology.com/services/etl-process-optimization/#service",
        name: "ETL Process Optimization Services",
        serviceType: "ETL Pipeline Optimization & Data Integration Services",
        provider: {
          "@id": "https://www.softreetechnology.com/#organization",
        },
        description:
          "Optimize ETL processes with Softree. Improve data pipeline performance, reduce processing costs, and build scalable ETL/ELT solutions for enterprise data.",
        areaServed: "Worldwide",
        url: "https://www.softreetechnology.com/services/etl-process-optimization/",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "ETL Process Optimization Capabilities",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "ETL Pipeline Assessment",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "ETL Performance Optimization",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Data Transformation Optimization",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Incremental Loading & Data Processing",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "ETL & ELT Modernization",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Data Pipeline Orchestration",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Data Quality & Validation",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Pipeline Monitoring & Cost Optimization",
              },
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id":
          "https://www.softreetechnology.com/services/etl-process-optimization/#faq",
        mainEntity: etlFaqs.map((faq) => ({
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

      <ETLProcessOptimizationHero />

      <TrustedBrandsMarquee />

      <ETLProcessOptimizationServices />

      <ETLProcessOptimizationChallenges />

      <ETLProcessOptimizationProcess />

      <ETLProcessOptimizationTechnologyStack />

      <ETLProcessOptimizationCaseStudies />

      <ETLProcessOptimizationWhyChoose />

      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>

      <ETLProcessOptimizationEngagementModels />

      <ETLProcessOptimizationFAQ />

      <LightContactSection />

      <Footer />
    </main>
  );
}
