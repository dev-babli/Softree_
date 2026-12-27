import type { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import HireMicrosoftFabricHero from "./components/HireMicrosoftFabricHero";
import HireMicrosoftFabricAIReadinessBanner from "./components/HireMicrosoftFabricAIReadinessBanner";
import HireMicrosoftFabricStickyScroll from "./components/HireMicrosoftFabricStickyScroll";
import HireMicrosoftFabricCaseStudies from "./components/HireMicrosoftFabricCaseStudies";
import HireMicrosoftFabricClientLogos from "./components/HireMicrosoftFabricClientLogos";
import HireMicrosoftFabricTestimonials from "./components/HireMicrosoftFabricTestimonials";
import HireMicrosoftFabricEngagementModels from "./components/HireMicrosoftFabricEngagementModels";
import HireMicrosoftFabricProcess from "./components/HireMicrosoftFabricProcess";
import HireMicrosoftFabricFAQ from "./components/HireMicrosoftFabricFAQ";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import { applyPageOg } from "@/lib/site-metadata";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = applyPageOg(
  "/services/microsoft-fabric-developers",
  {
    title: {
      absolute: "Microsoft Fabric Developers | Softree Technology",
    },
    description:
      "Work with experienced Microsoft Fabric developers from Softree to build unified data platforms, data engineering pipelines, lakehouses, and enterprise analytics solutions.",
    keywords: [
      // Microsoft Fabric Developer Hiring
      "Microsoft Fabric Developers",
      "Microsoft Fabric Developer",
      "Dedicated Microsoft Fabric Developers",
      "Offshore Microsoft Fabric Developers",

      // Microsoft Fabric Development & Services
      "Microsoft Fabric Development Services",
      "Microsoft Fabric Services",
      "Microsoft Fabric Service",
      "Microsoft Fabric Consulting",
      "Microsoft Fabric Consulting Services",
      "Microsoft Fabric Consulting Company",
      "Microsoft Fabric Consultant Jobs",
      "Microsoft Fabric Partners",
      "Microsoft Fabric Service Provider",

      // Microsoft Fabric Technologies
      "Microsoft Fabric",
      "Microsoft Fabric Development Kit",
      "Microsoft Fabric Deployment",
      "Microsoft Fabric Environment",
      "Microsoft Fabric Service Principal",
      "Microsoft Fabric Integration",
      "Microsoft Fabric Data Engineering",
      "Microsoft Fabric Analytics",
      "Microsoft Data Fabric",
      "Fabric Azure",
      "Fabric in Azure",
      "Azure Data Fabric",
      "Azure Service Fabric",

      // Related Microsoft Technologies
      "Microsoft Fabric vs Power BI",
      "Microsoft Azure Service Fabric",

      // OneLake & Architecture
      "OneLake Architecture",

      // Service Status & Access
      "Microsoft Fabric Services Status",
      "Microsoft Fabric Services Health",
      "Microsoft Fabric Login",

      // Other supplied keywords
      "Microsoft Fabric Developer Jobs",
      "Microsoft Customer Service United States",
      "Microsoft Service Contact",
    ],
    openGraph: {
      title: "Microsoft Fabric Developers | Softree Technology",
      description:
        "Work with experienced Microsoft Fabric developers from Softree to build unified data platforms, data engineering pipelines, lakehouses, and enterprise analytics solutions.",
      url: "https://www.softreetechnology.com/services/microsoft-fabric-developers",
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Microsoft Fabric Developers | Softree Technology",
      description:
        "Work with experienced Microsoft Fabric developers from Softree to build unified data platforms, data engineering pipelines, lakehouses, and enterprise analytics solutions.",
    },
    alternates: {
      canonical:
        "https://www.softreetechnology.com/services/microsoft-fabric-developers",
    },
  },
  "Softree Technology"
);

export default function HireMicrosoftFabricDevelopersPage() {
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
            name: "Microsoft Fabric Developers",
            item: "https://www.softreetechnology.com/services/microsoft-fabric-developers",
          },
        ],
      },
      {
        "@type": "Service",
        name: "Microsoft Fabric Developers",
        description:
          "Hire experienced Microsoft Fabric developers from Softree to build unified data platforms, data engineering pipelines, lakehouses, and enterprise analytics solutions.",
        provider: {
          "@type": "Organization",
          name: "Softree Technology",
          url: "https://www.softreetechnology.com",
        },
        serviceType: "Microsoft Fabric Data & Analytics Engineering",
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
      <HireMicrosoftFabricHero />
      <HireMicrosoftFabricAIReadinessBanner />
      <HireMicrosoftFabricStickyScroll />
      <HireMicrosoftFabricCaseStudies />
      <HireMicrosoftFabricClientLogos />
      <HireMicrosoftFabricTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <HireMicrosoftFabricEngagementModels />
      <HireMicrosoftFabricProcess />
      <HireMicrosoftFabricFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
