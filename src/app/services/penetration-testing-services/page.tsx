import type { Metadata } from "next";
import dynamic from "next/dynamic";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import { applyPageOg } from "@/lib/site-metadata";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import PenetrationTestingHero from "./components/PenetrationTestingHero";
import PenetrationTestingReverseStickyScroll from "./components/PenetrationTestingReverseStickyScroll";
import PenetrationTestingArchitecture from "./components/PenetrationTestingArchitecture";
import PenetrationTestingMethodology from "./components/PenetrationTestingMethodology";
import PenetrationTestingTechStack from "./components/PenetrationTestingTechStack";
import PenetrationTestingDeliverables from "./components/PenetrationTestingDeliverables";
import PenetrationTestingEngagementModels from "./components/PenetrationTestingEngagementModels";
import PenetrationTestingWhyChoose from "./components/PenetrationTestingWhyChoose";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";
import PenetrationTestingFAQ from "./components/PenetrationTestingFAQ";

const LightContactSection = dynamic(
  () => import("@/components/homepage-light/LightContactSection"),
  { ssr: true }
);

export const metadata: Metadata = applyPageOg(
  "/services/penetration-testing-services",
  {
    title: {
      absolute: "Penetration Testing Services | Softree Technology",
    },
    description:
      "Identify security weaknesses across applications, networks, and cloud environments with Softree's penetration testing services. Get actionable findings and remediation guidance.",
    keywords: [
      "Penetration Testing Services",
      "Penetration Testing Company",
      "Network Penetration Testing",
      "Web Application Penetration Testing",
      "API Penetration Testing",
      "Cloud Penetration Testing",
      "Internal Penetration Testing",
      "External Penetration Testing",
      "Infrastructure Penetration Testing",
      "Vulnerability Assessment and Penetration Testing",
      "Cybersecurity Testing Services",
      "Penetration Testing Report",
    ],
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: "https://www.softreetechnology.com/services/penetration-testing-services/",
    },
    openGraph: {
      title: "Penetration Testing Services | Softree Technology",
      description:
        "Identify security weaknesses across applications, networks, and cloud environments with Softree's penetration testing services. Get actionable findings and remediation guidance.",
      url: "https://www.softreetechnology.com/services/penetration-testing-services/",
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Penetration Testing Services | Softree Technology",
      description:
        "Identify security weaknesses across applications, networks, and cloud environments with Softree's penetration testing services. Get actionable findings and remediation guidance.",
    },
  }
);

export default function PenetrationTestingServicesPage() {
  const structuredData = {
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
        "@id": "https://www.softreetechnology.com/services/penetration-testing-services/#breadcrumb",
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
            name: "Penetration Testing Services",
            item: "https://www.softreetechnology.com/services/penetration-testing-services/",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.softreetechnology.com/services/penetration-testing-services/#service",
        name: "Penetration Testing Services",
        serviceType: "Penetration Testing & Cybersecurity Assessment",
        provider: {
          "@id": "https://www.softreetechnology.com/#organization",
        },
        description:
          "Identify security weaknesses across applications, networks, and cloud environments with Softree's penetration testing services. Get actionable findings and remediation guidance.",
        areaServed: "Worldwide",
        url: "https://www.softreetechnology.com/services/penetration-testing-services/",
      },
    ],
  };

  return (
    <main className="relative min-h-screen overflow-x-clip bg-white selection:bg-orange-500 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <NavigationClient />

      <PenetrationTestingHero />

      <TrustedBrandsMarquee
        surface="transparent"
        description="Enterprise engineering and security teams partner with Softree for structured penetration testing, clear security findings, and practical remediation guidance."
        className="!py-8 sm:!py-10 lg:!py-12 [&_>_div]:!px-5 sm:[&_>_div]:!px-8 lg:[&_>_div]:!px-10"
      />

      <PenetrationTestingReverseStickyScroll />

      <PenetrationTestingArchitecture />

      <PenetrationTestingMethodology />

      <PenetrationTestingTechStack />

      <PenetrationTestingDeliverables />

      <PenetrationTestingEngagementModels />

      <PenetrationTestingWhyChoose />

      <TrustRecognitionSection
        bgClassName="bg-transparent"
        className="!py-8 sm:!py-10 lg:!py-12"
        containerClassName="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
      />

      <div className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <ClutchRiskFreeTrialSection className="!mb-0" />
      </div>

      <PenetrationTestingFAQ />

      <LightContactSection
        className="py-8 sm:py-10 lg:py-12"
        headlineLead="Request Your Penetration Testing"
        headlineAccent="Assessment"
        body="Share your applications, APIs, networks, or cloud environment requirements with Softree's team to define an authorized testing scope and assessment timeline."
        messagePlaceholder="Share your web applications, APIs, internal/external networks, cloud scope, or target assessment timeline..."
      />

      <Footer />
    </main>
  );
}
