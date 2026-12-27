import { applyPageOg } from "@/lib/site-metadata";
import React from "react";
import type { Metadata } from "next";
import { LanggraphHero } from "./components/LanggraphHero";
import LangGraphWhatWeBuild from "./components/LangGraphWhatWeBuild";
import LangGraphTechnologyStack from "./components/LangGraphTechnologyStack";
import LangGraphSuccessStories from "./components/SuccessStories/LangGraphSuccessStories";
import { LanggraphServices } from "./components/LanggraphServices";
import LanggraphWhoDoWeServeSection from "./components/LanggraphWhoDoWeServeSection";
import ProvenResults from "./components/ProvenResults";
import HowAIWorks from "./components/HowAIWorks";
import { LanggraphHowWeWork } from "./components/LanggraphHowWeWork";
import Industries from "./components/Industries";
import LangGraphFAQ from "./components/LangGraphFAQ";
import NavigationClient from "@/components/sections/navigation-client";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import Footer from "@/components/sections/footer";
import WhyChooseWithTestimonials from "./components/why";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

export const metadata: Metadata = applyPageOg("/services/lang-graph-development", {
  title: "LangGraph Development Services | Softree Technology",
  description:
    "Build stateful multi-agent systems, cyclic graphs, and resilient agent architectures with LangGraph engineering expertise from Softree.",
  keywords: [
    "LangGraph development services",
    "LangGraph development",
    "LangGraph",
    "LangGraph AI",
    "LangGraph development company",
    "LangGraph agents",
    "LangGraph Builder",
    "LangGraph architecture",
    "LangGraph Studio",
    "LangGraph GitHub",
    "LangGraph agent development",
    "LangGraph software development",
    "LangGraph in AI development",
    "LangGraph developer jobs",
    "LangGraph documentation",
    "LangGraph project",
    "AI agent development services",
    "Multi-agent AI development services",
    "Agentic AI development services",
    "AI agent development company",
    "Enterprise AI agent development",
  ],
  alternates: {
    canonical: "https://www.softreetechnology.com/services/lang-graph-development",
  },
  openGraph: {
    title: "LangGraph Development Services | Softree Technology",
    description:
      "Build stateful multi-agent systems, cyclic graphs, and resilient agent architectures with LangGraph engineering expertise from Softree.",
    url: "https://www.softreetechnology.com/services/lang-graph-development",
    siteName: "Softree Technology",
    type: "website",
  },
});

export default function LangGraphDevelopmentPage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-zinc-50 via-white to-zinc-50 font-sans text-base text-[#0A0F3C] antialiased">
      <NavigationClient />
      <LanggraphHero />
      <TrustedBrandsMarquee surface="white" />
      <LanggraphServices />
      {/*<LanggraphWhoDoWeServeSection />*/}
      <LangGraphWhatWeBuild />
      <LangGraphSuccessStories />
      {/*<ProvenResults />*/}
      {/*<Industries />*/}
      <LangGraphTechnologyStack />
      <LanggraphHowWeWork />
      {/*<HowAIWorks />*/}
      <WhyChooseWithTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <LangGraphFAQ />
      <LightContactSection />
      <Footer />
    </main>
  );
}
