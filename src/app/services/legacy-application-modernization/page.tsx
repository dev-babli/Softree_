import { Metadata } from "next"
import { applyPageOg } from "@/lib/site-metadata"
import NavigationClient from "@/components/sections/navigation-client"
import HeroSection from "./hero"
import Footer from "@/components/sections/footer"
import ProblemSection from "./problem"
import ModernizeSection from "./modern-services"
import TransformationSection from "./before-after"
import PlatformSection from "./platform"
import IndustriesWeSupport from "./industries"
import ProcessSection from "./process"  
import WhyChooseSoftree from "./why"
import LightContactSection from "@/components/homepage-light/LightContactSection"
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection"
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection"

export const metadata: Metadata = applyPageOg("/services/legacy-application-modernization", {
  title: {
    absolute: "Legacy App Modernization Services | Softree",
  },
  description: "Modernize legacy enterprise applications with Softree. Upgrade outdated systems to scalable cloud-native architectures, microservices, and modern web platforms.",
  keywords: [
    // Primary Keyword
    "Legacy Application Modernization Services",

    // Secondary Keywords
    "Application Modernization Services",
    "Legacy Modernization Services",
    "Legacy Software Modernization Services",
    "Legacy System Modernization Services",
    "Legacy Application Modernization",
    "Application Modernization",
    "Legacy Software Modernization",
    "Legacy Application Migration",
    "Legacy Application Migration Services",
    "Software Modernization Services",
    "Legacy Systems Migration",
    "Cloud Application Modernization",
    "Enterprise Application Modernization",
    "SharePoint Modernization",
    "Legacy Software Migration",
  ],
  alternates: {
    canonical: "https://www.softreetechnology.com/services/legacy-application-modernization",
  },
  openGraph: {
    title: "Legacy App Modernization Services | Softree",
    description: "Modernize legacy enterprise applications with Softree. Upgrade outdated systems to scalable cloud-native architectures, microservices, and modern web platforms.",
    url: "https://www.softreetechnology.com/services/legacy-application-modernization",
    siteName: "Softree Technology",
    type: "website",
  },
  twitter: {
    title: "Legacy App Modernization Services | Softree",
    description: "Modernize legacy enterprise applications with Softree. Upgrade outdated systems to scalable cloud-native architectures, microservices, and modern web platforms.",
  },
}, "Softree Legacy Modernization Services")

export default function LegacyModernization() {
    return <div>
        <h1 className="sr-only">Legacy Modernization Services</h1>
        <NavigationClient />
        <HeroSection/>
        <ProblemSection />
        <ModernizeSection />
        <TransformationSection />
        <PlatformSection />
        <IndustriesWeSupport/>
        <ProcessSection />
        <WhyChooseSoftree/>
        <TrustRecognitionSection bgClassName="bg-white" />
        <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <ClutchRiskFreeTrialSection className="!mb-0" />
          </div>
        </div>
        <LightContactSection/>
        <Footer />
    </div>
}