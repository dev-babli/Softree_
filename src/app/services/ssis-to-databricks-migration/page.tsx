import type { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import Hero from "./components/hero";
import SsisToDatabricksAIReadinessBanner from "./components/SsisToDatabricksAIReadinessBanner";
import SsisToDatabricksServices from "./components/SsisToDatabricksServices";
import SsisToDatabricksStickyScroll from "./components/SsisToDatabricksStickyScroll";
import SsisToDatabricksSuccessStories from "./components/SsisToDatabricksSuccessStories";
import SsisToDatabricksTechnologyStack from "./components/SsisToDatabricksTechnologyStack";
import SsisToDatabricksWhyChooseWithTestimonials from "./components/SsisToDatabricksWhyChooseWithTestimonials";
import SsisDatabricksFAQ from "./components/SsisDatabricksFAQ";
import { ssisDatabricksFAQs } from "./data/faqs";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import { applyPageOg } from "@/lib/site-metadata";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = applyPageOg(
  "/services/ssis-to-databricks-migration",
  {
    title: {
      absolute: "SSIS to Databricks Migration Services | Softree Technology",
    },
    description:
      "Transform legacy SSIS packages into scalable Databricks solutions with PySpark, Python, and Delta Lake. Softree helps modernize data pipelines, streamline ETL processes, and build a reliable foundation for advanced analytics.",
    keywords: [
      "SSIS to Databricks Migration",
      "SSIS migration to Databricks",
      "Databricks migration services",
      "SSIS package migration",
      "ETL modernization",
      "PySpark migration",
      "Delta Lake migration",
      "Databricks data engineering",
    ],
    openGraph: {
      title: "SSIS to Databricks Migration Services | Softree Technology",
      description:
        "Transform legacy SSIS packages into scalable Databricks solutions with PySpark, Python, and Delta Lake. Softree helps modernize data pipelines, streamline ETL processes, and build a reliable foundation for advanced analytics.",
      url: "https://www.softreetechnology.com/services/ssis-to-databricks-migration",
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "SSIS to Databricks Migration Services | Softree Technology",
      description:
        "Transform legacy SSIS packages into scalable Databricks solutions with PySpark, Python, and Delta Lake. Softree helps modernize data pipelines, streamline ETL processes, and build a reliable foundation for advanced analytics.",
    },
    alternates: {
      canonical:
        "https://www.softreetechnology.com/services/ssis-to-databricks-migration",
    },
  },
  "Softree Technology"
);

export default function SsisToDatabricksMigrationPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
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
            name: "SSIS to Databricks Migration",
            item: "https://www.softreetechnology.com/services/ssis-to-databricks-migration",
          },
        ],
      },
      {
        "@type": "Service",
        name: "SSIS to Databricks Migration Services",
        description:
          "Transform legacy SSIS packages into scalable Databricks solutions with PySpark, Python, and Delta Lake. Softree helps modernize data pipelines, streamline ETL processes, and build a reliable foundation for advanced analytics.",
        provider: {
          "@type": "Organization",
          name: "Softree Technology",
          url: "https://www.softreetechnology.com",
        },
        serviceType: "Data Engineering & Migration Services",
        areaServed: "Worldwide",
      },
      {
        "@type": "FAQPage",
        "@id":
          "https://www.softreetechnology.com/services/ssis-to-databricks-migration#faq",
        mainEntity: ssisDatabricksFAQs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <main className="relative min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <NavigationClient />
      <Hero />
      <TrustedBrandsMarquee />
      <SsisToDatabricksAIReadinessBanner />
      <SsisToDatabricksServices />
      <SsisToDatabricksStickyScroll />
      <SsisToDatabricksSuccessStories />
      <SsisToDatabricksTechnologyStack />
      <SsisToDatabricksWhyChooseWithTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <SsisDatabricksFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
