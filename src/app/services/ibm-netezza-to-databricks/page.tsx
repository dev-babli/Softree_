import { applyPageOg } from "@/lib/site-metadata";
import React from 'react';
import { Metadata } from 'next';
import NavigationClient from '@/components/sections/navigation-client';
import Footer from '@/components/sections/footer';

import NetezzaToDatabricksHero from './components/NetezzaToDatabricksHero';
import NetezzaToDatabricksAIReadinessBanner from './components/NetezzaToDatabricksAIReadinessBanner';
import { NetezzaToDatabricksServices } from './components/NetezzaToDatabricksServices';
import NetezzaToDatabricksSlider from './components/NetezzaToDatabricksSlider';
import NetezzaToDatabricksCaseStudies from './components/NetezzaToDatabricksCaseStudies';
import NetezzaToDatabricksTechnologyStack from './components/NetezzaToDatabricksTechnologyStack';
import NetezzaToDatabricksWhyChoose from './components/NetezzaToDatabricksWhyChoose';
import NetezzaToDatabricksFAQ from './components/NetezzaToDatabricksFAQ';
import TrustedBrandsMarquee from '@/app/services/offshore-power-platform-development/trust';
import dynamic from 'next/dynamic';
import TrustRecognitionSection from '@/components/homepage-light/TrustRecognitionSection';
import ClutchRiskFreeTrialSection from '@/components/sections/ClutchRiskFreeTrialSection';

const LightContactSection = dynamic(() => import('@/components/homepage-light/LightContactSection'), { ssr: true });

export const metadata: Metadata = applyPageOg("/services/ibm-netezza-to-databricks", {
  title: {
    absolute: "IBM Netezza to Databricks Migration Services | Softree",
  },
  description:
    "Offshore IBM Netezza to Databricks migration services. Convert nzsql, NZPLSQL procedures, and nzload pipelines to Delta Lake & Unity Catalog with zero downtime.",
  keywords: [
    // Primary keyword
    "IBM Netezza to Databricks Migration",

    // Secondary keywords
    "Offshore Netezza to Databricks Migration",
    "Netezza to Databricks Migration Services",
    "Migrate IBM Netezza to Databricks Lakehouse",
    "Netezza nzsql to Spark SQL Conversion",
    "NZPLSQL Stored Procedures to PySpark",
    "Netezza nzload to Databricks Auto Loader",
    "Netezza PureData Modernization",
    "Netezza Zone Maps to Liquid Clustering",
    "Unity Catalog Migration for Netezza",
    "Delta Lake Migration Services",
    "Offshore Databricks Data Engineers",
    "White-Label Netezza Migration Partner",
    "Databricks Photon Query Optimization",
    "Netezza Dual-Run Parity Validation",
  ],
  alternates: {
    canonical: "https://www.softreetechnology.com/services/ibm-netezza-to-databricks",
  },
  openGraph: {
    title: "IBM Netezza to Databricks Migration Services | Softree",
    description:
      "Modernize IBM Netezza nzsql, NZPLSQL procedures, and nzload pipelines onto Databricks Lakehouse with Softree's dedicated offshore data engineering squads.",
    url: "https://www.softreetechnology.com/services/ibm-netezza-to-databricks",
    siteName: "Softree Technology",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IBM Netezza to Databricks Migration Services | Softree",
    description:
      "Modernize IBM Netezza nzsql, NZPLSQL procedures, and nzload pipelines onto Databricks Lakehouse with Softree's dedicated offshore data engineering squads.",
  },
});

export default function IbmNetezzaToDatabricksPage() {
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
        "@id": "https://www.softreetechnology.com/services/ibm-netezza-to-databricks#breadcrumb",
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
            "name": "IBM Netezza to Databricks Migration",
            "item": "https://www.softreetechnology.com/services/ibm-netezza-to-databricks",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.softreetechnology.com/services/ibm-netezza-to-databricks#service",
        "name": "Offshore IBM Netezza to Databricks Migration Services",
        "description":
          "Offshore IBM Netezza to Databricks migration services. Convert nzsql, NZPLSQL stored procedures, and nzload pipelines into Delta Lake, Spark SQL, and Unity Catalog.",
        "provider": {
          "@id": "https://www.softreetechnology.com/#organization",
        },
        "serviceType": "Offshore Data Warehouse & Lakehouse Migration Services",
        "areaServed": "Worldwide",
      },
      {
        "@type": "VideoObject",
        "@id": "https://www.softreetechnology.com/services/ibm-netezza-to-databricks#video",
        "name": "IBM Netezza to Databricks Migration Overview",
        "description":
          "Discover how Softree Technology's offshore data engineers migrate IBM Netezza nzsql scripts, NZPLSQL stored procedures, and nzload pipelines to Databricks Lakehouse.",
        "thumbnailUrl": [
          "https://www.softreetechnology.com/og-image.png"
        ],
        "uploadDate": "2025-01-15T08:00:00+00:00",
        "contentUrl": "https://www.softreetechnology.com/ai-development-service-video/RAG-video.mp4",
        "embedUrl": "https://www.softreetechnology.com/services/ibm-netezza-to-databricks",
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
      <NetezzaToDatabricksHero />

      {/* 1.5 Trusted By Marquee */}
      <TrustedBrandsMarquee />

      {/* 2. AI & Lakehouse Readiness Banner */}
      <NetezzaToDatabricksAIReadinessBanner />

      {/* 3. Services & Global Reach (Globe Component) */}
      <NetezzaToDatabricksServices />

      {/* 4. Migration Slider (Sticky Scroll) */}
      <NetezzaToDatabricksSlider />

      {/* 5. Case Studies (Success Stories) */}
      <NetezzaToDatabricksCaseStudies />

      {/* 6. Tech Stack (Marquee Grid) */}
      <NetezzaToDatabricksTechnologyStack />

      {/* 7. Why Choose & Testimonials */}
      <NetezzaToDatabricksWhyChoose />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>

      {/* 8. FAQ */}
      <NetezzaToDatabricksFAQ />

      {/* 9. Contact & Footer */}
      <LightContactSection />
      <Footer />
    </main>
  );
}
