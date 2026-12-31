import type { Metadata } from "next";
import dynamic from "next/dynamic";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import { applyPageOg } from "@/lib/site-metadata";
import CybersecurityServicesHero from "./components/CybersecurityServicesHero";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import PageSmoothScroller from "@/components/ui/page-smooth-scroller";
import CybersecurityReverseStickyScroll from "./components/ReverseStickyScroll/CybersecurityReverseStickyScroll";
import CybersecurityArchitecture from "./components/CybersecurityArchitecture";
import CybersecurityTestingMethodology from "./components/CybersecurityTestingMethodology";
import CybersecurityDeliverables from "./components/CybersecurityDeliverables";
import CybersecurityTechStack from "./components/CybersecurityTechStack";
import CybersecurityEngagementModels from "./components/CybersecurityEngagementModels";
import CybersecurityWhyChoose from "./components/CybersecurityWhyChoose";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";
import CybersecurityFAQ from "./components/CybersecurityFAQ";

const LightContactSection = dynamic(
  () => import("@/components/homepage-light/LightContactSection"),
  { ssr: true }
);

export const metadata: Metadata = applyPageOg(
  "/services/cybersecurity-services",
  {
    title: {
      absolute: "Cybersecurity Services & Penetration Testing | Softree",
    },
    description:
      "Partner with Softree for enterprise Cybersecurity Services, manual penetration testing, VAPT, cloud hardening, and DevSecOps audits. Book a scoping call.",
    keywords: [
      "Cybersecurity Services",
      "Penetration Testing Services",
      "Security Assessment Partner",
      "Vulnerability Assessment and Penetration Testing",
      "Cloud & API Security Testing",
      "Enterprise Cybersecurity Audits",
    ],
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: "https://www.softreetechnology.com/services/cybersecurity-services/",
    },
    openGraph: {
      title: "Cybersecurity Services & Penetration Testing | Softree",
      description:
        "Partner with Softree for enterprise Cybersecurity Services, manual penetration testing, VAPT, cloud hardening, and DevSecOps audits. Book a scoping call.",
      url: "https://www.softreetechnology.com/services/cybersecurity-services/",
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Cybersecurity Services & Penetration Testing | Softree",
      description:
        "Enterprise Cybersecurity Services, manual penetration testing, VAPT, and security assessment services by Softree Technology.",
    },
  }
);

export default function CybersecurityServicesPage() {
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
        "@id": "https://www.softreetechnology.com/services/cybersecurity-services/#breadcrumb",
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
            name: "Cybersecurity Services",
            item: "https://www.softreetechnology.com/services/cybersecurity-services/",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.softreetechnology.com/services/cybersecurity-services/#service",
        name: "Cybersecurity Services",
        serviceType: "Penetration Testing & Security Assessment",
        provider: {
          "@id": "https://www.softreetechnology.com/#organization",
        },
        description:
          "Specialized penetration testing, vulnerability assessment, and adversary-grade security engineering for enterprise applications, APIs, and cloud infrastructure.",
        areaServed: "Worldwide",
        url: "https://www.softreetechnology.com/services/cybersecurity-services/",
      },
    ],
  };

  return (
    <PageSmoothScroller>
      <main className="relative min-h-screen overflow-x-clip bg-white selection:bg-orange-500 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        <NavigationClient />

        <CybersecurityServicesHero />

        <TrustedBrandsMarquee
          surface="transparent"
          title="Trusted by Businesses for Technical Excellence"
          description="Technical expertise and a structured approach are essential when evaluating digital security. We bring experience across modern technology environments to help businesses assess their security requirements and address potential vulnerabilities."
          className="!py-8 sm:!py-10 lg:!py-12 [&_>_div]:!px-5 sm:[&_>_div]:!px-8 lg:[&_>_div]:!px-10"
        />

        <CybersecurityReverseStickyScroll />

        <CybersecurityArchitecture />

        <CybersecurityTestingMethodology />

        <CybersecurityTechStack />

        <CybersecurityDeliverables />

        <CybersecurityEngagementModels />

        <CybersecurityWhyChoose />

        <TrustRecognitionSection bgClassName="bg-white" />
        <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <ClutchRiskFreeTrialSection className="!mb-0" />
          </div>
        </div>

        <CybersecurityFAQ />

        <LightContactSection
          className="py-8 sm:py-10 lg:py-12"
          headlineLead="Start Your Penetration Test with"
          headlineAccent="Softree's Security Team"
          body="Schedule a scoping call with Softree's cybersecurity specialists to align on penetration testing, cloud and Microsoft platform audits, and target compliance timelines."
          messagePlaceholder="Share your web applications, APIs, cloud accounts (Azure/AWS/GCP), Microsoft 365 scope, or target audit deadline..."
        />

        <Footer />
      </main>
    </PageSmoothScroller>
  );
}
