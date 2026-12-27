import { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import InformaticaToTalendHero from "./components/InformaticaToTalendHero";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import InformaticaToTalendBanner from "./components/InformaticaToTalendBanner";
import { InformaticaTalendAssessment } from "./components/InformaticaTalendAssessment";
import { InformaticaTalendStickyScroll } from "./components/InformaticaTalendStickyScroll";
import InformaticaTalendSuccessStories from "./components/InformaticaTalendSuccessStories";
import InformaticaTalendTechnologyStack from "./components/InformaticaTalendTechnologyStack";
import InformaticaTalendWhySoftree from "./components/InformaticaTalendWhySoftree";
import InformaticaTalendFAQ from "./components/InformaticaTalendFAQ";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import { faqs } from "./data/faqs";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = {
  title: {
    absolute: "Offshore Informatica to Talend Migration Services | Softree",
  },
  description:
    "Offshore Informatica PowerCenter to Talend Cloud & Data Fabric migration services. Convert XML mappings to Talend tMap, workflows to Java jobs, and IDQ rules with dedicated offshore ETL squads.",
  keywords: [
    // Primary Keywords
    "Offshore Informatica to Talend Migration",
    "Informatica PowerCenter to Talend Migration Services",
    "Migrate Informatica to Talend Cloud",

    // Secondary & Technical Keywords
    "PowerCenter to Talend ETL Migration Company",
    "Informatica Mapping to Talend tMap Conversion",
    "Informatica XML Extraction to Talend Job Migration",
    "Translating PowerCenter Workflows to Talend Jobs",
    "Talend Cloud Data Integration Migration",
    "Move PowerCenter to Qlik Talend Cloud",
    "Talend Data Fabric Migration Services",
    "Informatica IDQ to Talend Data Quality",
    "pmcmd to Talend Management Console TMC",
    "Offshore Talend Migration Partner",
    "Offshore ETL Engineering Squads",
    "White-Label Informatica to Talend Migration",
    "Reduce ETL Licensing Costs Informatica vs Talend",
    "Git Maven CI CD Talend Migration",
    "Hire Offshore Informatica to Talend Experts",
  ],
  alternates: {
    canonical:
      "https://www.softreetechnology.com/services/informatica-to-talend/",
  },
  openGraph: {
    title: "Offshore Informatica to Talend Migration Services | Softree",
    description:
      "Modernize Informatica PowerCenter XML mappings, workflows, and IDQ rules onto Talend Data Fabric with Softree's dedicated offshore engineering squads.",
    url: "https://www.softreetechnology.com/services/informatica-to-talend/",
    siteName: "Softree Technology",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Offshore Informatica to Talend Migration Services | Softree",
    description:
      "Modernize Informatica PowerCenter XML mappings, workflows, and IDQ rules onto Talend Data Fabric with Softree's dedicated offshore engineering squads.",
  },
};

export default function InformaticaToTalendPage() {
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
        "@id": "https://www.softreetechnology.com/services/informatica-to-talend/#breadcrumb",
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
            name: "Informatica to Talend Migration",
            item: "https://www.softreetechnology.com/services/informatica-to-talend/",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.softreetechnology.com/services/informatica-to-talend/#service",
        name: "Offshore Informatica to Talend Migration Services",
        description:
          "Offshore Informatica PowerCenter to Talend Cloud & Data Fabric migration services. Convert XML mappings to Talend tMap, workflows to Java jobs, and IDQ rules with dedicated offshore ETL squads.",
        provider: {
          "@id": "https://www.softreetechnology.com/#organization",
        },
        serviceType: "Offshore ETL & Data Integration Migration Services",
        areaServed: "Worldwide",
      },
      {
        "@type": "VideoObject",
        "@id": "https://www.softreetechnology.com/services/informatica-to-talend/#video",
        name: "Informatica to Talend Migration Overview",
        description:
          "Explore how Softree Technology executes seamless offshore Informatica PowerCenter to Talend Cloud migrations, converting XML mappings, workflows, and IDQ rules.",
        thumbnailUrl: [
          "https://www.softreetechnology.com/ai-development-service-video/sqlserver-fabric-migration-poster.webp",
          "https://www.softreetechnology.com/og-image.png",
        ],
        uploadDate: "2025-01-15T08:00:00+00:00",
        contentUrl:
          "https://www.softreetechnology.com/ai-development-service-video/sqlserver-video.mp4",
        embedUrl:
          "https://www.softreetechnology.com/services/informatica-to-talend",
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
      <InformaticaToTalendHero />
      <TrustedBrandsMarquee surface="light" />
      <InformaticaToTalendBanner />
      <InformaticaTalendAssessment />
      <InformaticaTalendStickyScroll />
      <InformaticaTalendSuccessStories />
      <InformaticaTalendTechnologyStack />
      <InformaticaTalendWhySoftree />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <InformaticaTalendFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
