import { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import InformaticaToDatabricksHero from "./components/InformaticaToDatabricksHero";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import InformaticaToDatabricksBanner from "./components/InformaticaToDatabricksBanner";
import { InformaticaDatabricksAssessment } from "./components/InformaticaDatabricksAssessment";
import { InformaticaDatabricksStickyScroll } from "./components/InformaticaDatabricksStickyScroll";
import InformaticaDatabricksSuccessStories from "./components/InformaticaDatabricksSuccessStories";
import InformaticaDatabricksTechnologyStack from "./components/InformaticaDatabricksTechnologyStack";
import InformaticaDatabricksWhySoftree from "./components/InformaticaDatabricksWhySoftree";
import InformaticaDatabricksFAQ from "./components/InformaticaDatabricksFAQ";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import { faqs } from "./data/faqs";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = {
  title: {
    absolute: "Offshore Informatica to Databricks Migration Services | Softree",
  },
  description:
    "Offshore Informatica PowerCenter & IDMC to Databricks Lakehouse migration services. Convert XML mappings to PySpark, Delta Live Tables, and Unity Catalog with dedicated offshore data engineers.",
  keywords: [
    // Primary Keywords
    "Offshore Informatica to Databricks Migration",
    "Informatica PowerCenter to Databricks Migration Services",
    "Informatica to Databricks Migration Partner",

    // Secondary & Technical Keywords
    "Informatica Mapping to PySpark Conversion",
    "PowerCenter Workflow to Databricks Workflows Lakeflow",
    "Translating Informatica Transformations to Spark SQL",
    "Informatica Lookup and Update Strategy to Delta MERGE",
    "Implementing SCD Type 2 in Delta Lake from Informatica",
    "Databricks Lakebridge Migration Services",
    "Databricks Unity Catalog Governance Migration",
    "Informatica IDQ to Delta Live Tables Expectations",
    "PowerCenter Source Qualifiers to Auto Loader",
    "Offshore Databricks Migration Services",
    "Offshore Data Engineering Squads for Databricks",
    "White-Label Informatica to Databricks Migration",
    "Legacy ETL Modernization to Databricks",
    "Hire Offshore Informatica to Databricks Experts",
  ],
  alternates: {
    canonical:
      "https://www.softreetechnology.com/services/informatica-to-databricks/",
  },
  openGraph: {
    title: "Offshore Informatica to Databricks Migration Services | Softree",
    description:
      "Modernize Informatica PowerCenter XML mappings, workflows, and IDQ rules onto Databricks Lakehouse with Softree's dedicated offshore engineering squads.",
    url: "https://www.softreetechnology.com/services/informatica-to-databricks/",
    siteName: "Softree Technology",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Offshore Informatica to Databricks Migration Services | Softree",
    description:
      "Modernize Informatica PowerCenter XML mappings, workflows, and IDQ rules onto Databricks Lakehouse with Softree's dedicated offshore engineering squads.",
  },
};

export default function InformaticaToDatabricksPage() {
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
        "@id": "https://www.softreetechnology.com/services/informatica-to-databricks/#breadcrumb",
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
            name: "Informatica to Databricks Migration",
            item: "https://www.softreetechnology.com/services/informatica-to-databricks/",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.softreetechnology.com/services/informatica-to-databricks/#service",
        name: "Offshore Informatica to Databricks Migration Services",
        description:
          "Offshore Informatica PowerCenter & IDMC to Databricks Lakehouse migration services. Convert XML mappings to PySpark, Delta Live Tables, and Unity Catalog with dedicated offshore data engineers.",
        provider: {
          "@id": "https://www.softreetechnology.com/#organization",
        },
        serviceType: "Offshore ETL & Lakehouse Migration Services",
        areaServed: "Worldwide",
      },
      {
        "@type": "VideoObject",
        "@id": "https://www.softreetechnology.com/services/informatica-to-databricks/#video",
        name: "Informatica to Databricks Migration Overview",
        description:
          "Explore how Softree Technology executes seamless offshore Informatica PowerCenter and IDMC to Databricks Lakehouse migrations, converting XML mappings to PySpark and Delta Live Tables.",
        thumbnailUrl: [
          "https://www.softreetechnology.com/ai-development-service-video/sqlserver-fabric-migration-poster.webp",
          "https://www.softreetechnology.com/og-image.png",
        ],
        uploadDate: "2025-01-15T08:00:00+00:00",
        contentUrl:
          "https://www.softreetechnology.com/ai-development-service-video/sqlserver-video.mp4",
        embedUrl:
          "https://www.softreetechnology.com/services/informatica-to-databricks",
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
      <InformaticaToDatabricksHero />
      <TrustedBrandsMarquee surface="light" />
      <InformaticaToDatabricksBanner />
      <InformaticaDatabricksAssessment />
      <InformaticaDatabricksStickyScroll />
      <InformaticaDatabricksSuccessStories />
      <InformaticaDatabricksTechnologyStack />
      <InformaticaDatabricksWhySoftree />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <InformaticaDatabricksFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
