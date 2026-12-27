import type { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import CrystalReportsHero from "./components/CrystalReportsHero";
import TrustedBrandsMarquee from "../offshore-power-platform-development/trust";
import CrystalReportsAIReadinessBanner from "./components/CrystalReportsAIReadinessBanner";
import { CrystalReportsServices } from "./components/CrystalReportsServices";
import { CrystalReportsStickyScroll } from "./components/CrystalReportsStickyScroll";
import CrystalReportsSuccessStories from "./components/CrystalReportsSuccessStories";
import CrystalReportsTechnologyStack from "./components/CrystalReportsTechnologyStack";
import CrystalReportsWhyChooseWithTestimonials from "./components/CrystalReportsWhyChooseWithTestimonials";
import CrystalReportsFAQ from "./components/CrystalReportsFAQ";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import Footer from "@/components/sections/footer";

import { faqs } from "./data/faqs";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = {
  title: {
    absolute: "Crystal Reports to Microsoft Power BI Migration | Softree",
  },
  description:
    "Convert SAP Crystal Reports (.rpt) to Microsoft Power BI and Paginated Reports (.rdl). Expert formula translation, subreport refactoring, and zero-variance data reconciliation.",
  keywords: [
    // Primary Keywords
    "Crystal Reports to Microsoft Power BI Migration",
    "Crystal Reports to Power BI",
    "Convert Crystal Reports to Power BI",
    "Crystal Reports Migration Services",

    // Secondary Keywords
    "SAP Crystal Reports Migration",
    "Crystal Reports to Paginated Reports",
    "Crystal Reports RPT to Power BI RDL",
    "Crystal Reports Formula to DAX",
    "Crystal Reports Subreports to Power BI",
    "SAP BusinessObjects to Power BI",
    "Crystal Reports Modernization",
    "Crystal Server Migration",
    "Power BI Report Builder Migration",
    "Crystal Reports to Microsoft Fabric",
    "Crystal Reports Conversion Consulting",
    "Offshore Power BI Migration Services",
    "Power BI Paginated Reports Development",
    "Enterprise Reporting Modernization",
    "Decommission Crystal Reports Server",
    "Crystal Reports SQL Stored Procedures to Power BI",
  ],
  alternates: {
    canonical: "https://www.softreetechnology.com/services/crystal-reports-to-microsoft-power-bi",
  },
};

export default function CrystalReportsToPowerBIMigrationPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.softreetechnology.com/" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.softreetechnology.com/services" },
          { "@type": "ListItem", "position": 3, "name": "Crystal Reports to Microsoft Power BI Migration", "item": "https://www.softreetechnology.com/services/crystal-reports-to-microsoft-power-bi" }
        ]
      },
      {
        "@type": "Service",
        "name": "Crystal Reports to Microsoft Power BI Migration Services",
        "provider": {
          "@type": "Organization",
          "name": "Softree Technology",
          "url": "https://www.softreetechnology.com/"
        },
        "description": "Enterprise SAP Crystal Reports to Microsoft Power BI and Paginated Reports (.rdl) migration services by Softree Technology's offshore engineering team.",
        "url": "https://www.softreetechnology.com/services/crystal-reports-to-microsoft-power-bi"
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer,
          },
        })),
      },
      {
        "@type": "VideoObject",
        "name": "Crystal Reports to Microsoft Power BI Migration Overview",
        "description":
          "Overview of end-to-end Crystal Reports to Microsoft Power BI migration: converting .rpt files, formulas, subreports, and stored procedures into modern interactive dashboards and paginated reports.",
        "thumbnailUrl": [
          "https://www.softreetechnology.com/ai-development-service-video/ai-agent-video-poster.webp",
          "https://www.softreetechnology.com/og-image.png"
        ],
        "uploadDate": "2025-01-15T08:00:00+00:00",
        "contentUrl": "https://www.softreetechnology.com/ai-development-service-video/RAG-video.mp4",
        "embedUrl": "https://www.softreetechnology.com/services/crystal-reports-to-microsoft-power-bi",
        "duration": "PT45S",
        "publisher": {
          "@type": "Organization",
          "name": "Softree Technology",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.softreetechnology.com/logo/logo.png"
          }
        }
      }
    ]
  };

  return (
    <main className="relative min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <NavigationClient />

      {/* Hero Section */}
      <CrystalReportsHero />

      {/* Trusted By Marquee */}
      <TrustedBrandsMarquee />

      {/* Overview & Feature Banner */}
      <CrystalReportsAIReadinessBanner />

      {/* Target Audiences & Global Presence */}
      <CrystalReportsServices />

      {/* 6-Phase Sticky Scroll Migration Roadmap */}
      <CrystalReportsStickyScroll />

      {/* Case Studies & Success Stories */}
      <CrystalReportsSuccessStories />

      {/* Technology Stack with Filter & Dual Marquee */}
      <CrystalReportsTechnologyStack />

      {/* Why Choose & Client Reviews */}
      <CrystalReportsWhyChooseWithTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>

      {/* Interactive FAQ Section */}
      <CrystalReportsFAQ />

      {/* Contact Section */}
      <LightContactSection />

      <Footer />
    </main>
  );
}
