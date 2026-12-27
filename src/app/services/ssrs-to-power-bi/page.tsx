import type { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import Footer from "@/components/sections/footer";
import { applyPageOg } from "@/lib/site-metadata";
import SSRSToPowerBIHero from "./components/SSRSToPowerBIHero";
import SSRSToPowerBITrustedBrandsMarquee from "./components/SSRSToPowerBITrustedBrandsMarquee";
import SSRSToPowerBIAIReadinessBanner from "./components/SSRSToPowerBIAIReadinessBanner";
import { SSRSToPowerBIServices } from "./components/SSRSToPowerBIServices";
import { SSRSToPowerBIStickyScroll } from "./components/SSRSToPowerBIStickyScroll";
import { SSRSToPowerBISuccessStories } from "./components/SSRSToPowerBISuccessStories";
import { SSRSToPowerBITechnologyStack } from "./components/SSRSToPowerBITechnologyStack";
import { SSRSToPowerBIWhyChooseWithTestimonials } from "./components/SSRSToPowerBIWhyChooseWithTestimonials";
import { SSRSToPowerBIFAQ } from "./components/SSRSToPowerBIFAQ";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = applyPageOg(
  "/services/ssrs-to-power-bi",
  {
    title: {
      absolute: "SSRS to Power BI Migration Services | Softree Technology",
    },
    description:
      "Modernize your reporting environment with Softree Technology's SSRS to Power BI migration services. Transition SQL Server Reporting Services RDL reports, expressions, and shared datasets into interactive Power BI dashboards and Paginated Reports.",
    keywords: [
      "SSRS to Power BI Migration Services",
      "SSRS to Power BI Migration",
      "SSRS Migration Services",
      "SQL Server Reporting Services Migration",
      "SSRS Report Migration",
      "RDL to Power BI",
      "Power BI Paginated Reports",
      "Microsoft Power BI Migration",
      "SSRS Modernization Services",
    ],
    openGraph: {
      title: "SSRS to Power BI Migration Services | Softree Technology",
      description:
        "Modernize your reporting environment with Softree Technology's SSRS to Power BI migration services. Transition SQL Server Reporting Services RDL reports, expressions, and shared datasets into interactive Power BI dashboards and Paginated Reports.",
      url: "https://www.softreetechnology.com/services/ssrs-to-power-bi",
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "SSRS to Power BI Migration Services | Softree Technology",
      description:
        "Modernize your reporting environment with Softree Technology's SSRS to Power BI migration services. Transition SQL Server Reporting Services RDL reports, expressions, and shared datasets into interactive Power BI dashboards and Paginated Reports.",
    },
    alternates: {
      canonical: "https://www.softreetechnology.com/services/ssrs-to-power-bi",
    },
  },
  "Softree Technology"
);

export default function SSRSToPowerBIMigrationPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "SSRS to Power BI Migration Services",
              description:
                "End-to-end SQL Server Reporting Services (SSRS) to Microsoft Power BI migration services covering RDL report assessment, interactive dashboard and Paginated Report modernization, DAX and Power Query M conversion, semantic modeling, Row-Level Security, and validation.",
              provider: {
                "@type": "Organization",
                name: "Softree Technology",
                url: "https://www.softreetechnology.com",
              },
              serviceType: "Business Intelligence & Data Analytics Migration",
              areaServed: "Worldwide",
              url: "https://www.softreetechnology.com/services/ssrs-to-power-bi",
            },
            {
              "@context": "https://schema.org",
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
                  name: "SSRS to Power BI Migration Services",
                  item: "https://www.softreetechnology.com/services/ssrs-to-power-bi",
                },
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "VideoObject",
              "@id":
                "https://www.softreetechnology.com/services/ssrs-to-power-bi#video",
              name: "SSRS to Power BI Migration Services Overview",
              description:
                "Learn how Softree Technology executes SQL Server Reporting Services (SSRS) to Microsoft Power BI migration, converting RDL reports, shared datasets, and expressions into interactive dashboards and Power BI Paginated Reports.",
              thumbnailUrl: [
                "https://www.softreetechnology.com/ai-development-service-video/ai-agent-video-poster.webp",
                "https://www.softreetechnology.com/og-image.png",
              ],
              uploadDate: "2025-01-15T08:00:00+00:00",
              contentUrl:
                "https://www.softreetechnology.com/ai-development-service-video/RAG-video.mp4",
              embedUrl:
                "https://www.softreetechnology.com/services/ssrs-to-power-bi",
              duration: "PT18S",
              publisher: {
                "@type": "Organization",
                name: "Softree Technology",
                logo: {
                  "@type": "ImageObject",
                  url: "https://www.softreetechnology.com/logo/Softree-Technology-Final-Logo.png",
                },
              },
            },
          ]),
        }}
      />

      <NavigationClient />

      {/* 1. Hero Section */}
      <SSRSToPowerBIHero />

      {/* 2. Trusted Brands Marquee */}
      <SSRSToPowerBITrustedBrandsMarquee />

      {/* 3. AI Readiness Banner */}
      <SSRSToPowerBIAIReadinessBanner />

      {/* 4. SSRS Migration Services */}
      <SSRSToPowerBIServices />

      {/* 5. SSRS Migration Sticky Scroll */}
      <SSRSToPowerBIStickyScroll />

      {/* 6. Migration Success Stories */}
      <SSRSToPowerBISuccessStories />

      {/* 7. Technology Stack */}
      <SSRSToPowerBITechnologyStack />

      {/* 8. Why Choose Softree with Testimonials */}
      <SSRSToPowerBIWhyChooseWithTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>

      {/* 9. SSRS Migration FAQ */}
      <SSRSToPowerBIFAQ />

      {/* 10. Global CTA */}
      <LightContactSection />

      {/* 11. Global Footer */}
      <Footer />
    </main>
  );
}
