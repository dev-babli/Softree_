import type { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import HirePowerAppsHero from "./components/HirePowerAppsHero";
import HirePowerAppsAIReadinessBanner from "./components/HirePowerAppsAIReadinessBanner";
import HirePowerAppsStickyScroll from "./components/HirePowerAppsStickyScroll";
import HirePowerAppsCaseStudies from "./components/HirePowerAppsCaseStudies";
import HirePowerAppsClientLogos from "./components/HirePowerAppsClientLogos";
import HirePowerAppsTestimonials from "./components/HirePowerAppsTestimonials";
import HirePowerAppsEngagementModels from "./components/HirePowerAppsEngagementModels";
import HirePowerAppsProcess from "./components/HirePowerAppsProcess";
import HirePowerAppsFAQ from "./components/HirePowerAppsFAQ";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import { applyPageOg } from "@/lib/site-metadata";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = applyPageOg(
  "/services/power-apps-developers",
  {
    title: {
      absolute: "Power Apps Developers | Softree Technology",
    },
    description:
      "Hire experienced Microsoft Power Apps developers from Softree to build custom business applications, automate workflows, and streamline operations. Our developers specialize in Canvas Apps, Model-Driven Apps, Dataverse, and Power Platform integrations.",
    keywords: [
      // Power Apps Developer Hiring
      "Power Apps Developers",
      "Microsoft Power Apps Developers",
      "Power Apps Developer",
      "Microsoft Power Apps Developer",
      "Microsoft PowerApps Developer",
      "Dedicated Power Apps Developers",
      "Offshore Power Apps Developers",

      // Power Apps Development & Consulting
      "Power Apps Development",
      "Power Apps Development Services",
      "Power Apps Development Company",
      "PowerApps Development Company",
      "Microsoft PowerApps Development Company",
      "Power Apps Consulting Services",
      "PowerApps Consulting Services",
      "Microsoft PowerApps Consulting Services",
      "Microsoft PowerApps Consultant",
      "Power Apps Consultant",
      "PowerApps Consultant",
      "Power Apps Development Consultant",
      "Power Apps Consulting Company",
      "Power Apps Development Company Services",

      // Power Platform Development & Consulting
      "Power Platform Services",
      "Power Platform Development",
      "Microsoft Power Platform Development",
      "Microsoft Power Platform Development Services",
      "Microsoft Power Platform Developers",
      "Microsoft Power Platform Developer",
      "Microsoft Power Platform Consulting",
      "Microsoft Power Platform Consulting Services",
      "Microsoft Power Platform Consulting Company",
      "Microsoft Power Platform Consulting Firm",
      "Microsoft Power Platform Development Company",
      "Power Platform Consulting Services",

      // Power Automate Development & Consulting
      "Microsoft Power Automate Consulting Services",
      "Power Automate Consulting Services",
      "Power Automate Consulting",
      "Microsoft Power Automate Consultant",
      "Power Automate Consultant",
      "Microsoft Power Automate Developer",
      "Power Automate Developers",
      "Power Automate Development Company",
      "Power Automate Development Services",
      "Microsoft Power Automate Development Services",

      // Power Apps Technologies
      "Canvas Apps Development",
      "Model-Driven Apps Development",
      "Microsoft Dataverse",
    ],
    openGraph: {
      title: "Power Apps Developers | Softree Technology",
      description:
        "Hire experienced Microsoft Power Apps developers from Softree to build custom business applications, automate workflows, and streamline operations.",
      url: "https://www.softreetechnology.com/services/power-apps-developers",
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Power Apps Developers | Softree Technology",
      description:
        "Hire experienced Microsoft Power Apps developers from Softree to build custom business applications, automate workflows, and streamline operations.",
    },
    alternates: {
      canonical:
        "https://www.softreetechnology.com/services/power-apps-developers",
    },
  },
  "Softree Technology"
);

export default function HirePowerAppsDevelopersPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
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
            name: "Power Apps Developers",
            item: "https://www.softreetechnology.com/services/power-apps-developers",
          },
        ],
      },
      {
        "@type": "Service",
        name: "Power Apps Developers",
        description:
          "Hire experienced Microsoft Power Apps developers from Softree to build custom business applications, automate workflows, and streamline operations across Canvas Apps, Model-Driven Apps, Dataverse, and Power Platform integrations.",
        provider: {
          "@type": "Organization",
          name: "Softree Technology",
          url: "https://www.softreetechnology.com",
        },
        serviceType: "Microsoft Power Platform & Power Apps Development",
        areaServed: "Worldwide",
      },
    ],
  };

  return (
    <main className="relative min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <NavigationClient />
      <HirePowerAppsHero />
      <HirePowerAppsAIReadinessBanner />
      <HirePowerAppsStickyScroll />
      <HirePowerAppsCaseStudies />
      <HirePowerAppsClientLogos />
      <HirePowerAppsTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <HirePowerAppsEngagementModels />
      <HirePowerAppsProcess />
      <HirePowerAppsFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
