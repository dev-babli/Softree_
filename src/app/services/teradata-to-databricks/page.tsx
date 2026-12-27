import { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import TeradataToDatabricksHero from "./components/TeradataToDatabricksHero";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import TeradataToDatabricksBanner from "./components/TeradataToDatabricksBanner";
import { TeradataMigrationAssessment } from "./components/TeradataMigrationAssessment";
import { TeradataMigrationStickyScroll } from "./components/TeradataMigrationStickyScroll";
import TeradataMigrationSuccessStories from "./components/TeradataMigrationSuccessStories";
import TeradataMigrationTechnologyStack from "./components/TeradataMigrationTechnologyStack";
import TeradataWhySoftreeMigration from "./components/TeradataWhySoftreeMigration";
import TeradataMigrationFAQ from "./components/TeradataMigrationFAQ";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import { faqs } from "./data/faqs";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = {
  title: {
    absolute: "Offshore Teradata to Databricks Migration Services | Softree",
  },
  description:
    "Offshore Teradata to Databricks Lakehouse migration services. Convert BTEQ scripts, SPL procedures, and TPT/FastLoad pipelines with dedicated offshore data engineers and dual-run validation.",
  keywords: [
    // Primary Keywords
    "Offshore Teradata to Databricks Migration",
    "Teradata to Databricks Migration Services",
    "Migrate Teradata to Databricks Lakehouse",

    // Secondary & Technical Keywords
    "Offshore Databricks Migration Partner",
    "Teradata BTEQ to Spark SQL Migration",
    "Automated Teradata BTEQ Script Conversion",
    "Teradata Stored Procedures to PySpark",
    "Teradata TPT FastLoad to Databricks Auto Loader",
    "Teradata MultiLoad to Delta Lake MERGE",
    "Lakebridge Databricks Migration Services",
    "Teradata Primary Indexes to Liquid Clustering",
    "Unity Catalog Governance for Teradata",
    "Reduce Teradata Licensing Costs with Databricks",
    "Legacy Data Warehouse Modernization",
    "Offshore Data Engineering Squads for Databricks",
    "White-Label Teradata to Databricks Migration",
    "Teradata Cloud Migration Solutions",
    "Databricks SQL Photon Optimization",
    "Teradata Dual-Run Parity Validation",
    "Hire Offshore Teradata to Databricks Experts",
  ],
  alternates: {
    canonical:
      "https://www.softreetechnology.com/services/teradata-to-databricks/",
  },
  openGraph: {
    title: "Offshore Teradata to Databricks Migration Services | Softree",
    description:
      "Modernize Teradata BTEQ scripts, TPT/FastLoad pipelines, and MPP warehouses onto Databricks Lakehouse with Softree's dedicated offshore engineering squads.",
    url: "https://www.softreetechnology.com/services/teradata-to-databricks/",
    siteName: "Softree Technology",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Offshore Teradata to Databricks Migration Services | Softree",
    description:
      "Modernize Teradata BTEQ scripts, TPT/FastLoad pipelines, and MPP warehouses onto Databricks Lakehouse with Softree's dedicated offshore engineering squads.",
  },
};

export default function TeradataToDatabricksPage() {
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
        "@id": "https://www.softreetechnology.com/services/teradata-to-databricks/#breadcrumb",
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
            name: "Teradata to Databricks Migration",
            item: "https://www.softreetechnology.com/services/teradata-to-databricks/",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.softreetechnology.com/services/teradata-to-databricks/#service",
        name: "Offshore Teradata to Databricks Migration Services",
        description:
          "Offshore Teradata to Databricks Lakehouse migration services. Convert BTEQ scripts, SPL procedures, and TPT/FastLoad pipelines with dedicated offshore data engineers and dual-run validation.",
        provider: {
          "@id": "https://www.softreetechnology.com/#organization",
        },
        serviceType: "Offshore Data Warehouse & Lakehouse Migration Services",
        areaServed: "Worldwide",
      },
      {
        "@type": "VideoObject",
        "@id": "https://www.softreetechnology.com/services/teradata-to-databricks/#video",
        name: "Teradata to Databricks Migration Overview",
        description:
          "Explore how Softree Technology executes seamless offshore Teradata to Databricks migrations, modernizing BTEQ scripts, TPT/FastLoad pipelines, and Delta Lake.",
        thumbnailUrl: [
          "https://www.softreetechnology.com/ai-development-service-video/sqlserver-fabric-migration-poster.webp",
          "https://www.softreetechnology.com/og-image.png",
        ],
        uploadDate: "2025-01-15T08:00:00+00:00",
        contentUrl:
          "https://www.softreetechnology.com/ai-development-service-video/sqlserver-video.mp4",
        embedUrl:
          "https://www.softreetechnology.com/services/teradata-to-databricks",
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
      <TeradataToDatabricksHero />
      <TrustedBrandsMarquee surface="light" />
      <TeradataToDatabricksBanner />
      <TeradataMigrationAssessment />
      <TeradataMigrationStickyScroll />
      <TeradataMigrationSuccessStories />
      <TeradataMigrationTechnologyStack />
      <TeradataWhySoftreeMigration />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <TeradataMigrationFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
