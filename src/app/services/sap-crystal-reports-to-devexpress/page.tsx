import type { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import CrystalToDevExpressHero from "./components/CrystalToDevExpressHero";
import TrustedBrandsMarquee from "../offshore-power-platform-development/trust";
import CrystalToDevExpressAIReadinessBanner from "./components/CrystalToDevExpressAIReadinessBanner";
import { CrystalToDevExpressServices } from "./components/CrystalToDevExpressServices";
import { CrystalToDevExpressStickyScroll } from "./components/CrystalToDevExpressStickyScroll";
import CrystalToDevExpressSuccessStories from "./components/CrystalToDevExpressSuccessStories";
import CrystalToDevExpressTechnologyStack from "./components/CrystalToDevExpressTechnologyStack";
import CrystalToDevExpressWhyChooseWithTestimonials from "./components/CrystalToDevExpressWhyChooseWithTestimonials";
import CrystalToDevExpressFAQ from "./components/CrystalToDevExpressFAQ";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import Footer from "@/components/sections/footer";

import { faqs } from "./data/faqs";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = {
  title: {
    absolute: "SAP Crystal Reports to DevExpress Migration | Softree",
  },
  description:
    "Modernize SAP Crystal Reports (.rpt) to DevExpress Reports (.repx). Expert formula conversion, subreport band refactoring, C# expressions, and native .NET reporting.",
  keywords: [
    // Primary Keywords
    "SAP Crystal Reports to DevExpress Migration",
    "Crystal Reports to DevExpress",
    "Convert Crystal Reports to DevExpress",
    "Crystal Reports to DevExpress Reports Migration Services",

    // Secondary Keywords
    "DevExpress XtraReports Migration",
    "Crystal Reports to XtraReports",
    "Crystal Reports RPT to REPX Converter",
    "Crystal Reports Formula to DevExpress Expressions",
    "Crystal Reports Subreports to DevExpress DetailReportBand",
    "Migrate Crystal Server to DevExpress",
    "DevExpress Web Document Viewer Integration",
    "DevExpress End-User Report Designer",
    "Crystal Reports .NET 8 Migration",
    "Replace Crystal Reports Runtime with DevExpress",
    "Offshore DevExpress Migration Consulting",
    "Enterprise Reporting Modernization",
    "Crystal Reports C# Expression Conversion",
    "DevExpress Paginated Reporting Services",
  ],
  alternates: {
    canonical: "https://www.softreetechnology.com/services/sap-crystal-reports-to-devexpress",
  },
};

export default function CrystalReportsToDevExpressPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.softreetechnology.com/" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.softreetechnology.com/services" },
          { "@type": "ListItem", "position": 3, "name": "SAP Crystal Reports to DevExpress Migration", "item": "https://www.softreetechnology.com/services/sap-crystal-reports-to-devexpress" }
        ]
      },
      {
        "@type": "Service",
        "name": "SAP Crystal Reports to DevExpress Migration Services",
        "provider": {
          "@type": "Organization",
          "name": "Softree Technology",
          "url": "https://www.softreetechnology.com/"
        },
        "description": "Enterprise SAP Crystal Reports to DevExpress XtraReports (.repx) migration and .NET modernization services by Softree Technology's offshore engineering team.",
        "url": "https://www.softreetechnology.com/services/sap-crystal-reports-to-devexpress"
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
        "name": "SAP Crystal Reports to DevExpress Migration Overview",
        "description":
          "Overview of end-to-end SAP Crystal Reports to DevExpress Reports migration: converting .rpt files, formulas, subreports, and stored procedures into modern DevExpress XtraReports.",
        "thumbnailUrl": [
          "https://www.softreetechnology.com/ai-development-service-video/ai-agent-video-poster.webp",
          "https://www.softreetechnology.com/og-image.png"
        ],
        "uploadDate": "2025-01-15T08:00:00+00:00",
        "contentUrl": "https://www.softreetechnology.com/ai-development-service-video/RAG-video.mp4",
        "embedUrl": "https://www.softreetechnology.com/services/sap-crystal-reports-to-devexpress",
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
      <CrystalToDevExpressHero />

      {/* Trusted By Marquee */}
      <TrustedBrandsMarquee />

      {/* Overview & Feature Banner */}
      <CrystalToDevExpressAIReadinessBanner />

      {/* Target Audiences & Global Presence */}
      <CrystalToDevExpressServices />

      {/* 6-Phase Sticky Scroll Migration Roadmap */}
      <CrystalToDevExpressStickyScroll />

      {/* Case Studies & Success Stories */}
      <CrystalToDevExpressSuccessStories />

      {/* Technology Stack with Filter & Dual Marquee */}
      <CrystalToDevExpressTechnologyStack />

      {/* Why Choose & Client Reviews */}
      <CrystalToDevExpressWhyChooseWithTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>

      {/* Interactive FAQ Section */}
      <CrystalToDevExpressFAQ />

      {/* Contact Section */}
      <LightContactSection />

      <Footer />
    </main>
  );
}
