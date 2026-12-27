import { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import SapBobjFabricHero from "./components/SapBobjFabricHero";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import SapBobjFabricBanner from "./components/SapBobjFabricBanner";
import SapBobjMigrationAssessment from "./components/SapBobjMigrationAssessment";
import SapBobjMigrationStickyScroll from "./components/SapBobjMigrationStickyScroll";
import SapBobjMigrationSuccessStories from "./components/SapBobjMigrationSuccessStories";
import SapBobjMigrationTechnologyStack from "./components/SapBobjMigrationTechnologyStack";
import SapBobjWhySoftreeMigration from "./components/SapBobjWhySoftreeMigration";
import SapBobjMigrationFAQ from "./components/SapBobjMigrationFAQ";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import { faqs } from "./data/faqs";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = {
  title: {
    absolute: "SAP BusinessObjects to Power BI & Microsoft Fabric Migration | Softree",
  },
  description:
    "Modernize SAP BusinessObjects (BOBJ) environments with Softree's Microsoft Power BI & Fabric migration services. Migrate Universes (.unv/.unx), Webi documents, and Crystal Reports with structured offshore planning and dual-run validation.",
  keywords: [
    // Primary Keywords
    "SAP BOBJ to Power BI Migration",
    "SAP BusinessObjects to Microsoft Fabric Migration",
    "SAP BOBJ to Power BI & Fabric Migration Services",
    "Offshore SAP BOBJ Migration Services",

    // Secondary & Technical Keywords
    "SAP Webi to Power BI Migration",
    "SAP Web Intelligence to Power BI Conversion",
    "SAP Universe to Power BI Semantic Model",
    "SAP UNX UNV to Power BI Dataset",
    "Crystal Reports to Power BI Paginated Reports",
    "SAP BusinessObjects End of Life Migration",
    "Offshore Microsoft Power BI Migration Services",
    "Offshore Data Engineering Squads for Microsoft Fabric",
    "White-Label SAP BOBJ to Power BI Migration",
    "SAP BOBJ to Microsoft Fabric OneLake",
    "SAP BOBJ Direct Lake Migration",
    "SAP CMC Security to Microsoft Entra ID",
    "SAP BusinessObjects Modernization Partner",
    "SAP BOBJ Migration Cost Optimization",
    "SAP Webi Formulas to DAX Measures",
    "Power BI Report Builder Crystal Conversion",
  ],
  alternates: {
    canonical:
      "https://www.softreetechnology.com/services/sap-bobj-migration-to-power-bi-and-microsoft-fabric/",
  },
  openGraph: {
    title: "SAP BusinessObjects to Power BI & Microsoft Fabric Migration Services | Softree",
    description:
      "Modernize legacy SAP BusinessObjects Universes, Webi documents, and Crystal Reports with Softree's structured Microsoft Power BI and Fabric offshore migration services.",
    url: "https://www.softreetechnology.com/services/sap-bobj-migration-to-power-bi-and-microsoft-fabric/",
    siteName: "Softree Technology",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SAP BusinessObjects to Power BI & Microsoft Fabric Migration Services | Softree",
    description:
      "Modernize legacy SAP BusinessObjects Universes, Webi documents, and Crystal Reports with Softree's structured Microsoft Power BI and Fabric offshore migration services.",
  },
};

export default function SapBobjToPowerBiAndFabricPage() {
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
        "@id": "https://www.softreetechnology.com/services/sap-bobj-migration-to-power-bi-and-microsoft-fabric/#breadcrumb",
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
            name: "SAP BusinessObjects to Power BI & Microsoft Fabric Migration",
            item: "https://www.softreetechnology.com/services/sap-bobj-migration-to-power-bi-and-microsoft-fabric/",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.softreetechnology.com/services/sap-bobj-migration-to-power-bi-and-microsoft-fabric/#service",
        name: "SAP BusinessObjects to Power BI & Microsoft Fabric Migration Services",
        description:
          "Modernize SAP BusinessObjects (BOBJ) environments with Softree's Microsoft Power BI & Fabric migration services. Migrate Universes (.unv/.unx), Webi documents, and Crystal Reports with structured offshore planning and dual-run validation.",
        provider: {
          "@id": "https://www.softreetechnology.com/#organization",
        },
        serviceType: "Enterprise BI & Analytics Migration Services",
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
      <SapBobjFabricHero />
      <TrustedBrandsMarquee surface="light" />
      <SapBobjFabricBanner />
      <SapBobjMigrationAssessment />
      <SapBobjMigrationStickyScroll />
      <SapBobjMigrationSuccessStories />
      <SapBobjMigrationTechnologyStack />
      <SapBobjWhySoftreeMigration />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <SapBobjMigrationFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
