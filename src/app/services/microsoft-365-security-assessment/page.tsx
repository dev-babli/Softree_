import type { Metadata } from "next";
import dynamic from "next/dynamic";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import { applyPageOg } from "@/lib/site-metadata";
import M365SecurityHero from "./components/M365SecurityHero";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import M365SecurityReverseStickyScroll from "./components/ReverseStickyScroll/M365SecurityReverseStickyScroll";
import M365SecurityArchitecture from "./components/M365SecurityArchitecture";
import M365SecurityTestingMethodology from "./components/M365SecurityTestingMethodology";
import M365SecurityDeliverables from "./components/M365SecurityDeliverables";
import M365SecurityTechStack from "./components/M365SecurityTechStack";
import M365SecurityEngagementModels from "./components/M365SecurityEngagementModels";
import M365SecurityWhyChoose from "./components/M365SecurityWhyChoose";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";
import M365SecurityFAQ from "./components/M365SecurityFAQ";

const LightContactSection = dynamic(
  () => import("@/components/homepage-light/LightContactSection"),
  { ssr: true }
);

export const metadata: Metadata = applyPageOg(
  "/services/microsoft-365-security-assessment",
  {
    title: {
      absolute: "Microsoft 365 Security Assessment Services | Softree",
    },
    description:
      "Partner with Softree for Microsoft 365 security assessments across Entra ID, Exchange Online, SharePoint, Teams, Defender, and Purview. Schedule a scoping call.",
    keywords: [
      "Microsoft 365 Security Assessment",
      "Microsoft 365 Security Assessment Services",
      "Entra ID Conditional Access Review",
      "SharePoint & Teams Security Audit",
      "Microsoft 365 Tenant Hardening",
      "Microsoft 365 Security Review",
    ],
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: "https://www.softreetechnology.com/services/microsoft-365-security-assessment/",
    },
    openGraph: {
      title: "Microsoft 365 Security Assessment Services | Softree",
      description:
        "Partner with Softree for Microsoft 365 security assessments across Entra ID, Exchange Online, SharePoint, Teams, Defender, and Purview. Schedule a scoping call.",
      url: "https://www.softreetechnology.com/services/microsoft-365-security-assessment/",
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Microsoft 365 Security Assessment Services | Softree",
      description:
        "Microsoft 365 security assessments across Entra ID, Exchange Online, SharePoint, Teams, Defender, and Purview by Softree Technology.",
    },
  }
);

export default function Microsoft365SecurityAssessmentPage() {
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
        "@id": "https://www.softreetechnology.com/services/microsoft-365-security-assessment/#breadcrumb",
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
            name: "Microsoft 365 Security Assessment",
            item: "https://www.softreetechnology.com/services/microsoft-365-security-assessment/",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.softreetechnology.com/services/microsoft-365-security-assessment/#service",
        name: "Microsoft 365 Security Assessment Services",
        serviceType: "Microsoft 365 Security Assessment & Tenant Hardening",
        provider: {
          "@id": "https://www.softreetechnology.com/#organization",
        },
        description:
          "Microsoft 365 security assessments evaluating Entra ID, Exchange Online, SharePoint, Microsoft Teams, Defender, and Purview controls.",
        areaServed: "Worldwide",
        url: "https://www.softreetechnology.com/services/microsoft-365-security-assessment/",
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

      <M365SecurityHero />

      <TrustedBrandsMarquee
        surface="transparent"
        description="Enterprise engineering, Microsoft, and security teams partner with Softree for disciplined delivery, Microsoft 365 tenant assessments, and hardened cloud architectures."
        className="!py-8 sm:!py-10 lg:!py-12 [&_>_div]:!px-5 sm:[&_>_div]:!px-8 lg:[&_>_div]:!px-10"
      />

      <M365SecurityReverseStickyScroll />

      <M365SecurityArchitecture />

      <M365SecurityTestingMethodology />

      <M365SecurityTechStack />

      <M365SecurityDeliverables />

      <M365SecurityEngagementModels />

      <M365SecurityWhyChoose />

      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>

      <M365SecurityFAQ />

      <LightContactSection
        className="py-8 sm:py-10 lg:py-12"
        headlineLead="Start Your Microsoft 365 Security"
        headlineAccent="Assessment with Softree"
        body="Schedule a scoping call with Softree's security specialists to evaluate your Entra ID, Exchange Online, SharePoint, Teams, and Microsoft Purview controls."
        messagePlaceholder="Share your Microsoft 365 tenant scope, licensing tier, compliance goals, or target timeline..."
      />

      <Footer />
    </main>
  );
}
