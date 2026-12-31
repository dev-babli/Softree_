import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { groq } from "next-sanity";
import { applyPageOg } from "@/lib/site-metadata";
import { sanityFetch } from "@/cms/lib/fetch";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import HealthcareWebApplicationHero from "./components/HealthcareWebApplicationHero";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import type { SanityHealthcareCaseStudy } from "./components/HealthcareWebApplicationSuccessStories";
import { faqs } from "./data/faqs";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

// Dynamically import below-the-fold sections to prioritize Hero LCP and reduce initial hydration cost
const HealthcareWebApplicationServices = dynamic(
  () => import("./components/HealthcareWebApplicationServices"),
  { ssr: true }
);
const HealthcareWebApplicationChallenges = dynamic(
  () => import("./components/HealthcareWebApplicationChallenges"),
  { ssr: true }
);
const HealthcareWebApplicationProcess = dynamic(
  () => import("./components/HealthcareWebApplicationProcess"),
  { ssr: true }
);
const HealthcareWebApplicationSuccessStories = dynamic(
  () => import("./components/HealthcareWebApplicationSuccessStories"),
  { ssr: true }
);
const HealthcareWebApplicationTechnologyStack = dynamic(
  () => import("./components/HealthcareWebApplicationTechnologyStack"),
  { ssr: true }
);
const MicrosoftFoundryWhyChooseWithTestimonials = dynamic(
  () =>
    import(
      "@/app/services/microsoft-foundry-development/components/MicrosoftFoundryWhyChooseWithTestimonials"
    ),
  { ssr: true }
);
const HealthcareWebApplicationFAQ = dynamic(
  () => import("./components/HealthcareWebApplicationFAQ"),
  { ssr: true }
);
const LightContactSection = dynamic(
  () => import("@/components/homepage-light/LightContactSection"),
  { ssr: true }
);

const SITE_URL = "https://www.softreetechnology.com";
const PARENT_URL = `${SITE_URL}/industries/healthcare-technology-partner`;
const PAGE_URL = `${SITE_URL}/industries/healthcare-web-application-development`;

const HEALTHCARE_WEB_CASE_STUDY_SLUGS = [
  "wellkies-healthcare-consultation-platform",
  "multilingual-patient-appointment-portal",
  "labtrack-pro-pathology-report-management",
  "hospital-stock-management-inventory-optimization",
  "operating-room-scheduling-optimization-agent",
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

async function getHealthcareWebCaseStudies(): Promise<SanityHealthcareCaseStudy[]> {
  try {
    const rows = await sanityFetch<SanityCaseStudyRow[]>(
      healthcareCaseStudiesBySlugQuery,
      { slugs: [...HEALTHCARE_WEB_CASE_STUDY_SLUGS] },
      { tags: ["caseStudy"] }
    );

    if (!rows || rows.length === 0) return [];

    const bySlug = new Map<string, SanityCaseStudyRow>();
    for (const row of rows) {
      if (row.slug) bySlug.set(row.slug, row);
    }

    return HEALTHCARE_WEB_CASE_STUDY_SLUGS.map<SanityHealthcareCaseStudy | null>((slug) => {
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
  "/industries/healthcare-web-application-development",
  {
    title: {
      absolute: "Healthcare Web Application Development | Softree Technology",
    },
    description:
      "Build healthcare web applications, patient portals and clinical workflows with Softree Technology. Create connected digital healthcare solutions.",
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
      "Healthcare Web Application Development Services",
      "Healthcare Web Application Development",
      "Healthcare Web Development Services",
      "Healthcare Web App Development",
      "Custom Healthcare Web Application Development",
      "Healthcare Software Development",
      "Healthcare Web Application Development Company",
      "Healthcare Application Development",
      "Patient Portal Development",
      "Healthcare Portal Development",
      "Hospital Management Web Application",
      "Clinic Management Software Development",
      "Telehealth Web Application Development",
      "Healthcare SaaS Development",
      "Clinical Workflow Application Development",
      "Healthcare Administrative Software",
      "Healthcare API Integration",
      "Healthcare Application Modernization",
      "Custom Patient Management Software",
      "Digital Healthcare Platform Development",
    ],
    openGraph: {
      title: "Healthcare Web Application Development | Softree Technology",
      description:
        "Build healthcare web applications, patient portals and clinical workflows with Softree Technology. Create connected digital healthcare solutions.",
      url: PAGE_URL,
      siteName: "Softree Technology",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Healthcare Web Application Development | Softree Technology",
      description:
        "Build healthcare web applications, patient portals and clinical workflows with Softree Technology. Create connected digital healthcare solutions.",
    },
  }
);

const healthcareWebStructuredData = {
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
      name: "Healthcare Web Application Development | Softree Technology",
      description:
        "Build healthcare web applications, patient portals and clinical workflows with Softree Technology. Create connected digital healthcare solutions.",
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      mainEntity: {
        "@id": `${PAGE_URL}#service`,
      },
      about: {
        "@type": "Thing",
        name: "Healthcare Web Application Development Services",
        description:
          "Custom healthcare web application development for patient portals, hospital and clinic management applications, telehealth platforms, and clinical and administrative workflows.",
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
          name: "Healthcare Web Application Development",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Healthcare Web Application Development Services",
      serviceType:
        "Custom Healthcare Web Applications, Patient Portals, Hospital Management & Telehealth Platforms",
      category: "Healthcare Web Application Development",
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      areaServed: "Worldwide",
      url: PAGE_URL,
      description:
        "Tailored healthcare web applications for patient portals, hospital and clinic management, digital consultations, clinical and administrative workflows, and healthcare SaaS integrations.",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Healthcare Web Application Capabilities",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Custom Healthcare Web Application Development",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Patient Portal Development",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Hospital & Clinic Management Applications",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Telehealth & Digital Consultation Platforms",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Clinical & Administrative Workflow Applications",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Healthcare SaaS & Application Integration",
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

export default async function HealthcareWebApplicationDevelopmentPage() {
  const caseStudies = await getHealthcareWebCaseStudies();

  return (
    <main className="min-h-screen bg-white font-sans text-slate-900 selection:bg-orange-500 selection:text-white overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(healthcareWebStructuredData),
        }}
      />
      <NavigationClient />

      <HealthcareWebApplicationHero />

      <TrustedBrandsMarquee />

      <HealthcareWebApplicationServices />

      <HealthcareWebApplicationChallenges />

      <HealthcareWebApplicationProcess />

      <HealthcareWebApplicationSuccessStories caseStudies={caseStudies} />

      <HealthcareWebApplicationTechnologyStack />

      <MicrosoftFoundryWhyChooseWithTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>

      <HealthcareWebApplicationFAQ />

      <LightContactSection />

      <Footer />
    </main>
  );
}
