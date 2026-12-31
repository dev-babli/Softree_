import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { groq } from "next-sanity";
import { applyPageOg } from "@/lib/site-metadata";
import { sanityFetch } from "@/cms/lib/fetch";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import HealthcareTechnologyPartnerHero from "./components/HealthcareTechnologyPartnerHero";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import type { SanityHealthcareCaseStudy } from "./components/HealthcareTechnologyPartnerSuccessStories";
import { faqs } from "./data/faqs";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

// Dynamically import below-the-fold sections to prioritize Hero LCP and reduce initial hydration cost
const HealthcareTechnologyPartnerServices = dynamic(
  () => import("./components/HealthcareTechnologyPartnerServices"),
  { ssr: true }
);
const HealthcareTechnologyPartnerChallenges = dynamic(
  () => import("./components/HealthcareTechnologyPartnerChallenges"),
  { ssr: true }
);
const HealthcareTechnologyPartnerProcess = dynamic(
  () => import("./components/HealthcareTechnologyPartnerProcess"),
  { ssr: true }
);
const HealthcareTechnologyPartnerSuccessStories = dynamic(
  () => import("./components/HealthcareTechnologyPartnerSuccessStories"),
  { ssr: true }
);
const HealthcareTechnologyPartnerTechnologyStack = dynamic(
  () => import("./components/HealthcareTechnologyPartnerTechnologyStack"),
  { ssr: true }
);
const MicrosoftFoundryWhyChooseWithTestimonials = dynamic(
  () =>
    import(
      "@/app/services/microsoft-foundry-development/components/MicrosoftFoundryWhyChooseWithTestimonials"
    ),
  { ssr: true }
);
const HealthcareTechnologyPartnerFAQ = dynamic(
  () => import("./components/HealthcareTechnologyPartnerFAQ"),
  { ssr: true }
);
const LightContactSection = dynamic(
  () => import("@/components/homepage-light/LightContactSection"),
  { ssr: true }
);

const SITE_URL = "https://www.softreetechnology.com";
const PAGE_URL = `${SITE_URL}/industries/healthcare-technology-partner`;

const HEALTHCARE_CASE_STUDY_SLUGS = [
  "wellkies-healthcare-consultation-platform",
  "hospital-stock-management-inventory-optimization",
  "operating-room-scheduling-optimization-agent",
  "clinical-trial-recruitment-eligibility-agent",
  "hospital-operations-bed-management-agent",
] as const;

const healthcareCaseStudiesBySlugQuery = groq`
  *[_type == "caseStudy" && coalesce(visibility, status, "published") == "published" && slug.current in $slugs] {
    title,
    "slug": slug.current,
    excerpt,
    mainImage { asset->{ url }, alt },
    mainImageUrl,
    keyResults,
    metrics
  }
`;

type SanityCaseStudyRow = {
  title?: string;
  slug?: string;
  excerpt?: unknown;
  mainImage?: { asset?: { url?: string }; alt?: string } | null;
  mainImageUrl?: string | null;
  keyResults?: Array<{ value?: string; label?: string }> | null;
  metrics?: Array<{ value?: string; label?: string }> | null;
};

function toPlainText(value: unknown): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (typeof item === "string") return item;
        if (item && typeof item === "object" && "children" in item) {
          const children = (item as { children?: Array<{ text?: string }> }).children;
          return (children || []).map((child) => child?.text || "").join(" ");
        }
        return "";
      })
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();
  }
  return "";
}

async function getHealthcareCaseStudies(): Promise<SanityHealthcareCaseStudy[]> {
  try {
    const rows = await sanityFetch<SanityCaseStudyRow[]>(
      healthcareCaseStudiesBySlugQuery,
      { slugs: [...HEALTHCARE_CASE_STUDY_SLUGS] },
      { tags: ["caseStudy"] }
    );

    if (!rows || rows.length === 0) return [];

    const bySlug = new Map<string, SanityCaseStudyRow>();
    for (const row of rows) {
      if (row.slug) bySlug.set(row.slug, row);
    }

    return HEALTHCARE_CASE_STUDY_SLUGS.map<SanityHealthcareCaseStudy | null>((slug) => {
      const row = bySlug.get(slug);
      if (!row || !row.title) return null;
      const rawHighlights = row.keyResults?.length ? row.keyResults : row.metrics;
      const highlights = (rawHighlights || [])
        .filter((h): h is { value: string; label: string } => Boolean(h?.value && h?.label))
        .slice(0, 2);

      return {
        slug,
        title: row.title,
        excerpt: toPlainText(row.excerpt),
        imageUrl: row.mainImage?.asset?.url || row.mainImageUrl || null,
        imageAlt: row.mainImage?.alt || row.title,
        highlights: highlights.length > 0 ? highlights : undefined,
      };
    }).filter((item): item is SanityHealthcareCaseStudy => item !== null);
  } catch {
    return [];
  }
}

