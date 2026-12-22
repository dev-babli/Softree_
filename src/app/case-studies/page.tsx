import type { Metadata } from "next"
import { Suspense } from "react"
import NavigationServer from "@/components/sections/navigation-server"
import Footer from "@/components/sections/footer"
import LightContactSection from "@/components/qc/homepage-light/LightContactSection"
import LightFAQExact from "@/components/homepage-light/LightFAQExact"
import CaseStudiesListingClient from "./CaseStudiesListingClient"
import {
  getCaseStudyCategoryCounts,
  getCaseStudyHeroSlides,
  getCaseStudyListingItems,
} from "./categoryCards"
import { buildCaseStudyCategoryLinks } from "@/cms/lib/buildCaseStudyNav"
import { CASE_STUDIES_HUB_FAQS } from "./listingConfig"
import { ogImages, pageOgImage, SITE_URL, twitterImages } from "@/lib/site-metadata"

const PAGE_TITLE = "Enterprise Software, Data, Cloud & AI Case Studies | Softree"
const PAGE_DESCRIPTION =
  "Explore verified Softree Technology case studies across Enterprise AI, Microsoft Fabric, Power BI, Power Platform, SharePoint, Cloud Web Platforms, and Mobile Apps."
const CANONICAL_URL = `${SITE_URL}/case-studies`
const OG_IMAGE = pageOgImage("/case-studies", PAGE_TITLE)

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  keywords: [
    "Enterprise AI case studies",
    "Microsoft Power Platform case studies",
    "Power Apps barcode scanner case study",
    "Microsoft Fabric migration case study",
    "Power BI modernization case studies",
    "SharePoint SPFx case studies",
    "Cloud web application modernization case studies",
    "Enterprise mobile app development case studies",
    "Softree Technology client results",
  ],
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: "website",
    url: CANONICAL_URL,
    images: ogImages(OG_IMAGE),
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: twitterImages(OG_IMAGE),
  },
}

// Cache for 5 minutes via ISR and revalidate immediately on Sanity publish webhooks
export const revalidate = 300

export default async function CaseStudiesPage() {
  const [caseStudies, heroSlides, categoryCounts] = await Promise.all([
    getCaseStudyListingItems(),
    getCaseStudyHeroSlides(),
    getCaseStudyCategoryCounts(),
  ])

  const categoryLinks = buildCaseStudyCategoryLinks(categoryCounts)

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Softree Technology",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo/Softree-Technology-Final-Logo.png`,
        },
      },
      {
        "@type": "CollectionPage",
        "@id": `${CANONICAL_URL}#collection`,
        url: CANONICAL_URL,
        name: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        isPartOf: { "@id": `${SITE_URL}/#organization` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: caseStudies.length,
          itemListElement: caseStudies.slice(0, 18).map((study, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: study.title,
            url: `${SITE_URL}${study.href}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Case Studies", item: CANONICAL_URL },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${CANONICAL_URL}#faq`,
        mainEntity: CASE_STUDIES_HUB_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  }

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />
      <NavigationServer />
      <Suspense
        fallback={
          <div className="flex min-h-[400px] items-center justify-center bg-[#FAFAF9]">
            <div className="text-[15px] font-medium text-[#6b7694]">Loading customer stories...</div>
          </div>
        }
      >
        <CaseStudiesListingClient
          caseStudies={caseStudies}
          heroSlides={heroSlides}
          categoryLinks={categoryLinks}
        />
      </Suspense>
      <LightContactSection />
      <LightFAQExact faqs={[...CASE_STUDIES_HUB_FAQS]} />
      <Footer />
    </div>
  )
}
