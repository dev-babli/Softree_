import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { groq } from "next-sanity";
import { applyPageOg } from "@/lib/site-metadata";
import { sanityFetch } from "@/cms/lib/fetch";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import HealthcareMobileAppHero from "./components/HealthcareMobileAppHero";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import type { SanityHealthcareCaseStudy } from "./components/HealthcareMobileAppSuccessStories";
import { faqs } from "./data/faqs";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

// Dynamically import below-the-fold sections to prioritize Hero LCP and reduce initial hydration cost
const HealthcareMobileAppServices = dynamic(
  () => import("./components/HealthcareMobileAppServices"),
  { ssr: true }
);
const HealthcareMobileAppChallenges = dynamic(
  () => import("./components/HealthcareMobileAppChallenges"),
  { ssr: true }
);
const HealthcareMobileAppProcess = dynamic(
  () => import("./components/HealthcareMobileAppProcess"),
  { ssr: true }
);
const HealthcareMobileAppSuccessStories = dynamic(
  () => import("./components/HealthcareMobileAppSuccessStories"),
  { ssr: true }
);
const HealthcareMobileAppTechnologyStack = dynamic(
  () => import("./components/HealthcareMobileAppTechnologyStack"),
  { ssr: true }
);
const MicrosoftFoundryWhyChooseWithTestimonials = dynamic(
  () =>
    import(
      "@/app/services/microsoft-foundry-development/components/MicrosoftFoundryWhyChooseWithTestimonials"
    ),
  { ssr: true }
);
const HealthcareMobileAppFAQ = dynamic(
  () => import("./components/HealthcareMobileAppFAQ"),
  { ssr: true }
);
const LightContactSection = dynamic(
  () => import("@/components/homepage-light/LightContactSection"),
  { ssr: true }
);

const SITE_URL = "https://www.softreetechnology.com";
const PARENT_URL = `${SITE_URL}/industries/healthcare-technology-partner`;
const PAGE_URL = `${SITE_URL}/industries/healthcare-mobile-app-development`;

const HEALTHCARE_MOBILE_CASE_STUDY_SLUGS = [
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

async function getHealthcareMobileCaseStudies(): Promise<SanityHealthcareCaseStudy[]> {
  try {
    const rows = await sanityFetch<SanityCaseStudyRow[]>(
      healthcareCaseStudiesBySlugQuery,
      { slugs: [...HEALTHCARE_MOBILE_CASE_STUDY_SLUGS] },
      { tags: ["caseStudy"] }
    );

    if (!rows || rows.length === 0) return [];

    const bySlug = new Map<string, SanityCaseStudyRow>();
    for (const row of rows) {
      if (row.slug) bySlug.set(row.slug, row);
    }

    return HEALTHCARE_MOBILE_CASE_STUDY_SLUGS.map<SanityHealthcareCaseStudy | null>((slug) => {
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

export const metadata: Metadata = applyPageOg(
  "/industries/healthcare-mobile-app-development",
  {
    title: {
      absolute: "Healthcare Mobile App Development | Softree Technology",
    },
    description:
      "Develop healthcare mobile apps for patients, providers and healthcare organizations. Softree Technology builds connected iOS and Android experiences, integrations and digital workflows.",
    alternates: {
      canonical: PAGE_URL,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    keywords: [
      "Healthcare Mobile App Development Services",
      "Healthcare Mobile App Development",
      "Healthcare App Development Company",
      "Healthcare Mobile App Development Company",
      "Custom Healthcare App Development",
      "Healthcare Application Development",
      "Medical Mobile App Development",
      "Patient Engagement App Development",
      "Patient Mobile App Development",
      "Hospital Mobile App Development",
      "Doctor App Development",
      "Telemedicine App Development",
      "Healthcare Appointment App Development",
      "Healthcare Application Integration",
      "Custom Medical Applications",
      "Healthcare Digital Solutions",
      "Healthcare Mobile Application Development Company",
    ],
    openGraph: {
      title: "Healthcare Mobile App Development | Softree Technology",
      description:
        "Develop healthcare mobile apps for patients, providers and healthcare organizations. Softree Technology builds connected iOS and Android experiences, integrations and digital workflows.",
      url: PAGE_URL,
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Healthcare Mobile App Development | Softree Technology",
      description:
        "Develop healthcare mobile apps for patients, providers and healthcare organizations. Softree Technology builds connected iOS and Android experiences, integrations and digital workflows.",
    },
  }
);

const healthcareMobileStructuredData = {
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
      name: "Healthcare Mobile App Development | Softree Technology",
      description:
        "Develop healthcare mobile apps for patients, providers and healthcare organizations. Softree Technology builds connected iOS and Android experiences, integrations and digital workflows.",
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      mainEntity: {
        "@id": `${PAGE_URL}#service`,
      },
      about: {
        "@type": "Thing",
        name: "Healthcare Mobile App Development Services",
        description:
          "Custom healthcare mobile application development for patient engagement, digital consultations, clinician workflows, care coordination, and enterprise integrations.",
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
          item: PARENT_URL,
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Healthcare Mobile App Development",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Healthcare Mobile App Development Services",
      serviceType:
        "Healthcare Mobile Application Development, Digital Consultation Apps & Enterprise Integrations",
      category: "Healthcare Mobile Application Development",
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      areaServed: "Worldwide",
      url: PAGE_URL,
      description:
        "Tailored healthcare mobile applications for patient engagement, appointment management, digital consultations, clinician workflows, and connected healthcare systems.",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Healthcare Mobile Application Capabilities",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Patient Engagement & Appointment Apps",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Telemedicine & Digital Consultation Apps",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Doctor & Clinician Mobile Applications",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Hospital & Care Coordination Applications",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Healthcare Workflow & Administrative Apps",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Custom Healthcare App Integration",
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

export default async function HealthcareMobileAppDevelopmentPage() {
  const caseStudies = await getHealthcareMobileCaseStudies();

  return (
    <main className="min-h-screen bg-white font-sans text-slate-900 selection:bg-orange-500 selection:text-white overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(healthcareMobileStructuredData),
        }}
      />
      <NavigationClient />

      <HealthcareMobileAppHero />

      <TrustedBrandsMarquee />

      <HealthcareMobileAppServices />

      <HealthcareMobileAppChallenges />

      <HealthcareMobileAppProcess />

      <HealthcareMobileAppSuccessStories caseStudies={caseStudies} />

      <HealthcareMobileAppTechnologyStack />

      <MicrosoftFoundryWhyChooseWithTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>

      <HealthcareMobileAppFAQ />

      <LightContactSection />

      <Footer />
    </main>
  );
}
