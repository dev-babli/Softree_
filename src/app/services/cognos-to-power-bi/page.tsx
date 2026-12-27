import type { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import Footer from "@/components/sections/footer";
import { applyPageOg } from "@/lib/site-metadata";
import CognosToPowerBIHero from "./hero";
import CognosToPowerBITrustedBrandsMarquee from "./components/CognosToPowerBITrustedBrandsMarquee";
import CognosToPowerBIAIReadinessBanner from "./components/CognosToPowerBIAIReadinessBanner";
import { CognosToPowerBIServices } from "./components/CognosToPowerBIServices";
import { CognosToPowerBIStickyScroll } from "./components/CognosToPowerBIStickyScroll";
import { CognosToPowerBISuccessStories } from "./components/CognosToPowerBISuccessStories";
import { CognosToPowerBITechnologyStack } from "./components/CognosToPowerBITechnologyStack";
import { CognosToPowerBIWhyChooseWithTestimonials } from "./components/CognosToPowerBIWhyChooseWithTestimonials";
import { CognosToPowerBIFAQ } from "./components/CognosToPowerBIFAQ";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = applyPageOg(
  "/services/cognos-to-power-bi",
  {
    title: {
      absolute: "Cognos to Power BI Migration Services | Softree Technology",
    },
    description:
      "Modernize your business intelligence environment with Softree Technology's Cognos to Power BI migration services. Transition IBM Cognos reports, Framework Manager models, and calculations into scalable Power BI.",
    keywords: [
      "Cognos to Power BI Migration Services",
      "Cognos to Power BI Migration",
      "IBM Cognos to Power BI",
      "Cognos Report Migration",
      "Cognos BI Migration Services",
      "Cognos to Power BI Conversion",
      "Power BI Migration Services",
      "IBM Cognos Migration",
      "Framework Manager to Power BI",
      "Power BI Development Services",
    ],
    openGraph: {
      title: "Cognos to Power BI Migration Services | Softree Technology",
      description:
        "Modernize your business intelligence environment with Softree Technology's Cognos to Power BI migration services. Transition IBM Cognos reports, Framework Manager models, and calculations into scalable Power BI.",
      url: "https://www.softreetechnology.com/services/cognos-to-power-bi",
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Cognos to Power BI Migration Services | Softree Technology",
      description:
        "Modernize your business intelligence environment with Softree Technology's Cognos to Power BI migration services. Transition IBM Cognos reports, Framework Manager models, and calculations into scalable Power BI.",
    },
    alternates: {
      canonical: "https://www.softreetechnology.com/services/cognos-to-power-bi",
    },
  },
  "Softree Technology"
);

export default function CognosToPowerBIMigrationPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Cognos to Power BI Migration Services",
              description:
                "End-to-end IBM Cognos to Microsoft Power BI migration services covering Content Store assessment, Framework Manager conversion, DAX transformation, report modernization, Row-Level Security, and validation.",
              provider: {
                "@type": "Organization",
                name: "Softree Technology",
                url: "https://www.softreetechnology.com",
              },
              serviceType: "Business Intelligence & Data Analytics Migration",
              areaServed: "Worldwide",
              url: "https://www.softreetechnology.com/services/cognos-to-power-bi",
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
                  name: "Cognos to Power BI Migration Services",
                  item: "https://www.softreetechnology.com/services/cognos-to-power-bi",
                },
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "VideoObject",
              "@id":
                "https://www.softreetechnology.com/services/cognos-to-power-bi#video",
              name: "Cognos to Power BI Migration Services Overview",
              description:
                "Learn how Softree Technology executes IBM Cognos to Microsoft Power BI migration, converting Framework Manager models, Cognos reports, and calculations into scalable Power BI.",
              thumbnailUrl: [
                "https://www.softreetechnology.com/ai-development-service-video/ai-agent-video-poster.webp",
                "https://www.softreetechnology.com/og-image.png",
              ],
              uploadDate: "2025-01-15T08:00:00+00:00",
              contentUrl:
                "https://www.softreetechnology.com/ai-development-service-video/RAG-video.mp4",
              embedUrl:
                "https://www.softreetechnology.com/services/cognos-to-power-bi",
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
      <CognosToPowerBIHero />

      {/* 2. Trusted Brands Marquee */}
      <CognosToPowerBITrustedBrandsMarquee />

      {/* 3. AI Readiness Banner */}
      <CognosToPowerBIAIReadinessBanner />

      {/* 4. Cognos Migration Services */}
      <CognosToPowerBIServices />

      {/* 5. Cognos Migration Sticky Scroll */}
      <CognosToPowerBIStickyScroll />

      {/* 6. Migration Success Stories */}
      <CognosToPowerBISuccessStories />

      {/* 7. Technology Stack */}
      <CognosToPowerBITechnologyStack />

      {/* 8. Why Choose Softree with Testimonials */}
      <CognosToPowerBIWhyChooseWithTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>

      {/* 9. Cognos Migration FAQ */}
      <CognosToPowerBIFAQ />

      {/* 10. Global CTA */}
      <LightContactSection />

      {/* 11. Global Footer */}
      <Footer />
    </main>
  );
}
