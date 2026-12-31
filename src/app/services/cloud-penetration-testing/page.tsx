import type { Metadata } from "next";
import dynamic from "next/dynamic";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import { applyPageOg } from "@/lib/site-metadata";
import CloudPentestHero from "./components/CloudPentestHero";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import CloudPentestReverseStickyScroll from "./components/ReverseStickyScroll/CloudPentestReverseStickyScroll";
import CloudPentestArchitecture from "./components/CloudPentestArchitecture";
import CloudPentestTestingMethodology from "./components/CloudPentestTestingMethodology";
import CloudPentestDeliverables from "./components/CloudPentestDeliverables";
import CloudPentestTechStack from "./components/CloudPentestTechStack";
import CloudPentestEngagementModels from "./components/CloudPentestEngagementModels";
import CloudPentestWhyChoose from "./components/CloudPentestWhyChoose";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";
import CloudPentestFAQ from "./components/CloudPentestFAQ";

const LightContactSection = dynamic(
  () => import("@/components/homepage-light/LightContactSection"),
  { ssr: true }
);

export const metadata: Metadata = applyPageOg(
  "/services/cloud-penetration-testing",
  {
    title: {
      absolute: "Cloud Penetration Testing Services | Softree",
    },
    description:
      "Partner with Softree for enterprise Cloud Penetration Testing, manual VAPT, cloud hardening across Azure, AWS, and GCP, and DevSecOps audits. Book a scoping call.",
    keywords: [
      "Cloud Penetration Testing",
      "Cloud Penetration Testing Services",
      "Cloud Security Assessment Partner",
      "Vulnerability Assessment and Penetration Testing",
      "Cloud & API Security Testing",
      "Enterprise Cloud Security Audits",
    ],
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: "https://www.softreetechnology.com/services/cloud-penetration-testing/",
    },
    openGraph: {
      title: "Cloud Penetration Testing Services | Softree",
      description:
        "Partner with Softree for enterprise Cloud Penetration Testing, manual VAPT, cloud hardening across Azure, AWS, and GCP, and DevSecOps audits. Book a scoping call.",
      url: "https://www.softreetechnology.com/services/cloud-penetration-testing/",
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Cloud Penetration Testing Services | Softree",
      description:
        "Enterprise Cloud Penetration Testing, manual VAPT, and cloud security assessment services by Softree Technology.",
    },
  }
);

export default function CloudPenetrationTestingPage() {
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
        "@id": "https://www.softreetechnology.com/services/cloud-penetration-testing/#breadcrumb",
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
            name: "Cloud Penetration Testing",
            item: "https://www.softreetechnology.com/services/cloud-penetration-testing/",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.softreetechnology.com/services/cloud-penetration-testing/#service",
        name: "Cloud Penetration Testing Services",
        serviceType: "Cloud Penetration Testing & Security Assessment",
        provider: {
          "@id": "https://www.softreetechnology.com/#organization",
        },
        description:
          "Specialized cloud penetration testing, vulnerability assessment, and adversary-grade security engineering for cloud infrastructure, APIs, and enterprise applications.",
        areaServed: "Worldwide",
        url: "https://www.softreetechnology.com/services/cloud-penetration-testing/",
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

      <CloudPentestHero />

      <TrustedBrandsMarquee
        surface="transparent"
        description="Enterprise engineering, Microsoft, and security teams partner with Softree for disciplined delivery, manual penetration testing, and hardened production architectures."
        className="!py-8 sm:!py-10 lg:!py-12 [&_>_div]:!px-5 sm:[&_>_div]:!px-8 lg:[&_>_div]:!px-10"
      />

      <CloudPentestReverseStickyScroll />

      <CloudPentestArchitecture />

      <CloudPentestTestingMethodology />

      <CloudPentestTechStack />

      <CloudPentestDeliverables />

      <CloudPentestEngagementModels />

      <CloudPentestWhyChoose />

      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>

      <CloudPentestFAQ />

      <LightContactSection
        className="py-8 sm:py-10 lg:py-12"
        headlineLead="Start Your Penetration Test with"
        headlineAccent="Softree's Security Team"
        body="Schedule a scoping call with Softree's cybersecurity specialists to align on penetration testing, cloud and Microsoft platform audits, and target compliance timelines."
        messagePlaceholder="Share your web applications, APIs, cloud accounts (Azure/AWS/GCP), Microsoft 365 scope, or target audit deadline..."
      />

      <Footer />
    </main>
  );
}
