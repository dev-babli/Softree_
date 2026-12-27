import type { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import Footer from "@/components/sections/footer";
import { applyPageOg } from "@/lib/site-metadata";
import AlteryxToMicrosoftFabricHero from "./components/AlteryxToMicrosoftFabricHero";
import AlteryxToMicrosoftFabricTrustedBrandsMarquee from "./components/AlteryxToMicrosoftFabricTrustedBrandsMarquee";
import AlteryxToMicrosoftFabricAIReadinessBanner from "./components/AlteryxToMicrosoftFabricAIReadinessBanner";
import { AlteryxToMicrosoftFabricServices } from "./components/AlteryxToMicrosoftFabricServices";
import { AlteryxToMicrosoftFabricStickyScroll } from "./components/AlteryxToMicrosoftFabricStickyScroll";
import { AlteryxToMicrosoftFabricSuccessStories } from "./components/AlteryxToMicrosoftFabricSuccessStories";
import { AlteryxToMicrosoftFabricTechnologyStack } from "./components/AlteryxToMicrosoftFabricTechnologyStack";
import { AlteryxToMicrosoftFabricWhyChooseWithTestimonials } from "./components/AlteryxToMicrosoftFabricWhyChooseWithTestimonials";
import { AlteryxToMicrosoftFabricFAQ } from "./components/AlteryxToMicrosoftFabricFAQ";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = applyPageOg(
  "/services/alteryx-to-microsoft-fabric",
  {
    title: {
      absolute: "Alteryx to Microsoft Fabric Migration Services | Softree Technology",
    },
    description:
      "Modernize your data workflows with Softree Technology's Alteryx to Microsoft Fabric migration services. Transition Alteryx workflows, macros, and data preparation into scalable Fabric Data Factory pipelines, Dataflows Gen2, Spark notebooks, and OneLake.",
    keywords: [
      "Alteryx to Microsoft Fabric Migration",
      "Alteryx to Microsoft Fabric Migration Services",
      "Alteryx Migration Services",
      "Alteryx Workflow Migration",
      "Alteryx to Microsoft Fabric Conversion",
      "Alteryx Data Migration",
      "Microsoft Fabric Data Migration",
      "Alteryx Workflow Modernization",
      "Alteryx to Fabric Migration",
    ],
    openGraph: {
      title: "Alteryx to Microsoft Fabric Migration Services | Softree Technology",
      description:
        "Modernize your data workflows with Softree Technology's Alteryx to Microsoft Fabric migration services. Transition Alteryx workflows, macros, and data preparation into scalable Fabric pipelines, Dataflows Gen2, and OneLake.",
      url: "https://www.softreetechnology.com/services/alteryx-to-microsoft-fabric",
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Alteryx to Microsoft Fabric Migration Services | Softree Technology",
      description:
        "Modernize your data workflows with Softree Technology's Alteryx to Microsoft Fabric migration services. Transition Alteryx workflows, macros, and data preparation into scalable Fabric pipelines, Dataflows Gen2, and OneLake.",
    },
    alternates: {
      canonical: "https://www.softreetechnology.com/services/alteryx-to-microsoft-fabric",
    },
  },
  "Softree Technology"
);

export default function AlteryxToMicrosoftFabricMigrationPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Alteryx to Microsoft Fabric Migration Services",
              description:
                "End-to-end Alteryx to Microsoft Fabric migration services covering workflow and macro assessment, transformation logic conversion, Data Factory and Dataflows Gen2 development, Fabric Notebooks, OneLake Lakehouse and Warehouse integration, and data validation.",
              provider: {
                "@type": "Organization",
                name: "Softree Technology",
                url: "https://www.softreetechnology.com",
              },
              serviceType: "Data Engineering & Analytics Platform Migration",
              areaServed: "Worldwide",
              url: "https://www.softreetechnology.com/services/alteryx-to-microsoft-fabric",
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
                  name: "Alteryx to Microsoft Fabric Migration Services",
                  item: "https://www.softreetechnology.com/services/alteryx-to-microsoft-fabric",
                },
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "VideoObject",
              "@id":
                "https://www.softreetechnology.com/services/alteryx-to-microsoft-fabric#video",
              name: "Alteryx to Microsoft Fabric Migration Services Overview",
              description:
                "Learn how Softree Technology executes Alteryx to Microsoft Fabric migration, modernizing Alteryx workflows, macros, and data pipelines into OneLake, Dataflows Gen2, and Fabric Notebooks.",
              thumbnailUrl: [
                "https://www.softreetechnology.com/ai-development-service-video/ai-agent-video-poster.webp",
                "https://www.softreetechnology.com/og-image.png",
              ],
              uploadDate: "2025-01-15T08:00:00+00:00",
              contentUrl:
                "https://www.softreetechnology.com/ai-development-service-video/RAG-video.mp4",
              embedUrl:
                "https://www.softreetechnology.com/services/alteryx-to-microsoft-fabric",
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
      <AlteryxToMicrosoftFabricHero />

      {/* 2. Trusted Brands Marquee */}
      <AlteryxToMicrosoftFabricTrustedBrandsMarquee />

      {/* 3. AI Readiness Banner */}
      <AlteryxToMicrosoftFabricAIReadinessBanner />

      {/* 4. Alteryx Migration Services */}
      <AlteryxToMicrosoftFabricServices />

      {/* 5. Alteryx Migration Sticky Scroll */}
      <AlteryxToMicrosoftFabricStickyScroll />

      {/* 6. Migration Success Stories */}
      <AlteryxToMicrosoftFabricSuccessStories />

      {/* 7. Technology Stack */}
      <AlteryxToMicrosoftFabricTechnologyStack />

      {/* 8. Why Choose Softree with Testimonials */}
      <AlteryxToMicrosoftFabricWhyChooseWithTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>

      {/* 9. Alteryx Migration FAQ */}
      <AlteryxToMicrosoftFabricFAQ />

      {/* 10. Global CTA */}
      <LightContactSection />

      {/* 11. Global Footer */}
      <Footer />
    </main>
  );
}
