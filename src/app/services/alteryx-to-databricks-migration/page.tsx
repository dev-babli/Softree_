import type { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import Hero from "./components/hero";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import AlteryxToDatabricksAIReadinessBanner from "./components/AlteryxToDatabricksAIReadinessBanner";
import AlteryxToDatabricksServices from "./components/AlteryxToDatabricksServices";
import AlteryxToDatabricksStickyScroll from "./components/AlteryxToDatabricksStickyScroll";
import AlteryxToDatabricksSuccessStories from "./components/AlteryxToDatabricksSuccessStories";
import AlteryxToDatabricksTechnologyStack from "./components/AlteryxToDatabricksTechnologyStack";
import WhyChooseWithTestimonials from "./components/why";
import AlteryxDatabricksFAQ from "./components/AlteryxDatabricksFAQ";
import { alteryxDatabricksFAQs } from "./data/faqs";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import { applyPageOg } from "@/lib/site-metadata";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = applyPageOg("/services/alteryx-to-databricks-migration", {
  title: {
    absolute: "Alteryx to Databricks Migration Services | Softree Technology",
  },
  description:
    "Transform Alteryx workflows into scalable Databricks solutions with Python, PySpark, and Delta Lake for efficient data processing and advanced analytics.",
  keywords: [
    "Alteryx to Databricks Migration",
    "Alteryx migration to Databricks",
    "Databricks migration services",
    "Alteryx workflow migration",
    "PySpark migration",
    "Delta Lake migration",
    "data workflow modernization",
    "Databricks consulting services",
    "enterprise data migration",
  ],
  openGraph: {
    title: "Alteryx to Databricks Migration Services | Softree Technology",
    description:
      "Transform Alteryx workflows into scalable Databricks solutions with Python, PySpark, and Delta Lake for efficient data processing and advanced analytics.",
    url: "https://www.softreetechnology.com/services/alteryx-to-databricks-migration",
    siteName: "Softree Technology",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alteryx to Databricks Migration Services | Softree Technology",
    description:
      "Transform Alteryx workflows into scalable Databricks solutions with Python, PySpark, and Delta Lake for efficient data processing and advanced analytics.",
  },
  alternates: {
    canonical: "https://www.softreetechnology.com/services/alteryx-to-databricks-migration",
  },
}, "Softree Technology");

export default function AlteryxToDatabricksMigrationPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.softreetechnology.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": "https://www.softreetechnology.com/services"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Alteryx to Databricks Migration",
            "item": "https://www.softreetechnology.com/services/alteryx-to-databricks-migration"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Alteryx to Databricks Migration Services",
        "description": "Transform Alteryx workflows into scalable Databricks solutions with Python, PySpark, and Delta Lake for efficient data processing and advanced analytics.",
        "provider": {
          "@type": "Organization",
          "name": "Softree Technology",
          "url": "https://www.softreetechnology.com"
        },
        "serviceType": "Data Engineering & Migration Services",
        "areaServed": "Worldwide"
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.softreetechnology.com/services/alteryx-to-databricks-migration#faq",
        "mainEntity": alteryxDatabricksFAQs.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer,
          },
        })),
      }
    ]
  };

  return (
    <main className="relative min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <NavigationClient />
      <Hero />
      <TrustedBrandsMarquee />
      <AlteryxToDatabricksAIReadinessBanner />
      <AlteryxToDatabricksServices />
      <AlteryxToDatabricksStickyScroll />
      <AlteryxToDatabricksSuccessStories />
      <AlteryxToDatabricksTechnologyStack />
      <WhyChooseWithTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <AlteryxDatabricksFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
