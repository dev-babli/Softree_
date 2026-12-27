import type { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import SharePointDeveloperHero from "./SharePointDeveloperHero";
import SharePointDeveloperWhyChoose from "./components/SharePointDeveloperWhyChoose";
import SharePointDeveloperSkills from "./components/SharePointDeveloperSkills";
import SharePointDeveloperCaseStudies from "./components/SharePointDeveloperCaseStudies";
import SharePointDeveloperEngagementModels from "./components/SharePointDeveloperEngagementModels";
import SharePointDeveloperProcess from "./components/SharePointDeveloperProcess";
import SharePointDeveloperFAQ from "./components/SharePointDeveloperFAQ";
import AboutClientLogos from "@/components/qc/homepage-light/AboutClientLogos";
import { LightTestimonialFeature } from "@/components/qc/homepage-light/LightTestimonialFeature";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import Footer from "@/components/sections/footer";
import { applyPageOg } from "@/lib/site-metadata";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = applyPageOg(
  "/services/sharepoint-developer",
  {
    title: {
      absolute: "SharePoint Developer Services | Softree Technology",
    },
    description:
      "Work with SharePoint developers for SharePoint Online, SPFx, React, Microsoft 365 integrations, custom applications and workflow automation.",
    keywords: [
      "SharePoint Developer",
      "SharePoint Development Services",
      "SharePoint Consultant",
      "SharePoint Architect",
      "SharePoint Expert",
      "SharePoint Engineer",
      "SharePoint Specialist",
      "SharePoint Online Development",
      "SharePoint Framework Development",
      "SPFx Development",
      "SharePoint Application Development",
      "SharePoint Workflow Automation",
      "Hire SharePoint Developer",
    ],
    openGraph: {
      title: "SharePoint Developer Services | Softree Technology",
      description:
        "Work with SharePoint developers for SharePoint Online, SPFx, React, Microsoft 365 integrations, custom applications and workflow automation.",
      url: "https://www.softreetechnology.com/services/sharepoint-developer",
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "SharePoint Developer Services | Softree Technology",
      description:
        "Work with SharePoint developers for SharePoint Online, SPFx, React, Microsoft 365 integrations, custom applications and workflow automation.",
    },
    alternates: {
      canonical: "https://www.softreetechnology.com/services/sharepoint-developer",
    },
  },
  "Softree Technology"
);

export default function SharePointDeveloperPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.softreetechnology.com/services/sharepoint-developer/#breadcrumb",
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
            name: "SharePoint Developer Services",
            item: "https://www.softreetechnology.com/services/sharepoint-developer/",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.softreetechnology.com/services/sharepoint-developer/#service",
        name: "SharePoint Developer Services",
        description:
          "Work with SharePoint developers for SharePoint Online, SPFx, React, Microsoft 365 integrations, custom applications and workflow automation.",
        provider: {
          "@type": "Organization",
          name: "Softree Technology",
          url: "https://www.softreetechnology.com",
        },
        serviceType: "SharePoint & Microsoft 365 Development",
        areaServed: "Worldwide",
      },
    ],
  };

  return (
    <main className="relative min-h-screen bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <NavigationClient />
      <SharePointDeveloperHero />

      {/* CORE WHITE LAYOUT CANVAS */}
      <section className="bg-white">
        <SharePointDeveloperWhyChoose />
        <SharePointDeveloperSkills />
        <SharePointDeveloperCaseStudies />
        <AboutClientLogos marqueeOnly />
        <LightTestimonialFeature />
        <TrustRecognitionSection bgClassName="bg-white" />
        <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <ClutchRiskFreeTrialSection className="!mb-0" />
          </div>
        </div>
        <SharePointDeveloperEngagementModels />
        <SharePointDeveloperProcess />
      </section>

      <SharePointDeveloperFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
