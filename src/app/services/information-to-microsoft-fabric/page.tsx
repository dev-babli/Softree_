import { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import InformaticaFabricHero from "./components/InformaticaFabricHero";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import InformaticaFabricBanner from "./components/InformaticaFabricBanner";
import InformaticaMigrationAssessment from "./components/InformaticaMigrationAssessment";
import InformaticaMigrationStickyScroll from "./components/InformaticaMigrationStickyScroll";
import InformaticaMigrationSuccessStories from "./components/InformaticaMigrationSuccessStories";
import InformaticaMigrationTechnologyStack from "./components/InformaticaMigrationTechnologyStack";
import InformaticaWhySoftreeMigration from "./components/InformaticaWhySoftreeMigration";
import InformaticaMigrationFAQ from "./components/InformaticaMigrationFAQ";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import { faqs } from "./data/faqs";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = {
  title: {
    absolute: "Informatica to Microsoft Fabric Migration | Softree",
  },
  description:
    "Modernize Informatica PowerCenter and IDMC workloads with Softree's Microsoft Fabric migration services. Migrate workflows, mappings, and ETL pipelines with structured offshore planning and dual-run validation.",
  keywords: [
    // Primary Keywords
    "Informatica to Microsoft Fabric Migration",
    "Informatica to Fabric Migration Services",
    "Offshore Informatica to Microsoft Fabric Migration Services",

    // Secondary & Technical Keywords
    "Informatica PowerCenter to Microsoft Fabric Migration",
    "Informatica Cloud Data Integration to Fabric Data Factory",
    "Informatica IDMC to Microsoft Fabric Migration",
    "Informatica PowerCenter XML to Fabric Pipelines",
    "Informatica Mappings to Fabric Spark Notebooks",
    "Informatica to Fabric OneLake Migration",
    "Information to Microsoft Fabric",
    "Offshore Microsoft Fabric Migration Partner",
    "Offshore Data Engineering Squads for Microsoft Fabric",
    "Informatica ETL Modernization to Fabric",
    "Informatica to Power BI Direct Lake",
    "Informatica Migration Cost Optimization",
    "Informatica to Purview Metadata Governance",
    "Informatica Dual-Run Parity Validation",
    "White-Label Microsoft Fabric Migration Services",
    "Informatica to Microsoft Fabric Consulting Services",
    "Microsoft Fabric Lakehouse Migration",
    "Informatica PowerCenter Retirement Services",
    "Dataflow Gen2 Informatica Migration",
  ],
  alternates: {
    canonical:
      "https://www.softreetechnology.com/services/information-to-microsoft-fabric/",
  },
  openGraph: {
    title: "Informatica to Microsoft Fabric Migration Services | Softree",
    description:
      "Modernize legacy Informatica PowerCenter workflows, mappings, and ETL pipelines with Softree's structured Microsoft Fabric offshore migration services.",
    url: "https://www.softreetechnology.com/services/information-to-microsoft-fabric/",
    siteName: "Softree Technology",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Informatica to Microsoft Fabric Migration Services | Softree",
    description:
      "Modernize legacy Informatica PowerCenter workflows, mappings, and ETL pipelines with Softree's structured Microsoft Fabric offshore migration services.",
  },
};

export default function InformaticaToFabricPage() {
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
        "@id": "https://www.softreetechnology.com/services/information-to-microsoft-fabric/#breadcrumb",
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
            name: "Informatica to Microsoft Fabric Migration",
            item: "https://www.softreetechnology.com/services/information-to-microsoft-fabric/",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.softreetechnology.com/services/information-to-microsoft-fabric/#service",
        name: "Informatica to Microsoft Fabric Migration Services",
        description:
          "Modernize Informatica PowerCenter and IDMC workloads with Softree's Microsoft Fabric migration services. Migrate workflows, mappings, and ETL pipelines with structured offshore planning and dual-run validation.",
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
      <InformaticaFabricHero />
      <TrustedBrandsMarquee surface="light" />
      <InformaticaFabricBanner />
      <InformaticaMigrationAssessment />
      <InformaticaMigrationStickyScroll />
      <InformaticaMigrationSuccessStories />
      <InformaticaMigrationTechnologyStack />
      <InformaticaWhySoftreeMigration />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <InformaticaMigrationFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
