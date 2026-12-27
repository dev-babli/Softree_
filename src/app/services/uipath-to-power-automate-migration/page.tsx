import type { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import UiPathToPowerAutomateHero from "./components/UiPathToPowerAutomateHero";
import UiPathMigrationBanner from "./components/UiPathMigrationBanner";
import UiPathToPowerAutomateServices from "./components/UiPathToPowerAutomateServices";
import UiPathToPowerAutomateStickyScroll from "./components/UiPathToPowerAutomateStickyScroll";
import UiPathToPowerAutomateSuccessStories from "./components/UiPathToPowerAutomateSuccessStories";
import UiPathToPowerAutomateTechnologyStack from "./components/UiPathToPowerAutomateTechnologyStack";
import UiPathToPowerAutomateWhyChooseWithTestimonials from "./components/UiPathToPowerAutomateWhyChooseWithTestimonials";
import UiPathPowerAutomateFAQ from "./components/UiPathPowerAutomateFAQ";
import { uipathPowerAutomateFAQs } from "./data/faqs";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import { applyPageOg } from "@/lib/site-metadata";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = applyPageOg(
  "/services/uipath-to-power-automate-migration",
  {
    title: {
      absolute: "UiPath to Power Automate Migration Services | Softree Technology",
    },
    description:
      "Migrate UiPath automations to Microsoft Power Automate. Softree helps modernize robotic process automation workflows, streamline business processes, and build scalable automation solutions across your Microsoft ecosystem.",
    keywords: [
      "UiPath to Power Automate Migration",
      "UiPath migration to Power Automate",
      "Power Automate migration services",
      "RPA migration services",
      "Microsoft Power Automate",
      "UiPath to Power Automate conversion",
      "Robotic Process Automation migration",
      "Power Platform automation",
    ],
    openGraph: {
      title: "UiPath to Power Automate Migration Services | Softree Technology",
      description:
        "Migrate UiPath automations to Microsoft Power Automate. Softree helps modernize robotic process automation workflows, streamline business processes, and build scalable automation solutions across your Microsoft ecosystem.",
      url: "https://www.softreetechnology.com/services/uipath-to-power-automate-migration",
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "UiPath to Power Automate Migration Services | Softree Technology",
      description:
        "Migrate UiPath automations to Microsoft Power Automate. Softree helps modernize robotic process automation workflows, streamline business processes, and build scalable automation solutions across your Microsoft ecosystem.",
    },
    alternates: {
      canonical:
        "https://www.softreetechnology.com/services/uipath-to-power-automate-migration",
    },
  },
  "Softree Technology"
);

export default function UiPathToPowerAutomateMigrationPage() {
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
            name: "UiPath to Power Automate Migration",
            item: "https://www.softreetechnology.com/services/uipath-to-power-automate-migration",
          },
        ],
      },
      {
        "@type": "Service",
        name: "UiPath to Power Automate Migration Services",
        description:
          "Migrate UiPath automations to Microsoft Power Automate. Softree helps modernize robotic process automation workflows, streamline business processes, and build scalable automation solutions across your Microsoft ecosystem.",
        provider: {
          "@type": "Organization",
          name: "Softree Technology",
          url: "https://www.softreetechnology.com",
        },
        serviceType: "RPA Migration & Automation Services",
        areaServed: "Worldwide",
      },
      {
        "@type": "FAQPage",
        "@id":
          "https://www.softreetechnology.com/services/uipath-to-power-automate-migration#faq",
        mainEntity: uipathPowerAutomateFAQs.map((faq) => ({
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
      <UiPathToPowerAutomateHero />
      <TrustedBrandsMarquee />
      <UiPathMigrationBanner />
      <UiPathToPowerAutomateServices />
      <UiPathToPowerAutomateStickyScroll />
      <UiPathToPowerAutomateSuccessStories />
      <UiPathToPowerAutomateTechnologyStack />
      <UiPathToPowerAutomateWhyChooseWithTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <UiPathPowerAutomateFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
