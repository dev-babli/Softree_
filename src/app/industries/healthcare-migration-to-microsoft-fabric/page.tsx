import type { Metadata } from "next";
import { applyPageOg } from "@/lib/site-metadata";
import dynamic from "next/dynamic";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import HealthcareFabricHero from "./components/HealthcareFabricHero";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

const TrustedBrandsMarquee = dynamic(
  () => import("@/app/services/offshore-power-platform-development/trust"),
  { ssr: true }
);
const HealthcareFabricTiltStack = dynamic(
  () => import("./components/HealthcareFabricTiltStack"),
  { ssr: true }
);
const HealthcareFabricWhoWeHelp = dynamic(
  () => import("./components/HealthcareFabricWhoWeHelp"),
  { ssr: true }
);
const HealthcareFabricStickyBuild = dynamic(
  () => import("./components/HealthcareFabricStickyBuild"),
  { ssr: true }
);
const HealthcareFabricCaseStudies = dynamic(
  () => import("./components/HealthcareFabricCaseStudies"),
  { ssr: true }
);
const HealthcareFabricTechStack = dynamic(
  () => import("./components/HealthcareFabricTechStack"),
  { ssr: true }
);
const HealthcareFabricWhyChoose = dynamic(
  () => import("./components/HealthcareFabricWhyChoose"),
  { ssr: true }
);
const HealthcareFabricFAQ = dynamic(
  () => import("./components/HealthcareFabricFAQ"),
  { ssr: true }
);
const LightContactSection = dynamic(
  () => import("@/components/homepage-light/LightContactSection"),
  { ssr: true }
);

const PAGE_URL =
  "https://www.softreetechnology.com/industries/healthcare-migration-to-microsoft-fabric";

export const metadata: Metadata = applyPageOg(
  "/industries/healthcare-migration-to-microsoft-fabric",
  {
    title: "Healthcare Migration to Microsoft Fabric | Softree",
    description:
      "Partner with Softree's Microsoft Fabric engineers to migrate healthcare data warehouses, SSIS, and EHR pipelines to HIPAA-ready OneLake & Power BI.",
    keywords: [
      "Healthcare Migration to Microsoft Fabric",
      "Microsoft Fabric Migration for Healthcare",
      "Healthcare Data Warehouse Migration to Fabric",
      "Migrate Healthcare Data to Microsoft Fabric",
      "Microsoft Fabric Healthcare Data Solutions",
      "HIPAA-Ready Microsoft Fabric Lakehouse",
      "Healthcare SSIS & SQL Server to Fabric Migration",
      "OneLake & FHIR Healthcare Data Integration",
      "Healthcare Power BI Direct Lake Migration",
      "Microsoft Fabric Healthcare Developers",
      "Healthcare Data Engineering & Lakehouse Migration",
    ],
    alternates: {
      canonical: PAGE_URL,
    },
    openGraph: {
      title: "Healthcare Migration to Microsoft Fabric | Softree",
      description:
        "Migrate legacy healthcare SQL Server, SSIS, and Synapse workloads to HIPAA-ready Microsoft Fabric OneLake, FHIR lakehouses, and Power BI Direct Lake.",
      url: PAGE_URL,
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Healthcare Migration to Microsoft Fabric | Softree",
      description:
        "Migrate legacy healthcare SQL Server, SSIS, and Synapse workloads to HIPAA-ready Microsoft Fabric OneLake, FHIR lakehouses, and Power BI Direct Lake.",
    },
  }
);

const healthcareFabricJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": PAGE_URL,
      url: PAGE_URL,
      name: "Healthcare Migration to Microsoft Fabric | Softree",
      description:
        "Partner with Softree's Microsoft Fabric engineers to migrate healthcare data warehouses, SSIS, and EHR pipelines to HIPAA-ready OneLake & Power BI.",
      isPartOf: { "@id": "https://www.softreetechnology.com/#website" },
      breadcrumb: {
        "@id": `${PAGE_URL}#breadcrumb`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.softreetechnology.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Industries",
          item: "https://www.softreetechnology.com/industries",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Healthcare Migration to Microsoft Fabric",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Healthcare Migration to Microsoft Fabric",
      serviceType: "Healthcare Data Warehouse & ETL Migration to Microsoft Fabric",
      description:
        "Dedicated Microsoft Fabric engineers migrating SQL Server, Synapse, SSIS, and EHR data pipelines to HIPAA-ready OneLake, Fabric Lakehouse, and Power BI Direct Lake.",
      provider: {
        "@type": "Organization",
        name: "Softree Technology",
        url: "https://www.softreetechnology.com",
      },
      areaServed: {
        "@type": "Place",
        name: "Global (US, UK, Europe, Middle East, APAC)",
      },
      url: PAGE_URL,
    },
  ],
};

export default function HealthcareMigrationToMicrosoftFabricPage() {
  return (
    <main className="min-h-screen bg-white font-sans text-slate-900 selection:bg-orange-500 selection:text-white overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(healthcareFabricJsonLd),
        }}
      />

      <NavigationClient />

      <HealthcareFabricHero />

      <TrustedBrandsMarquee />

      <HealthcareFabricTiltStack />

      <HealthcareFabricWhoWeHelp />

      <HealthcareFabricStickyBuild />

      <HealthcareFabricCaseStudies />

      <HealthcareFabricTechStack />

      <HealthcareFabricWhyChoose />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>

      <HealthcareFabricFAQ />

      <LightContactSection />

      <Footer />
    </main>
  );
}