export const metadata: Metadata = applyPageOg("/industries/healthcare-technology-partner", {
  title: {
    absolute: "Healthcare Technology Partner | Softree Technology",
  },
  description:
    "Partner with Softree Technology for healthcare apps, data and AI solutions, workflow automation, and Microsoft Fabric modernization.",
  alternates: {
    canonical: PAGE_URL,
  },
  keywords: [
    "Healthcare Technology Partner",
    "Healthcare Technology Solutions",
    "Healthcare Technology Services",
    "Healthcare Software Development",
    "Healthcare Application Development",
    "Healthcare Mobile App Development",
    "Healthcare Web Application Development",
    "Healthcare AI Solutions",
    "Healthcare Data Engineering",
    "Healthcare Automation Solutions",
    "Healthcare Digital Transformation",
    "Healthcare Power Platform Solutions",
    "Microsoft Fabric for Healthcare",
    "Healthcare Technology Consulting",
    "Healthcare IT Solutions",
    "Healthcare Data Modernization",
  ],
  openGraph: {
    title: "Healthcare Technology Partner | Softree Technology",
    description:
      "Partner with Softree Technology for healthcare apps, data and AI solutions, workflow automation, and Microsoft Fabric modernization.",
    url: PAGE_URL,
    siteName: "Softree Technology",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Healthcare Technology Partner | Softree Technology",
    description:
      "Partner with Softree Technology for healthcare apps, data and AI solutions, workflow automation, and Microsoft Fabric modernization.",
  },
});

const healthcareStructuredData = {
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
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Softree Technology",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Healthcare Technology Partner | Softree Technology",
      description:
        "Partner with Softree Technology for healthcare apps, data and AI solutions, workflow automation, and Microsoft Fabric modernization.",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@type": "Thing",
        name: "Healthcare Technology Partner Services",
        description:
          "Healthcare application development, data engineering, AI solutions, workflow automation, Power Platform, and Microsoft Fabric modernization.",
      },
      breadcrumb: {
        "@id": `${PAGE_URL}#breadcrumb`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Industries",
          item: `${SITE_URL}/industries`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Healthcare Technology Partner",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Healthcare Technology Partner Services",
      serviceType:
        "Healthcare Application Development, Data Engineering, AI & Microsoft Modernization",
      category: "Healthcare Technology & Digital Transformation",
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      areaServed: "Worldwide",
      url: PAGE_URL,
      description:
        "End-to-end healthcare technology capabilities including mobile and web app development, data engineering, AI agents, Power Platform automation, and Microsoft Fabric migration.",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Healthcare Technology Capabilities",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Healthcare Mobile App Development",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Healthcare Web Application Development",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Healthcare Data & AI Solutions",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Healthcare Agentic AI Development",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Healthcare Power Platform Solutions",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Healthcare Migration to Microsoft Fabric",
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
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

export default async function HealthcareTechnologyPartnerPage() {
  const caseStudies = await getHealthcareCaseStudies();

  return (
    <main className="min-h-screen bg-white font-sans text-slate-900 selection:bg-orange-500 selection:text-white overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(healthcareStructuredData),
        }}
      />
      <NavigationClient />

      <HealthcareTechnologyPartnerHero />

      <TrustedBrandsMarquee />

      <HealthcareTechnologyPartnerServices />

      <HealthcareTechnologyPartnerChallenges />

      <HealthcareTechnologyPartnerProcess />

      <HealthcareTechnologyPartnerSuccessStories caseStudies={caseStudies} />

      <HealthcareTechnologyPartnerTechnologyStack />

      <MicrosoftFoundryWhyChooseWithTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>

      <HealthcareTechnologyPartnerFAQ />

      <LightContactSection />

      <Footer />
    </main>
  );
}
