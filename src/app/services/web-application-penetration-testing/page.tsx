import type { Metadata } from "next";
import dynamic from "next/dynamic";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import { applyPageOg } from "@/lib/site-metadata";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import WebApplicationPenetrationHero from "./components/WebApplicationPenetrationHero";
import WebApplicationPenetrationReverseStickyScroll from "./components/WebApplicationPenetrationReverseStickyScroll";
import WebApplicationPenetrationArchitecture from "./components/WebApplicationPenetrationArchitecture";
import WebApplicationPenetrationMethodology from "./components/WebApplicationPenetrationMethodology";
import WebApplicationPenetrationTechStack from "./components/WebApplicationPenetrationTechStack";
import WebApplicationPenetrationDeliverables from "./components/WebApplicationPenetrationDeliverables";
import WebApplicationPenetrationEngagementModels from "./components/WebApplicationPenetrationEngagementModels";
import WebApplicationPenetrationWhyChoose from "./components/WebApplicationPenetrationWhyChoose";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";
import WebApplicationPenetrationFAQ from "./components/WebApplicationPenetrationFAQ";

const LightContactSection = dynamic(
  () => import("@/components/homepage-light/LightContactSection"),
  { ssr: true }
);

export const metadata: Metadata = applyPageOg(
  "/services/web-application-penetration-testing",
  {
    title: {
      absolute: "Web Application Penetration Testing | Softree Technology",
    },
    description:
      "Identify security vulnerabilities in web applications with Softree. Assess authentication, access controls, APIs, and application logic with actionable security findings.",
    keywords: [
      "Web Application Penetration Testing",
      "Web Application Penetration Testing Services",
      "Web App Penetration Testing",
      "Web Application Security Testing",
      "Web Application Security Assessment",
      "Website Penetration Testing",
      "API Security Testing",
      "Application Vulnerability Testing",
      "Web Application Vulnerability Assessment",
      "OWASP Penetration Testing",
      "Application Security Assessment",
    ],
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical:
        "https://www.softreetechnology.com/services/web-application-penetration-testing/",
    },
    openGraph: {
      title: "Web Application Penetration Testing | Softree Technology",
      description:
        "Identify security vulnerabilities in web applications with Softree. Assess authentication, access controls, APIs, and application logic with actionable security findings.",
      url: "https://www.softreetechnology.com/services/web-application-penetration-testing/",
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Web Application Penetration Testing | Softree Technology",
      description:
        "Identify security vulnerabilities in web applications with Softree. Assess authentication, access controls, APIs, and application logic with actionable security findings.",
    },
  }
);

export default function WebApplicationPenetrationTestingPage() {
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
        "@id":
          "https://www.softreetechnology.com/services/web-application-penetration-testing/#breadcrumb",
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
          {
            "@type": "ListItem",
            position: 4,
            name: "Web Application Penetration Testing",
            item: "https://www.softreetechnology.com/services/web-application-penetration-testing/",
          },
        ],
      },
      {
        "@type": "Service",
        "@id":
          "https://www.softreetechnology.com/services/web-application-penetration-testing/#service",
        name: "Web Application Penetration Testing",
        serviceType: "Web Application Penetration Testing & Application Security Assessment",
        provider: {
          "@id": "https://www.softreetechnology.com/#organization",
        },
        description:
          "Identify security vulnerabilities in web applications with Softree. Assess authentication, access controls, APIs, and application logic with actionable security findings.",
        areaServed: "Worldwide",
        url: "https://www.softreetechnology.com/services/web-application-penetration-testing/",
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

      <WebApplicationPenetrationHero />

      <TrustedBrandsMarquee
        surface="transparent"
        description="Enterprise engineering and security teams partner with Softree for structured web application penetration testing, clear security findings, and practical remediation guidance."
        className="!py-8 sm:!py-10 lg:!py-12 [&_>_div]:!px-5 sm:[&_>_div]:!px-8 lg:[&_>_div]:!px-10"
      />

      <WebApplicationPenetrationReverseStickyScroll />

      <WebApplicationPenetrationArchitecture />

      <WebApplicationPenetrationMethodology />

      <WebApplicationPenetrationTechStack />

      <WebApplicationPenetrationDeliverables />

      <WebApplicationPenetrationEngagementModels />

      <WebApplicationPenetrationWhyChoose />

      <TrustRecognitionSection
        bgClassName="bg-transparent"
        className="!py-8 sm:!py-10 lg:!py-12"
        containerClassName="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
      />

      <div className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <ClutchRiskFreeTrialSection className="!mb-0" />
      </div>

      <WebApplicationPenetrationFAQ />

      <LightContactSection
        className="py-8 sm:py-10 lg:py-12"
        headlineLead="Request Web Application"
        headlineAccent="Penetration Testing"
        body="Share your web application architecture, authentication roles, API scope, and assessment timeline with Softree's team to define an authorized testing plan."
        messagePlaceholder="Share your web application URLs/type, authentication roles, API integrations, or target assessment timeline..."
      />

      <Footer />
    </main>
  );
}
