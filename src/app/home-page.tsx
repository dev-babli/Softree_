"use client";

import dynamic from "next/dynamic";
import type { CaseStudyMock } from "@/components/bento-layout";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import { TransferredSoftreeHero } from "@/components/sections/TransferredSoftreeHero";

const FeaturesShowcaseLazy = dynamic(
  () => import("@/components/features/FeaturesShowcase"),
  { loading: () => <div className="min-h-[100vh] w-full bg-[#F8F9FC]" aria-hidden="true" /> }
);
const LightTestimonialFeatureLazy = dynamic(
  () => import("@/components/qc/homepage-light/LightTestimonialFeature"),
  { loading: () => <div className="min-h-[50vh] w-full bg-[#F8F9FC]" aria-hidden="true" /> }
);
const TrustRecognitionSectionLazy = dynamic(
  () => import("@/components/homepage-light/TrustRecognitionSection"),
  { loading: () => <div className="min-h-[36vh] w-full bg-[#F8F9FC]" aria-hidden="true" /> }
);
const ClutchRiskFreeTrialSectionLazy = dynamic(
  () => import("@/components/sections/ClutchRiskFreeTrialSection"),
  { loading: () => <div className="min-h-[24vh] w-full bg-[#F8F9FC]" aria-hidden="true" /> }
);
const CredentialsRecognitionsLazy = dynamic(
  () => import("@/components/homepage-light/CredentialsRecognitions"),
  { loading: () => <div className="min-h-[38vh] w-full bg-white" aria-hidden="true" /> }
);
const TechStackSectionLazy = dynamic(
  () => import("@/components/sections/tech"),
  { loading: () => <div className="min-h-[28vh] w-full bg-[#F3F0EE]" aria-hidden /> }
);
const LightServicesStickyListLazy = dynamic(
  () => import("@/components/homepage-light/LightServicesStickyList"),
  { loading: () => <div className="min-h-[420vh] w-full bg-[#F3F0EE]" aria-hidden="true" /> }
);
const LightEngagementModelsLazy = dynamic(
  () => import("@/components/homepage-light/LightEngagementModels"),
  { loading: () => <div className="min-h-[80vh] w-full bg-[#F3F0EE]" aria-hidden="true" /> }
);
const HomepageCaseStudiesLazy = dynamic(
  () => import("@/components/sections/HomepageCaseStudiesSection"),
  {
    loading: () => (
      <div className="min-h-[70vh] w-full bg-[#F3F0EE]" aria-hidden="true" />
    ),
  }
);
const HomepageShowcaseSectionsLazy = dynamic(
  () => import("@/components/sections/homepage-showcase-sections"),
  {
    loading: () => (
      <div className="min-h-[70vh] w-full bg-[#F3F0EE]" aria-hidden="true" />
    ),
  }
);
const LightFAQExactLazy = dynamic(
  () => import("@/components/homepage-light/LightFAQExact"),
  { loading: () => <div className="min-h-[48vh] w-full bg-[#F3F0EE]" aria-hidden="true" /> }
);
const BrandReviewsBannerLazy = dynamic(
  () => import("@/components/homepage-light/BrandReviewsBanner"),
  { loading: () => <div className="min-h-[24vh] w-full bg-[#060B13]" aria-hidden="true" /> }
);
const LightContactSectionLazy = dynamic(
  () => import("@/components/homepage-light/LightContactSection"),
  { loading: () => <div className="min-h-[100vh] w-full bg-[#0a0a0a]" aria-hidden="true" /> }
);
const EngineeringSolutionsLazy = dynamic(
  () => import("@/components/sections/engineering-solutions/EngineeringSolutionsSection"),
  { loading: () => <div className="min-h-[120vh] w-full bg-[#F3F0EE]" aria-hidden /> }
);
const InfinityScrollAnimationLazy = dynamic(
  () => import("@/components/infinity-scroll-animation/InfinityScrollAnimation"),
  { loading: () => <div className="min-h-[60vh] w-full bg-[#F8F9FC] sm:min-h-[70vh]" aria-hidden /> }
);
const WhoDoWeServeSectionLazy = dynamic(
  () => import("@/components/sections/WhoDoWeServeSection"),
  { loading: () => <div className="min-h-[100vh] w-full bg-[#F3F0EE]" aria-hidden="true" /> }
);
const NewWhoDoWeServeSectionLazy = dynamic(() => import("@/components/sections/NewWhoDoWeServeSection"), { ssr: true });

