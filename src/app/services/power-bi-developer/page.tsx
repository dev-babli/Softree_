import type { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import HirePowerBIDevelopersHero from "./HirePowerBIDevelopersHero";
import HirePowerBIDevelopersWhyChoose from "./components/HirePowerBIDevelopersWhyChoose";
import HirePowerBIDevelopersSkills from "./components/HirePowerBIDevelopersSkills";
import HirePowerBIDevelopersCaseStudies from "./components/HirePowerBIDevelopersCaseStudies";
import HirePowerBIDevelopersEngagementModels from "./components/HirePowerBIDevelopersEngagementModels";
import HirePowerBIDevelopersHiringProcess from "./components/HirePowerBIDevelopersHiringProcess";
import HirePowerBIDevelopersFAQ from "./components/HirePowerBIDevelopersFAQ";
import AboutClientLogos from "@/components/qc/homepage-light/AboutClientLogos";
import { LightTestimonialFeature } from "@/components/qc/homepage-light/LightTestimonialFeature";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import Footer from "@/components/sections/footer";
import { applyPageOg } from "@/lib/site-metadata";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = applyPageOg(
  "/services/power-bi-developer",
  {
    title: {
      absolute: "Power BI Developer Services | Softree Technology",
    },
    description:
      "Explore Power BI development services from Softree Technology. Work with Power BI developers on dashboards, DAX, data modeling and Microsoft Fabric solutions.",
    keywords: [
      "Power BI Developer",
      "Power BI Developers",
      "Power BI Development Services",
      "Power BI Consultant",
      "Power BI Consultants",
      "Power BI Development Company",
      "Power BI Development",
      "Power BI Dashboard Development",
      "Power BI Consulting Services",
      "Power BI Implementation",
      "Power BI Implementation Services",
      "Power BI Expert",
      "Power BI Specialist",
      "Power BI Engineer",
      "Power BI Data Engineer",
      "Power BI Business Intelligence",
      "Microsoft Power BI Consultant",
      "Hire Power BI Developers",
      "Hire Power BI Developer",
      "Dedicated Power BI Developers",
      "Power BI Developers for Hire",
    ],
    openGraph: {
      title: "Power BI Developer Services | Softree Technology",
      description:
        "Explore Power BI development services from Softree Technology. Work with Power BI developers on dashboards, DAX, data modeling and Microsoft Fabric solutions.",
      url: "https://www.softreetechnology.com/services/power-bi-developer",
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Power BI Developer Services | Softree Technology",
      description:
        "Explore Power BI development services from Softree Technology. Work with Power BI developers on dashboards, DAX, data modeling and Microsoft Fabric solutions.",
    },
    alternates: {
      canonical:
        "https://www.softreetechnology.com/services/power-bi-developer",
    },
  },
  "Softree Technology"
);

export default function HirePowerBIDevelopersPage() {
  return (
    <main className="relative min-h-screen bg-black">
      <NavigationClient />
      <HirePowerBIDevelopersHero />

      {/* CORE WHITE LAYOUT CANVAS */}
      <section className="bg-gradient-to-b from-zinc-50 via-white to-zinc-50">
        <HirePowerBIDevelopersWhyChoose />
        <HirePowerBIDevelopersSkills />
        <HirePowerBIDevelopersCaseStudies />
        <AboutClientLogos marqueeOnly />
        <LightTestimonialFeature />
        <TrustRecognitionSection bgClassName="bg-white" />
        <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <ClutchRiskFreeTrialSection className="!mb-0" />
          </div>
        </div>
        <HirePowerBIDevelopersEngagementModels />
        <HirePowerBIDevelopersHiringProcess />

      </section>

      <HirePowerBIDevelopersFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
