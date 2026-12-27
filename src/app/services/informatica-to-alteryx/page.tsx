import { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import InformaticaToAlteryxHero from "./components/InformaticaToAlteryxHero";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import InformaticaToAlteryxBanner from "./components/InformaticaToAlteryxBanner";
import { InformaticaAlteryxAssessment } from "./components/InformaticaAlteryxAssessment";
import { InformaticaAlteryxStickyScroll } from "./components/InformaticaAlteryxStickyScroll";
import InformaticaAlteryxSuccessStories from "./components/InformaticaAlteryxSuccessStories";
import InformaticaAlteryxTechnologyStack from "./components/InformaticaAlteryxTechnologyStack";
import InformaticaAlteryxWhySoftree from "./components/InformaticaAlteryxWhySoftree";
import InformaticaAlteryxFAQ from "./components/InformaticaAlteryxFAQ";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import { faqs } from "./data/faqs";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = {
  title: {
    absolute: "Offshore Informatica to Alteryx Migration Services | Softree",
  },
  description:
    "Offshore Informatica PowerCenter to Alteryx Designer & Server migration services. Convert XML mappings to .yxmd workflows, mapplets to .yxmc macros, and .prm parameters with dedicated offshore squads.",
  keywords: [
    // Primary Keywords
    "Offshore Informatica to Alteryx Migration",
    "Informatica PowerCenter to Alteryx Migration Services",
    "Migrate Informatica PowerCenter to Alteryx",

    // Secondary & Technical Keywords
    "Informatica to Alteryx Automated Migration",
    "Informatica XML Workflow Migration to Alteryx yxmd",
    "Convert PowerCenter Mappings to Alteryx Workflows",
    "PowerCenter Mapplets to Alteryx Macros yxmc",
    "Alteryx Server Scheduling vs PowerCenter Workflow Monitor",
    "Alteryx Data Connection Manager DCM Migration",
    "Alteryx In-DB Tools PowerCenter Pushdown",
    "PowerCenter End of Life Migration Partner",
    "Offshore Alteryx Migration Services",
    "Offshore Analytics Engineering Squads",
    "White-Label Informatica to Alteryx Migration",
    "Outsourced Informatica Migration to Alteryx",
    "Hire Offshore Informatica to Alteryx Experts",
  ],
  alternates: {
    canonical:
      "https://www.softreetechnology.com/services/informatica-to-alteryx/",
  },
  openGraph: {
    title: "Offshore Informatica to Alteryx Migration Services | Softree",
    description:
      "Modernize Informatica PowerCenter XML mappings, mapplets, and workflows onto Alteryx Designer and Server with Softree's dedicated offshore engineering squads.",
    url: "https://www.softreetechnology.com/services/informatica-to-alteryx/",
    siteName: "Softree Technology",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Offshore Informatica to Alteryx Migration Services | Softree",
    description:
      "Modernize Informatica PowerCenter XML mappings, mapplets, and workflows onto Alteryx Designer and Server with Softree's dedicated offshore engineering squads.",
  },
};

export default function InformaticaToAlteryxPage() {
  const schema = {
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
        "@id": "https://www.softreetechnology.com/services/informatica-to-alteryx/#breadcrumb",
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
            name: "Informatica to Alteryx Migration",
            item: "https://www.softreetechnology.com/services/informatica-to-alteryx/",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.softreetechnology.com/services/informatica-to-alteryx/#service",
        name: "Offshore Informatica to Alteryx Migration Services",
        description:
          "Offshore Informatica PowerCenter to Alteryx Designer & Server migration services. Convert XML mappings to .yxmd workflows, mapplets to .yxmc macros, and .prm parameters with dedicated offshore squads.",
        provider: {
          "@id": "https://www.softreetechnology.com/#organization",
        },
        serviceType: "Offshore ETL & Analytics Workflow Migration Services",
        areaServed: "Worldwide",
      },
      {
        "@type": "VideoObject",
        "@id": "https://www.softreetechnology.com/services/informatica-to-alteryx/#video",
        name: "Informatica to Alteryx Migration Overview",
        description:
          "Explore how Softree Technology executes seamless offshore Informatica PowerCenter to Alteryx Designer and Server migrations, converting XML mappings and mapplets.",
        thumbnailUrl: [
          "https://www.softreetechnology.com/ai-development-service-video/sqlserver-fabric-migration-poster.webp",
          "https://www.softreetechnology.com/og-image.png",
        ],
        uploadDate: "2025-01-15T08:00:00+00:00",
        contentUrl:
          "https://www.softreetechnology.com/ai-development-service-video/sqlserver-video.mp4",
        embedUrl:
          "https://www.softreetechnology.com/services/informatica-to-alteryx",
        duration: "PT1M5S",
        publisher: {
          "@type": "Organization",
          name: "Softree Technology",
          logo: {
            "@type": "ImageObject",
            url: "https://www.softreetechnology.com/logo/Softree-Technology-Final-Logo.png",
          },
        },
      },
      {
        "@type": "FAQPage",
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
    <main className="min-h-screen bg-slate-50 font-sans selection:bg-[#FF6B00]/20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <NavigationClient />
      <InformaticaToAlteryxHero />
      <TrustedBrandsMarquee surface="light" />
      <InformaticaToAlteryxBanner />
      <InformaticaAlteryxAssessment />
      <InformaticaAlteryxStickyScroll />
      <InformaticaAlteryxSuccessStories />
      <InformaticaAlteryxTechnologyStack />
      <InformaticaAlteryxWhySoftree />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <InformaticaAlteryxFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
