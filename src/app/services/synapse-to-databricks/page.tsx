import { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import SynapseToDatabricksHero from "./components/SynapseToDatabricksHero";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import SynapseToDatabricksBanner from "./components/SynapseToDatabricksBanner";
import { SynapseMigrationAssessment } from "./components/SynapseMigrationAssessment";
import { SynapseMigrationStickyScroll } from "./components/SynapseMigrationStickyScroll";
import SynapseMigrationSuccessStories from "./components/SynapseMigrationSuccessStories";
import SynapseMigrationTechnologyStack from "./components/SynapseMigrationTechnologyStack";
import SynapseWhySoftreeMigration from "./components/SynapseWhySoftreeMigration";
import SynapseMigrationFAQ from "./components/SynapseMigrationFAQ";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import { faqs } from "./data/faqs";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = {
  title: {
    absolute: "Offshore Azure Synapse to Databricks Migration Services | Softree",
  },
  description:
    "Offshore Azure Synapse to Databricks Lakehouse migration services. Convert Dedicated SQL Pools, T-SQL stored procedures, Spark notebooks, and Synapse Pipelines with dedicated offshore data engineers.",
  keywords: [
    // Primary Keywords
    "Offshore Azure Synapse to Databricks Migration",
    "Azure Synapse to Databricks Migration Services",
    "Synapse to Databricks Migration Partner",

    // Secondary & Technical Keywords
    "Dedicated SQL Pool to Databricks SQL Migration",
    "Synapse MPP to Databricks Lakehouse",
    "T-SQL Stored Procedure Conversion for Databricks",
    "Azure Synapse Spark Pools to Databricks Runtime",
    "PySpark Notebook Migration from Synapse to Databricks",
    "ADLS Gen2 to Delta Lake Migration",
    "Azure Synapse RBAC to Unity Catalog Migration",
    "Synapse Pipelines to Lakeflow Jobs",
    "PolyBase CETAS to Databricks Auto Loader",
    "Databricks Lakebridge Synapse Migration",
    "Offshore Databricks Migration Services",
    "Offshore Data Engineering Squads for Databricks",
    "White-Label Synapse to Databricks Migration",
    "Azure Synapse End of Support Migration",
    "Lakehouse Federation Dual-Run Validation",
    "Hire Offshore Synapse to Databricks Experts",
  ],
  alternates: {
    canonical:
      "https://www.softreetechnology.com/services/synapse-to-databricks/",
  },
  openGraph: {
    title: "Offshore Azure Synapse to Databricks Migration Services | Softree",
    description:
      "Modernize Azure Synapse Dedicated SQL Pools, Spark notebooks, and pipelines onto Databricks Lakehouse with Softree's dedicated offshore engineering squads.",
    url: "https://www.softreetechnology.com/services/synapse-to-databricks/",
    siteName: "Softree Technology",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Offshore Azure Synapse to Databricks Migration Services | Softree",
    description:
      "Modernize Azure Synapse Dedicated SQL Pools, Spark notebooks, and pipelines onto Databricks Lakehouse with Softree's dedicated offshore engineering squads.",
  },
};

export default function SynapseToDatabricksPage() {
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
        "@id": "https://www.softreetechnology.com/services/synapse-to-databricks/#breadcrumb",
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
            name: "Azure Synapse to Databricks Migration",
            item: "https://www.softreetechnology.com/services/synapse-to-databricks/",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.softreetechnology.com/services/synapse-to-databricks/#service",
        name: "Offshore Azure Synapse to Databricks Migration Services",
        description:
          "Offshore Azure Synapse to Databricks Lakehouse migration services. Convert Dedicated SQL Pools, T-SQL stored procedures, Spark notebooks, and Synapse Pipelines with dedicated offshore data engineers.",
        provider: {
          "@id": "https://www.softreetechnology.com/#organization",
        },
        serviceType: "Offshore Azure Data & Lakehouse Migration Services",
        areaServed: "Worldwide",
      },
      {
        "@type": "VideoObject",
        "@id": "https://www.softreetechnology.com/services/synapse-to-databricks/#video",
        name: "Azure Synapse to Databricks Migration Overview",
        description:
          "Explore how Softree Technology executes seamless offshore Azure Synapse to Databricks migrations, modernizing Dedicated SQL Pools, Spark notebooks, and pipelines.",
        thumbnailUrl: [
          "https://www.softreetechnology.com/ai-development-service-video/sqlserver-fabric-migration-poster.webp",
          "https://www.softreetechnology.com/og-image.png",
        ],
        uploadDate: "2025-01-15T08:00:00+00:00",
        contentUrl:
          "https://www.softreetechnology.com/ai-development-service-video/sqlserver-video.mp4",
        embedUrl:
          "https://www.softreetechnology.com/services/synapse-to-databricks",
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
      <SynapseToDatabricksHero />
      <TrustedBrandsMarquee surface="light" />
      <SynapseToDatabricksBanner />
      <SynapseMigrationAssessment />
      <SynapseMigrationStickyScroll />
      <SynapseMigrationSuccessStories />
      <SynapseMigrationTechnologyStack />
      <SynapseWhySoftreeMigration />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <SynapseMigrationFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