const ServicesStackedSlidesLazy = dynamic(
  () => import("@/components/sections/ServicesStackedSlides"),
  { loading: () => <div className="min-h-[100vh] w-full bg-[#0a0a0a]" aria-hidden="true" /> }
);
const SoftreeEnterpriseCarouselLazy = dynamic(
  () => import("@/components/sections/SoftreeEnterpriseCarousel"),
  { loading: () => <div className="min-h-[60vh] w-full bg-[#F3F0EE]" aria-hidden="true" /> }
);
const GlobalClientNetworkLazy = dynamic(
  () => import("@/components/sections/GlobalClientNetwork"),
  { loading: () => <div className="min-h-[100vh] w-full bg-[#0a0a0a]" aria-hidden="true" /> }
);
const GalleryLazy = dynamic(
  () => import("@/components/Gallery/Gallery"),
  { loading: () => <div className="min-h-[80vh] w-full bg-[#0a0a0a]" aria-hidden="true" /> }
);
const AnimatedPhotoGalleryLazy = dynamic(
  () => import("@/components/Gallery/AnimatedPhotoGallery"),
  { loading: () => <div className="min-h-[80vh] w-full bg-[#0a0a0a]" aria-hidden="true" /> }
);

type HomeProps = {
  homepageCaseStudies?: CaseStudyMock[];
};

export default function Home({ homepageCaseStudies }: HomeProps) {
  return (
    <div className="flex flex-col min-h-screen overflow-x-clip bg-black">
      <NavigationClient />
      <main className="flex-grow overflow-x-clip">
        <TransferredSoftreeHero />
        {/* About bento — LightAboutMerged DNA + parallax gallery */}
        <InfinityScrollAnimationLazy />
        {/* ── Core sections ── */}
        {/* <ServicesStackedSlidesLazy /> */}
        <FeaturesShowcaseLazy />
        <LightTestimonialFeatureLazy bgClassName="bg-[#F8F9FC]" />
        <TrustRecognitionSectionLazy />
        <div className="w-full bg-[#F8F9FC] pb-14 sm:pb-16 lg:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <ClutchRiskFreeTrialSectionLazy className="!mb-0" />
          </div>
        </div>
        {/* <CredentialsRecognitionsLazy /> */}
        {/* <LightServicesStickyListLazy /> */}
        {/* Global client network — hex world with city stat cards */}
        {/* <GlobalClientNetworkLazy /> */}
        {/* Capability showcase — light editorial band (#F3F0EE). */}
        {/* <EngineeringSolutionsLazy /> */}
        {/* Industry tabs + Softree partner marquees — continues light band. */}
        {/* <SoftreeEnterpriseCarouselLazy /> */}
        {/* <HomepageCaseStudiesLazy caseStudies={homepageCaseStudies} /> */}
        {/* Testimonials + blog bento */}
        {/* <HomepageShowcaseSectionsLazy /> */}
        {/* <TechStackSectionLazy /> */}
        {/* <WhoDoWeServeSectionLazy /> */}
        {/* <LightEngagementModelsLazy /> */}
        {/* <AnimatedPhotoGalleryLazy /> */}
        {/* <GalleryLazy /> */}
        <LightFAQExactLazy />
        {/* <BrandReviewsBannerLazy /> */}
        <LightContactSectionLazy />
      </main>
      <Footer />
    </div>
  );
}
