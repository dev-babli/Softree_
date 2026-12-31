import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { applyPageOg } from "@/lib/site-metadata";
import NavigationClient from "@/components/sections/navigation-client";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import Footer from "@/components/sections/footer";

import { HealthcareAgenticAiHero } from "./components/HealthcareAgenticAiHero";
import HealthcareAgenticAiTrustedBrandsMarquee from "./components/HealthcareAgenticAiTrustedBrandsMarquee";
import HealthcareAgenticAiReadinessBanner from "./components/HealthcareAgenticAiReadinessBanner";
import HealthcareAgenticAiWhoWeHelp from "./components/HealthcareAgenticAiWhoWeHelp";
import { HealthcareAgenticAiSuccessStories } from "./components/SuccessStories";
import HealthcareAgenticAiTechStack from "./components/HealthcareAgenticAiTechStack";
import HealthcareAgenticAiWhyChooseWithTestimonials from "./components/WhySoftree/HealthcareAgenticAiWhyChooseWithTestimonials";
import { HealthcareAgenticAiFaq } from "./components/FAQ/HealthcareAgenticAiFaq";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

const HealthcareAgenticAiReverseStickyScroll = dynamic(
  () =>
    import("./components/ReverseStickyScroll").then(
      (mod) => mod.HealthcareAgenticAiReverseStickyScroll
    ),
  { ssr: true }
);

const PAGE_URL =
  "https://www.softreetechnology.com/industries/healthcare-agentic-ai-development";

export const metadata: Metadata = applyPageOg(
  "/industries/healthcare-agentic-ai-development",
  {
    title: "Healthcare Agentic AI Development | Softree Technology",
    description:
      "Healthcare agentic AI development for autonomous clinical workflows, intelligent prior authorization, EHR automation, and multi-agent healthcare systems.",
    keywords: [
      "healthcare agentic ai development",
      "healthcare ai agents",
      "agentic ai in healthcare",
      "healthcare automation ai",
      "autonomous healthcare workflows",
      "clinical ai agents",
      "healthcare multi-agent systems",
      "hipaa ready ai agents",
    ],
    alternates: {
      canonical: PAGE_URL,
    },
    openGraph: {
      title: "Healthcare Agentic AI Development | Softree Technology",
      description:
        "Healthcare agentic AI development for autonomous clinical workflows, intelligent prior authorization, EHR automation, and multi-agent healthcare systems.",
      url: PAGE_URL,
      siteName: "Softree Technology",
      type: "website",
    },
  }
);

const healthcareAgenticAiSchema = {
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
          name: "Healthcare Agentic AI Development",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Healthcare Agentic AI Development",
      serviceType: "Healthcare Agentic AI Engineering & Development",
      description:
        "Healthcare agentic AI development for autonomous clinical workflows, intelligent prior authorization, EHR automation, and multi-agent healthcare systems.",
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

export default function HealthcareAgenticAiDevelopmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(healthcareAgenticAiSchema),
        }}
      />
      <NavigationClient />
      <main className="bg-white">
        <HealthcareAgenticAiHero />
        <HealthcareAgenticAiTrustedBrandsMarquee />
        <HealthcareAgenticAiReadinessBanner />
        <HealthcareAgenticAiWhoWeHelp />
        <HealthcareAgenticAiReverseStickyScroll />
        <HealthcareAgenticAiSuccessStories />
        <HealthcareAgenticAiTechStack />
        <HealthcareAgenticAiWhyChooseWithTestimonials />
        <TrustRecognitionSection bgClassName="bg-white" />
        <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <ClutchRiskFreeTrialSection className="!mb-0" />
          </div>
        </div>
        <HealthcareAgenticAiFaq />
        <LightContactSection />
        <Footer />
      </main>
    </>
  );
}
