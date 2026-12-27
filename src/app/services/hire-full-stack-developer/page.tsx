import type { Metadata } from "next";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import HireFullStackHero from "./components/HireFullStackHero";
import HireFullStackAIReadinessBanner from "./components/HireFullStackAIReadinessBanner";
import HireFullStackStickyScroll from "./components/HireFullStackStickyScroll";
import HireFullStackCaseStudies from "./components/HireFullStackCaseStudies";
import HireFullStackClientLogos from "./components/HireFullStackClientLogos";
import HireFullStackTestimonials from "./components/HireFullStackTestimonials";
import HireFullStackEngagementModels from "./components/HireFullStackEngagementModels";
import HireFullStackProcess from "./components/HireFullStackProcess";
import HireFullStackFAQ from "./components/HireFullStackFAQ";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import { applyPageOg } from "@/lib/site-metadata";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = applyPageOg(
  "/services/hire-full-stack-developer",
  {
    title: {
      absolute: "Hire Offshore Full Stack Developers | Softree Technology",
    },
    description:
      "Hire offshore full stack developers from Softree to build scalable web apps, APIs, React, Next.js, Node.js, Python, and cloud-native solutions with ease.",
    keywords: [
      // Primary Keyword
      "Hire Full Stack Developer",

      // High-Intent Hiring & Offshore Keywords (Google Keyword Planner)
      "Hire Full Stack Developers",
      "Offshore Full Stack Developers",
      "Dedicated Full Stack Developers",
      "Hire Offshore Full Stack Developer",
      "Full Stack Development Services",
      "Full Stack Web Development Company",
      "Full Stack Software Developers",
      "Remote Full Stack Developers",
      "Offshore Full Stack Engineering Team",

      // Stack-Specific Commercial Keywords
      "Hire React and Node.js Developers",
      "Hire Next.js Full Stack Developers",
      "Hire Python Full Stack Developers",
      "MERN Stack Developers for Hire",
      "TypeScript Full Stack Developers",

      // Solution & Delivery Keywords
      "Full Stack API & Microservices Development",
      "Full Stack App Modernization Services",
      "White-Label Full Stack Development",
      "Custom Web Application Development",
    ],
    openGraph: {
      title: "Hire Offshore Full Stack Developers | Softree Technology",
      description:
        "Hire offshore full stack developers from Softree to build scalable web apps, APIs, React, Next.js, Node.js, Python, and cloud-native solutions with ease.",
      url: "https://www.softreetechnology.com/services/hire-full-stack-developer",
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Hire Offshore Full Stack Developers | Softree Technology",
      description:
        "Hire offshore full stack developers from Softree to build scalable web apps, APIs, React, Next.js, Node.js, Python, and cloud-native solutions with ease.",
    },
    alternates: {
      canonical:
        "https://www.softreetechnology.com/services/hire-full-stack-developer",
    },
  },
  "Softree Technology"
);

export default function HireFullStackDeveloperPage() {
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
            name: "Hire Full Stack Developer",
            item: "https://www.softreetechnology.com/services/hire-full-stack-developer",
          },
        ],
      },
      {
        "@type": "Service",
        name: "Hire Offshore Full Stack Developers",
        description:
          "Hire offshore full stack developers from Softree to build scalable web apps, APIs, React, Next.js, Node.js, Python, and cloud-native solutions.",
        provider: {
          "@type": "Organization",
          name: "Softree Technology",
          url: "https://www.softreetechnology.com",
        },
        serviceType: "Offshore Full Stack Web & Application Development",
        areaServed: "Worldwide",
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
      <HireFullStackHero />
      <HireFullStackAIReadinessBanner />
      <HireFullStackStickyScroll />
      <HireFullStackCaseStudies />
      <HireFullStackClientLogos />
      <HireFullStackTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <HireFullStackEngagementModels />
      <HireFullStackProcess />
      <HireFullStackFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
