"use client"

import LightContactSection from "@/components/homepage-light/LightContactSection"
import LightFAQExact from "@/components/homepage-light/LightFAQExact"
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection"
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection"

import { GenerativeAiPageLoader } from "./GenerativeAiPageLoader"
import { GenAiHero } from "./sections/GenAiHero"
import WhyChooseWithTestimonials from "./sections/WhyChooseWithTestimonials"
import GenerativeAiAIReadinessBanner from "./sections/GenerativeAiAIReadinessBanner"
import { GenerativeAiServices as GenerativeAiWhoWeHelpServices } from "./sections/GenerativeAiServices"
import { GenerativeAiStickyScroll } from "./sections/GenerativeAiStickyScroll"
import { GenerativeAiSuccessStories } from "./sections/GenerativeAiSuccessStories"
import { GenerativeAiTechnologyStack } from "./sections/GenerativeAiTechnologyStack"

type GenerativeAiPageProps = {
  faqs: Array<{
    id: number
    serial: string
    question: string
    answer: string
  }>
}

/** Generative AI service page — Editorial Enterprise Scrollytelling (D1). */
export function GenerativeAiPage({ faqs }: GenerativeAiPageProps) {
  return (
    <div className="overflow-x-clip bg-white">
      <GenerativeAiPageLoader />
      <div className="generative-ai-reveal">
        <GenAiHero />
        <TrustedBrandsMarquee />
      </div>
      <GenerativeAiAIReadinessBanner />
      <GenerativeAiWhoWeHelpServices />
      <GenerativeAiStickyScroll />
      <GenerativeAiSuccessStories />
      <GenerativeAiTechnologyStack />
      <WhyChooseWithTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>
      <LightFAQExact faqs={faqs} />
      <LightContactSection />
    </div>
  )
}
