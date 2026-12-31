import type { Metadata } from "next";
import { applyPageOg } from "@/lib/site-metadata";
import dynamic from "next/dynamic";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import HealthcarePowerPlatformHero from "./components/HealthcarePowerPlatformHero";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

const TrustedBrandsMarquee = dynamic(
  () => import("@/app/services/offshore-power-platform-development/trust"),
  { ssr: true }
);
const HealthcarePowerPlatformTiltStack = dynamic(
  () => import("./components/HealthcarePowerPlatformTiltStack"),
  { ssr: true }
);
const HealthcarePowerPlatformWhoWeHelp = dynamic(
  () => import("./components/HealthcarePowerPlatformWhoWeHelp"),
  { ssr: true }
);
const HealthcarePowerPlatformStickyBuild = dynamic(
  () => import("./components/HealthcarePowerPlatformStickyBuild"),
  { ssr: true }
);
const HealthcarePowerPlatformCaseStudies = dynamic(
  () => import("./components/HealthcarePowerPlatformCaseStudies"),
  { ssr: true }
);
const HealthcarePowerPlatformTechStack = dynamic(
  () => import("./components/HealthcarePowerPlatformTechStack"),
  { ssr: true }
);
const HealthcarePowerPlatformWhyChoose = dynamic(
  () => import("./components/HealthcarePowerPlatformWhyChoose"),
  { ssr: true }
);
const HealthcarePowerPlatformFAQ = dynamic(
  () => import("./components/HealthcarePowerPlatformFAQ"),
  { ssr: true }
);
const LightContactSection = dynamic(
  () => import("@/components/homepage-light/LightContactSection"),
  { ssr: true }
);

const PAGE_URL =
  "https://www.softreetechnology.com/industries/healthcare-power-platform-solutions";

export const metadata: Metadata = applyPageOg(
  "/industries/healthcare-power-platform-solutions",
  {
    title: "Healthcare Power Platform Solutions & Engineering | Softree",
    description:
      "Partner with Softree's Microsoft Power Platform engineers to build HIPAA-ready Power Apps, Power Automate clinical workflows, Power BI, and FHIR apps.",
    keywords: [
      "Healthcare Power Platform Solutions",
      "Healthcare Power Platform Developers",
      "Microsoft Power Platform for Healthcare",
      "Healthcare Power Apps Development",
      "Power Automate Clinical Workflows",
      "Healthcare Power BI Dashboards",
      "Microsoft Dataverse Healthcare Solutions",
      "Copilot Studio for Healthcare",
      "FHIR & HL7 Power Platform Connectors",
      "HIPAA-Ready Power Platform Development",
      "Power Pages Patient Portals",
      "Microsoft Power Platform Healthcare Partner",
    ],
    alternates: {
      canonical: PAGE_URL,
    },
    openGraph: {
      title: "Healthcare Power Platform Solutions & Engineering | Softree",
      description:
        "Build HIPAA-ready healthcare Power Apps, Power Automate clinical workflows, Dataverse models, Power BI dashboards, and FHIR connectors with Softree.",
      url: PAGE_URL,
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Healthcare Power Platform Solutions & Engineering | Softree",
      description:
        "Build HIPAA-ready healthcare Power Apps, Power Automate clinical workflows, Dataverse models, Power BI dashboards, and FHIR connectors with Softree.",
    },
  }
);

const healthcarePowerPlatformJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": PAGE_URL,
      url: PAGE_URL,
      name: "Healthcare Power Platform Solutions & Engineering | Softree",
      description:
        "Partner with Softree's Microsoft Power Platform engineers to build HIPAA-ready Power Apps, Power Automate clinical workflows, Power BI, and FHIR apps.",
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
          name: "Healthcare Power Platform Solutions",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Healthcare Power Platform Solutions",
      serviceType: "Microsoft Power Platform Development for Healthcare",
      description:
        "Dedicated Microsoft Power Platform engineers building HIPAA-ready Power Apps, Power Automate clinical workflows, Power BI healthcare dashboards, Dataverse models, and FHIR/HL7 custom connectors.",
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

export default function HealthcarePowerPlatformSolutionsPage() {
  return (
    <main className="min-h-screen bg-white font-sans text-slate-900 selection:bg-orange-500 selection:text-white overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(healthcarePowerPlatformJsonLd),
        }}
      />

      <NavigationClient />

      <HealthcarePowerPlatformHero />

      <TrustedBrandsMarquee />

      <HealthcarePowerPlatformTiltStack />

      <HealthcarePowerPlatformWhoWeHelp />

      <HealthcarePowerPlatformStickyBuild />

      <HealthcarePowerPlatformCaseStudies />

      <HealthcarePowerPlatformTechStack />

      <HealthcarePowerPlatformWhyChoose />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>

      <HealthcarePowerPlatformFAQ />

      <LightContactSection />

      <Footer />
    </main>
  );
}
