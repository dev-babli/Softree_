import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { applyPageOg } from "@/lib/site-metadata";
import NavigationClient from "@/components/sections/navigation-client";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import Footer from "@/components/sections/footer";

import { HealthcareDataAiHero } from "./components/HealthcareDataAiHero";
import HealthcareDataAiTrustedBrandsMarquee from "./components/HealthcareDataAiTrustedBrandsMarquee";
import HealthcareDataAiReadinessBanner from "./components/HealthcareDataAiReadinessBanner";
import HealthcareDataAiWhoWeHelp from "./components/HealthcareDataAiWhoWeHelp";
import { HealthcareDataAiSuccessStories } from "./components/SuccessStories";
import HealthcareDataAiTechStack from "./components/HealthcareDataAiTechStack";
import HealthcareDataAiWhyChooseWithTestimonials from "./components/WhySoftree/HealthcareDataAiWhyChooseWithTestimonials";
import { HealthcareDataAiFaq } from "./components/FAQ/HealthcareDataAiFaq";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

const HealthcareDataAiReverseStickyScroll = dynamic(
  () =>
    import("./components/ReverseStickyScroll").then(
      (mod) => mod.HealthcareDataAiReverseStickyScroll
    ),
  { ssr: true }
);

const PAGE_URL =
  "https://www.softreetechnology.com/industries/healthcare-data-ai-solutions";

export const metadata: Metadata = applyPageOg(
  "/industries/healthcare-data-ai-solutions",
  {
    title: "Healthcare Data & AI Solutions | Softree Technology",
    description:
      "Healthcare data and AI solutions for unified health data platforms, interoperability, predictive analytics, and intelligent clinical & operational workflows.",
    keywords: [
      "healthcare data and ai solutions",
      "healthcare data ai",
      "healthcare data analytics",
      "healthcare ai solutions",
      "clinical data engineering",
      "healthcare interoperability",
      "medical data intelligence",
      "hipaa compliant ai solutions",
    ],
    alternates: {
      canonical: PAGE_URL,
    },
    openGraph: {
      title: "Healthcare Data & AI Solutions | Softree Technology",
      description:
        "Healthcare data and AI solutions for unified health data platforms, interoperability, predictive analytics, and intelligent clinical & operational workflows.",
      url: PAGE_URL,
      siteName: "Softree Technology",
      type: "website",
    },
  }
);

const healthcareDataAiSchema = {
  "@context": "https://schema.org",
  "@graph": [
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
          name: "Healthcare Data & AI Solutions",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Healthcare Data & AI Solutions",
      serviceType: "Healthcare Data Engineering & AI Solutions",
      description:
        "Healthcare data and AI solutions for unified health data platforms, interoperability, predictive analytics, and intelligent clinical & operational workflows.",
      url: PAGE_URL,
      provider: {
        "@type": "Organization",
        "@id": "https://www.softreetechnology.com/#organization",
        name: "Softree Technology",
        url: "https://www.softreetechnology.com",
      },
      areaServed: "Global",
    },
  ],
};

export default function HealthcareDataAiSolutionsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(healthcareDataAiSchema),
        }}
      />
      <NavigationClient />
      <main className="bg-white">
        <HealthcareDataAiHero />
        <HealthcareDataAiTrustedBrandsMarquee />
        <HealthcareDataAiReadinessBanner />
        <HealthcareDataAiWhoWeHelp />
        <HealthcareDataAiReverseStickyScroll />
        <HealthcareDataAiSuccessStories />
        <HealthcareDataAiTechStack />
        <HealthcareDataAiWhyChooseWithTestimonials />
        <TrustRecognitionSection bgClassName="bg-white" />
        <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <ClutchRiskFreeTrialSection className="!mb-0" />
          </div>
        </div>
        <HealthcareDataAiFaq />
        <LightContactSection />
        <Footer />
      </main>
    </>
  );
}
