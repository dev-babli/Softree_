import { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import UiPathToPowerAutomateHero from "./components/UiPathToPowerAutomateHero";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import UiPathToPowerAutomateBanner from "./components/UiPathToPowerAutomateBanner";
import { UiPathMigrationAssessment } from "./components/UiPathMigrationAssessment";
import { UiPathMigrationStickyScroll } from "./components/UiPathMigrationStickyScroll";
import UiPathMigrationSuccessStories from "./components/UiPathMigrationSuccessStories";
import UiPathMigrationTechnologyStack from "./components/UiPathMigrationTechnologyStack";
import UiPathWhySoftreeMigration from "./components/UiPathWhySoftreeMigration";
import UiPathMigrationFAQ from "./components/UiPathMigrationFAQ";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import { faqs } from "./data/faqs";

export const metadata: Metadata = {
  title: {
    absolute: "UiPath to Power Automate Migration Services | Softree",
  },
  description:
    "Offshore UiPath to Microsoft Power Automate migration services. Convert .xaml bots, REFramework workflows, and Orchestrator queues with dedicated offshore engineers and dual-run validation.",
  keywords: [
    // Primary Keywords
    "Offshore UiPath to Power Automate Migration",
    "UiPath to Power Automate Migration Services",
    "Offshore RPA Migration Services",

    // Secondary & Technical Keywords
    "Offshore Power Automate Migration Partner",
    "Migrate from UiPath to Microsoft Power Automate",
    "Convert .xaml to Power Automate Flows",
    "REFramework to Power Automate Migration",
    "UiPath Orchestrator to Power Automate Migration",
    "Power Automate Desktop Offshore Migration",
    "UiPath Document Understanding to AI Builder",
    "Reduce RPA Licensing Costs",
    "Eliminate UiPath Per-Bot Licensing",
    "Lower Total Cost of Ownership for RPA",
    "UiPath to Power Platform Migration Partner",
    "MACC Eligible RPA Migration",
    "API-First Automation Modernization",
    "Offshore Power Platform Engineering Squads",
    "White-Label UiPath Migration Services",
    "Dedicated Offshore Power Automate Developers",
    "Microsoft 365 Native Automation Integration",
    "Outsourced RPA Migration Consultancy",
    "Hire Offshore UiPath to Power Automate Experts",
  ],
  alternates: {
    canonical:
      "https://www.softreetechnology.com/services/uipath-to-power-automate/",
  },
  openGraph: {
    title: "UiPath to Power Automate Migration Services | Softree",
    description:
      "Modernize UiPath .xaml bots, REFramework workflows, and Orchestrator queues with Softree's structured offshore Microsoft Power Automate migration services.",
    url: "https://www.softreetechnology.com/services/uipath-to-power-automate/",
    siteName: "Softree Technology",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UiPath to Power Automate Migration Services | Softree",
    description:
      "Modernize UiPath .xaml bots, REFramework workflows, and Orchestrator queues with Softree's structured offshore Microsoft Power Automate migration services.",
  },
};

export default function UiPathToPowerAutomatePage() {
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
        "@id": "https://www.softreetechnology.com/services/uipath-to-power-automate/#breadcrumb",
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
            name: "UiPath to Power Automate Migration",
            item: "https://www.softreetechnology.com/services/uipath-to-power-automate/",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.softreetechnology.com/services/uipath-to-power-automate/#service",
        name: "UiPath to Power Automate Migration Services",
        description:
          "Offshore UiPath to Microsoft Power Automate migration services. Convert .xaml bots, REFramework workflows, and Orchestrator queues with dedicated offshore engineers and dual-run validation.",
        provider: {
          "@id": "https://www.softreetechnology.com/#organization",
        },
        serviceType: "Offshore RPA & Power Automate Migration Services",
        areaServed: "Worldwide",
      },
      {
        "@type": "VideoObject",
        "@id": "https://www.softreetechnology.com/services/uipath-to-power-automate/#video",
        name: "UiPath to Power Automate Migration Overview",
        description:
          "Explore how Softree Technology executes seamless UiPath to Microsoft Power Automate migrations, modernizing .xaml workflows, REFramework bots, and Orchestrator queues.",
        thumbnailUrl: [
          "https://www.softreetechnology.com/ai-development-service-video/sqlserver-fabric-migration-poster.webp",
          "https://www.softreetechnology.com/og-image.png",
        ],
        uploadDate: "2025-01-15T08:00:00+00:00",
        contentUrl:
          "https://www.softreetechnology.com/ai-development-service-video/sqlserver-video.mp4",
        embedUrl:
          "https://www.softreetechnology.com/services/uipath-to-power-automate",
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
      <UiPathToPowerAutomateHero />
      <TrustedBrandsMarquee surface="light" />
      <UiPathToPowerAutomateBanner />
      <UiPathMigrationAssessment />
      <UiPathMigrationStickyScroll />
      <UiPathMigrationSuccessStories />
      <UiPathMigrationTechnologyStack />
      <UiPathWhySoftreeMigration />
      <UiPathMigrationFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
