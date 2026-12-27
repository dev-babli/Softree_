import type { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import Footer from "@/components/sections/footer";
import { applyPageOg } from "@/lib/site-metadata";
import IBMDataStageModernizationHero from "./components/IBMDataStageModernizationHero";
import IBMDataStageModernizationTrustedBrandsMarquee from "./components/IBMDataStageModernizationTrustedBrandsMarquee";
import IBMDataStageModernizationAIReadinessBanner from "./components/IBMDataStageModernizationAIReadinessBanner";
import { IBMDataStageModernizationServices } from "./components/IBMDataStageModernizationServices";
import { IBMDataStageModernizationStickyScroll } from "./components/IBMDataStageModernizationStickyScroll";
import { IBMDataStageModernizationSuccessStories } from "./components/IBMDataStageModernizationSuccessStories";
import { IBMDataStageModernizationTechnologyStack } from "./components/IBMDataStageModernizationTechnologyStack";
import { IBMDataStageModernizationWhyChooseWithTestimonials } from "./components/IBMDataStageModernizationWhyChooseWithTestimonials";
import { IBMDataStageModernizationFAQ } from "./components/IBMDataStageModernizationFAQ";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = applyPageOg(
  "/services/ibm-datastage-modernization",
  {
    title: {
      absolute: "IBM DataStage Modernization Services | Softree Technology",
    },
    description:
      "Modernize your legacy IBM DataStage environment with Softree Technology's IBM DataStage modernization services. Migrate DataStage ETL jobs, sequences, and transformation logic to Microsoft Fabric and cloud data platforms.",
    keywords: [
      "IBM DataStage Modernization Services",
      "IBM DataStage Modernization",
      "IBM DataStage Migration",
      "DataStage ETL Modernization",
      "IBM DataStage Cloud Migration",
      "DataStage to Microsoft Fabric",
      "IBM DataStage ETL Migration",
      "DataStage Job Migration",
      "Legacy ETL Modernization",
    ],
    openGraph: {
      title: "IBM DataStage Modernization Services | Softree Technology",
      description:
        "Modernize your legacy IBM DataStage environment with Softree Technology's IBM DataStage modernization services. Migrate DataStage ETL jobs, sequences, and transformation logic to Microsoft Fabric and cloud data platforms.",
      url: "https://www.softreetechnology.com/services/ibm-datastage-modernization",
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "IBM DataStage Modernization Services | Softree Technology",
      description:
        "Modernize your legacy IBM DataStage environment with Softree Technology's IBM DataStage modernization services. Migrate DataStage ETL jobs, sequences, and transformation logic to Microsoft Fabric and cloud data platforms.",
    },
    alternates: {
      canonical:
        "https://www.softreetechnology.com/services/ibm-datastage-modernization",
    },
  },
  "Softree Technology"
);

export default function IBMDataStageModernizationPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "IBM DataStage Modernization Services",
              description:
                "End-to-end IBM DataStage modernization services covering DataStage environment assessment, ETL job and sequence conversion, DataStage to Microsoft Fabric migration, business logic preservation, data parity validation, and phased deployment.",
              provider: {
                "@type": "Organization",
                name: "Softree Technology",
                url: "https://www.softreetechnology.com",
              },
              serviceType: "Data Engineering & Legacy ETL Modernization",
              areaServed: "Worldwide",
              url: "https://www.softreetechnology.com/services/ibm-datastage-modernization",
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
                  name: "IBM DataStage Modernization Services",
                  item: "https://www.softreetechnology.com/services/ibm-datastage-modernization",
                },
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "VideoObject",
              "@id":
                "https://www.softreetechnology.com/services/ibm-datastage-modernization#video",
              name: "IBM DataStage Modernization Services Overview",
              description:
                "Learn how Softree Technology executes IBM DataStage modernization, migrating DataStage ETL jobs, sequences, and transformation logic to Microsoft Fabric and cloud data platforms.",
              thumbnailUrl: [
                "https://www.softreetechnology.com/ai-development-service-video/ai-agent-video-poster.webp",
                "https://www.softreetechnology.com/og-image.png",
              ],
              uploadDate: "2025-01-15T08:00:00+00:00",
              contentUrl:
                "https://www.softreetechnology.com/ai-development-service-video/RAG-video.mp4",
              embedUrl:
                "https://www.softreetechnology.com/services/ibm-datastage-modernization",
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
      <IBMDataStageModernizationHero />

      {/* 2. Trusted Brands Marquee */}
      <IBMDataStageModernizationTrustedBrandsMarquee />

      {/* 3. AI Readiness Banner */}
      <IBMDataStageModernizationAIReadinessBanner />

      {/* 4. IBM DataStage Modernization Services */}
      <IBMDataStageModernizationServices />

      {/* 5. IBM DataStage Modernization Sticky Scroll */}
      <IBMDataStageModernizationStickyScroll />

      {/* 6. Migration Success Stories */}
      <IBMDataStageModernizationSuccessStories />

      {/* 7. Technology Stack */}
      <IBMDataStageModernizationTechnologyStack />

      {/* 8. Why Choose Softree with Testimonials */}
      <IBMDataStageModernizationWhyChooseWithTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>

      {/* 9. IBM DataStage Modernization FAQ */}
      <IBMDataStageModernizationFAQ />

      {/* 10. Global CTA */}
      <LightContactSection />

      {/* 11. Global Footer */}
      <Footer />
    </main>
  );
}
