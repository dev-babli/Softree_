import { applyPageOg } from "@/lib/site-metadata";
import React from 'react';
import { Metadata } from 'next';
import NavigationClient from '@/components/sections/navigation-client';
import Footer from '@/components/sections/footer';

import DataStageToDatabricksHero from './components/DataStageToDatabricksHero';
import DataStageToDatabricksAIReadinessBanner from './components/DataStageToDatabricksAIReadinessBanner';
import { DataStageToDatabricksServices } from './components/DataStageToDatabricksServices';
import DataStageToDatabricksSlider from './components/DataStageToDatabricksSlider';
import DataStageToDatabricksCaseStudies from './components/DataStageToDatabricksCaseStudies';
import DataStageToDatabricksTechnologyStack from './components/DataStageToDatabricksTechnologyStack';
import DataStageToDatabricksWhyChoose from './components/DataStageToDatabricksWhyChoose';
import DataStageToDatabricksFAQ from './components/DataStageToDatabricksFAQ';
import TrustedBrandsMarquee from '@/app/services/offshore-power-platform-development/trust';
import dynamic from 'next/dynamic';
import TrustRecognitionSection from '@/components/homepage-light/TrustRecognitionSection';
import ClutchRiskFreeTrialSection from '@/components/sections/ClutchRiskFreeTrialSection';

const LightContactSection = dynamic(() => import('@/components/homepage-light/LightContactSection'), { ssr: true });

export const metadata: Metadata = applyPageOg("/services/ibm-datastage-to-databricks", {
  title: {
    absolute: "IBM DataStage to Databricks Migration Services | Softree",
  },
  description:
    "Offshore IBM DataStage to Databricks migration services. Convert .dsx jobs, Transformer stages, and Sequence workflows to PySpark & Delta Lake with zero downtime.",
  keywords: [
    // Primary keyword
    "IBM DataStage to Databricks Migration",

    // Secondary keywords
    "Offshore DataStage to Databricks Migration",
    "DataStage to Databricks Migration Services",
    "Migrate IBM DataStage to Databricks Lakehouse",
    "Convert DataStage DSX to PySpark",
    "InfoSphere DataStage Modernization",
    "DataStage Parallel Jobs to Delta Live Tables",
    "DataStage Sequence Jobs to Databricks Workflows",
    "DataStage Transformer Stage to Spark SQL",
    "Unity Catalog Migration for DataStage",
    "Delta Lake ETL Migration Services",
    "Offshore Databricks Data Engineers",
    "White-Label DataStage Migration Partner",
    "Databricks Lakeflow Pipeline Conversion",
    "DataStage Dual-Run Parity Validation",
  ],
  alternates: {
    canonical: "https://www.softreetechnology.com/services/ibm-datastage-to-databricks",
  },
  openGraph: {
    title: "IBM DataStage to Databricks Migration Services | Softree",
    description:
      "Modernize IBM InfoSphere DataStage parallel jobs, .dsx workflows, and BASIC routines onto Databricks Lakehouse with Softree's offshore data engineers.",
    url: "https://www.softreetechnology.com/services/ibm-datastage-to-databricks",
    siteName: "Softree Technology",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IBM DataStage to Databricks Migration Services | Softree",
    description:
      "Modernize IBM InfoSphere DataStage parallel jobs, .dsx workflows, and BASIC routines onto Databricks Lakehouse with Softree's offshore data engineers.",
  },
});

export default function IbmDataStageToDatabricksPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.softreetechnology.com/#organization",
        "name": "Softree Technology",
        "url": "https://www.softreetechnology.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.softreetechnology.com/logo/Softree-Technology-Final-Logo.png",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.softreetechnology.com/services/ibm-datastage-to-databricks#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.softreetechnology.com/",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": "https://www.softreetechnology.com/services",
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "IBM DataStage to Databricks Migration",
            "item": "https://www.softreetechnology.com/services/ibm-datastage-to-databricks",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.softreetechnology.com/services/ibm-datastage-to-databricks#service",
        "name": "Offshore IBM DataStage to Databricks Migration Services",
        "description":
          "Offshore IBM DataStage to Databricks migration services. Convert .dsx jobs, Transformer stages, and Sequence workflows into PySpark, Delta Live Tables, and Unity Catalog.",
        "provider": {
          "@id": "https://www.softreetechnology.com/#organization",
        },
        "serviceType": "Offshore ETL Modernization & Lakehouse Migration Services",
        "areaServed": "Worldwide",
      },
      {
        "@type": "VideoObject",
        "@id": "https://www.softreetechnology.com/services/ibm-datastage-to-databricks#video",
        "name": "IBM DataStage to Databricks Migration Overview",
        "description":
          "Discover how Softree Technology's offshore data engineers convert IBM InfoSphere DataStage .dsx jobs, Transformer stages, and Sequence workflows into PySpark and Delta Lake on Databricks.",
        "thumbnailUrl": [
          "https://www.softreetechnology.com/og-image.png"
        ],
        "uploadDate": "2025-01-15T08:00:00+00:00",
        "contentUrl": "https://www.softreetechnology.com/ai-development-service-video/RAG-video.mp4",
        "embedUrl": "https://www.softreetechnology.com/services/ibm-datastage-to-databricks",
        "duration": "PT18S",
        "publisher": {
          "@type": "Organization",
          "name": "Softree Technology",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.softreetechnology.com/logo/Softree-Technology-Final-Logo.png",
          },
        },
      },
    ],
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-zinc-50 via-white to-zinc-50 text-slate-900 selection:bg-orange-500 selection:text-white overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <NavigationClient />

      {/* 1. Hero Section */}
      <DataStageToDatabricksHero />

      {/* 1.5 Trusted By Marquee */}
      <TrustedBrandsMarquee />

      {/* 2. AI & Lakehouse Readiness Banner */}
      <DataStageToDatabricksAIReadinessBanner />

      {/* 3. Services & Global Reach (Globe Component) */}
      <DataStageToDatabricksServices />

      {/* 4. Migration Slider (Sticky Scroll) */}
      <DataStageToDatabricksSlider />

      {/* 5. Case Studies (Success Stories) */}
      <DataStageToDatabricksCaseStudies />

      {/* 6. Tech Stack (Marquee Grid) */}
      <DataStageToDatabricksTechnologyStack />

      {/* 7. Why Choose & Testimonials */}
      <DataStageToDatabricksWhyChoose />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>

      {/* 8. FAQ */}
      <DataStageToDatabricksFAQ />

      {/* 9. Contact & Footer */}
      <LightContactSection />
      <Footer />
    </main>
  );
}
