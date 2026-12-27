import { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import QlikToPowerBiHero from "./components/QlikToPowerBiHero";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import QlikToPowerBiBanner from "./components/QlikToPowerBiBanner";
import { QlikMigrationAssessment } from "./components/QlikMigrationAssessment";
import { QlikMigrationStickyScroll } from "./components/QlikMigrationStickyScroll";
import QlikMigrationSuccessStories from "./components/QlikMigrationSuccessStories";
import QlikMigrationTechnologyStack from "./components/QlikMigrationTechnologyStack";
import QlikWhySoftreeMigration from "./components/QlikWhySoftreeMigration";
import QlikMigrationFAQ from "./components/QlikMigrationFAQ";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import { faqs } from "./data/faqs";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = {
  title: {
    absolute: "Offshore Qlik Sense to Power BI Migration Services | Softree",
  },
  description:
    "Offshore Qlik Sense to Microsoft Power BI migration services. Convert Set Analysis to DAX, QVD load scripts to Power Query/OneLake, and Section Access to RLS with dedicated offshore BI squads.",
  keywords: [
    // Primary Keywords
    "Offshore Qlik Sense to Power BI Migration",
    "Qlik Sense to Power BI Migration Services",
    "Migrate Qlik Sense to Power BI",

    // Secondary & Technical Keywords
    "QlikView to Power BI Migration Services",
    "Qlik to Power BI Migration Consultants",
    "Convert Qlik Set Analysis to DAX",
    "QVD to Power Query Migration",
    "Qlik Load Script to Power BI Dataflow",
    "Qlik Associative Model to Power BI Star Schema",
    "Qlik Section Access to Power BI RLS",
    "Replace Qlik NPrinting with Power BI",
    "Qlik NPrinting to Power BI Paginated Reports",
    "Offshore Power BI Migration Partner",
    "Offshore BI Engineering Squads",
    "White-Label Qlik to Power BI Migration",
    "Microsoft Fabric Qlik Migration",
    "VertiPaq Engine Optimization",
    "Hire Offshore Qlik to Power BI Experts",
  ],
  alternates: {
    canonical:
      "https://www.softreetechnology.com/services/qlik-sense-to-power-bi/",
  },
  openGraph: {
    title: "Offshore Qlik Sense to Power BI Migration Services | Softree",
    description:
      "Modernize Qlik Sense Set Analysis, QVD load scripts, and Section Access into governed Power BI semantic models with Softree's dedicated offshore engineering squads.",
    url: "https://www.softreetechnology.com/services/qlik-sense-to-power-bi/",
    siteName: "Softree Technology",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Offshore Qlik Sense to Power BI Migration Services | Softree",
    description:
      "Modernize Qlik Sense Set Analysis, QVD load scripts, and Section Access into governed Power BI semantic models with Softree's dedicated offshore engineering squads.",
  },
};

export default function QlikSenseToPowerBiPage() {
  const schema = {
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
        "@id": "https://www.softreetechnology.com/services/qlik-sense-to-power-bi/#breadcrumb",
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
            name: "Qlik Sense to Power BI Migration",
            item: "https://www.softreetechnology.com/services/qlik-sense-to-power-bi/",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.softreetechnology.com/services/qlik-sense-to-power-bi/#service",
        name: "Offshore Qlik Sense to Power BI Migration Services",
        description:
          "Offshore Qlik Sense to Microsoft Power BI migration services. Convert Set Analysis to DAX, QVD load scripts to Power Query/OneLake, and Section Access to RLS with dedicated offshore BI squads.",
        provider: {
          "@id": "https://www.softreetechnology.com/#organization",
        },
        serviceType: "Offshore BI & Analytics Migration Services",
        areaServed: "Worldwide",
      },
      {
        "@type": "VideoObject",
        "@id": "https://www.softreetechnology.com/services/qlik-sense-to-power-bi/#video",
        name: "Qlik Sense to Power BI Migration Overview",
        description:
          "Explore how Softree Technology executes seamless offshore Qlik Sense to Microsoft Power BI migrations, converting Set Analysis, QVD scripts, and Section Access.",
        thumbnailUrl: [
          "https://www.softreetechnology.com/ai-development-service-video/sqlserver-fabric-migration-poster.webp",
          "https://www.softreetechnology.com/og-image.png",
        ],
        uploadDate: "2025-01-15T08:00:00+00:00",
        contentUrl:
          "https://www.softreetechnology.com/ai-development-service-video/sqlserver-video.mp4",
        embedUrl:
          "https://www.softreetechnology.com/services/qlik-sense-to-power-bi",
        duration: "PT1M5S",
        publisher: {
          "@type": "Organization",
          name: "Softree Technology",
          logo: {
            "@type": "ImageObject",
            url: "https://www.softreetechnology.com/logo/Softree-Technology-Final-Logo.png",
          },
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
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
    <main className="min-h-screen bg-slate-50 font-sans selection:bg-[#FF6B00]/20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <NavigationClient />
      <QlikToPowerBiHero />
      <TrustedBrandsMarquee surface="light" />
      <QlikToPowerBiBanner />
      <QlikMigrationAssessment />
      <QlikMigrationStickyScroll />
      <QlikMigrationSuccessStories />
      <QlikMigrationTechnologyStack />
      <QlikWhySoftreeMigration />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <QlikMigrationFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
