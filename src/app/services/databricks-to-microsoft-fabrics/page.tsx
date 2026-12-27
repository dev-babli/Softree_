import { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import DatabricksMigrationHeroAlternative from "./components/DatabricksMigrationHeroAlternative";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import DatabricksFabricBanner from "./components/DatabricksFabricBanner";
import DatabricksMigrationAssessment from "./components/DatabricksMigrationAssessment";
import DatabricksMigrationStickyScroll from "./components/DatabricksMigrationStickyScroll";
import DatabricksMigrationSuccessStories from "./components/DatabricksMigrationSuccessStories";
import DatabricksMigrationTechnologyStack from "./components/DatabricksMigrationTechnologyStack";
import DatabricksWhySoftreeMigration from "./components/DatabricksWhySoftreeMigration";
import DatabricksMigrationFAQ from "./components/DatabricksMigrationFAQ";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import { faqs } from "./data/faqs";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = {
  title: {
    absolute: "Databricks to Fabric Migration | Softree",
  },
  description:
    "Modernize Databricks workloads with Softree's Microsoft Fabric migration services. Migrate Delta Lake tables, PySpark notebooks, and Unity Catalog with structured planning and validation.",
  keywords: [
    // Primary Keyword
    "Databricks to Microsoft Fabric Migration",

    // Secondary Keywords
    "Databricks to Fabric Migration Services",
    "Microsoft Fabric Migration Services",
    "Delta Lake to OneLake Migration",
    "Databricks Notebooks to Fabric Spark",
    "Unity Catalog to Microsoft Purview",
    "Power BI Direct Lake Migration",
    "Databricks DBU Cost Optimization",
    "Microsoft Fabric Lakehouse Migration",
    "Microsoft Fabric Warehouse Migration",
    "Databricks Migration Assessment",
    "Microsoft Fabric Migration Strategy",
    "Databricks Data Validation",
    "Microsoft Fabric Performance Optimization",
    "Enterprise Lakehouse Migration Services",
    "Offshore Microsoft Fabric Migration Services",
    "Microsoft Fabric Migration Partner",
    "Databricks Spark Migration",
    "Lakehouse Modernization Services",
    "Delta Live Tables to Fabric Pipelines",
    "Microsoft Fabric Consulting Services",
  ],
  alternates: {
    canonical:
      "https://www.softreetechnology.com/services/databricks-to-microsoft-fabrics/",
  },
  openGraph: {
    title: "Databricks to Microsoft Fabric Migration Services | Softree",
    description:
      "Modernize Databricks Delta Lake, PySpark pipelines, and analytics with Softree's structured Microsoft Fabric migration services.",
    url: "https://www.softreetechnology.com/services/databricks-to-microsoft-fabrics/",
    siteName: "Softree Technology",
    type: "website",
  },
};

export default function DatabricksToFabricPage() {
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
        "@id": "https://www.softreetechnology.com/services/databricks-to-microsoft-fabrics/#breadcrumb",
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
            name: "Databricks to Microsoft Fabric Migration",
            item: "https://www.softreetechnology.com/services/databricks-to-microsoft-fabrics/",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.softreetechnology.com/services/databricks-to-microsoft-fabrics/#service",
        name: "Databricks to Microsoft Fabric Migration Services",
        description:
          "Modernize Databricks workloads with Softree's Microsoft Fabric migration services. Migrate Delta Lake tables, PySpark notebooks, and Unity Catalog with structured planning and validation.",
        provider: {
          "@id": "https://www.softreetechnology.com/#organization",
        },
        serviceType: "Lakehouse & Data Platform Migration Services",
        areaServed: "Worldwide",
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
      <DatabricksMigrationHeroAlternative />
      <TrustedBrandsMarquee surface="light" />
      <DatabricksFabricBanner />
      <DatabricksMigrationAssessment />
      <DatabricksMigrationStickyScroll />
      <DatabricksMigrationSuccessStories />
      <DatabricksMigrationTechnologyStack />
      <DatabricksWhySoftreeMigration />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <DatabricksMigrationFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
