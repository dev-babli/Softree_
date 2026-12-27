import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { groq } from "next-sanity";
import { applyPageOg } from "@/lib/site-metadata";
import { sanityFetch } from "@/cms/lib/fetch";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import DataMigrationServicesHero from "./components/DataMigrationServicesHero";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";
import type { SanityMigrationCaseStudy } from "./components/DataMigrationServicesSuccessStories";
import { faqs } from "./data/faqs";
import TrustRecognitionSection from "@/components/homepage-light/TrustRecognitionSection";
import ClutchRiskFreeTrialSection from "@/components/sections/ClutchRiskFreeTrialSection";

// Dynamically import below-the-fold sections to prioritize Hero LCP and reduce initial hydration cost
const DataMigrationServices = dynamic(
  () => import("./components/DataMigrationServices"),
  { ssr: true }
);
const DataMigrationServicesChallenges = dynamic(
  () => import("./components/DataMigrationServicesChallenges"),
  { ssr: true }
);
const DataMigrationServicesProcess = dynamic(
  () => import("./components/DataMigrationServicesProcess"),
  { ssr: true }
);
const DataMigrationServicesSuccessStories = dynamic(
  () => import("./components/DataMigrationServicesSuccessStories"),
  { ssr: true }
);
const DataMigrationServicesTechnologyStack = dynamic(
  () => import("./components/DataMigrationServicesTechnologyStack"),
  { ssr: true }
);
const MicrosoftFoundryWhyChooseWithTestimonials = dynamic(
  () =>
    import(
      "@/app/services/microsoft-foundry-development/components/MicrosoftFoundryWhyChooseWithTestimonials"
    ),
  { ssr: true }
);
const DataMigrationServicesFAQ = dynamic(
  () => import("./components/DataMigrationServicesFAQ"),
  { ssr: true }
);
const LightContactSection = dynamic(
  () => import("@/components/homepage-light/LightContactSection"),
  { ssr: true }
);

const SITE_URL = "https://www.softreetechnology.com";
const PAGE_URL = `${SITE_URL}/services/data-migration-services`;

const MIGRATION_CASE_STUDY_SLUGS = [
  "sql-server-to-microsoft-fabric-data-warehouse-migration",
  "azure-synapse-to-microsoft-fabric-migration",
  "enterprise-lakehouse-power-bi-modernization",
  "tableau-to-power-bi-migration",
  "tableau-server-to-tableau-cloud-migration",
  "azure-data-platform-migration-microsoft-fabric",
] as const;

const migrationCaseStudiesBySlugQuery = groq`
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

async function getMigrationCaseStudies(): Promise<SanityMigrationCaseStudy[]> {
  try {
    const rows = await sanityFetch<SanityCaseStudyRow[]>(
      migrationCaseStudiesBySlugQuery,
      { slugs: [...MIGRATION_CASE_STUDY_SLUGS] },
      { tags: ["caseStudy"] }
    );

    if (!rows || rows.length === 0) return [];

    const bySlug = new Map<string, SanityCaseStudyRow>();
    for (const row of rows) {
      if (row.slug) bySlug.set(row.slug, row);
    }

    return MIGRATION_CASE_STUDY_SLUGS.map<SanityMigrationCaseStudy | null>((slug) => {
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
    }).filter((item): item is SanityMigrationCaseStudy => item !== null);
  } catch {
    return [];
  }
}

export const metadata: Metadata = applyPageOg("/services/data-migration-services", {
  title: {
    absolute: "Data Migration Services | Softree Technology",
  },
  description:
    "Modernize your enterprise data ecosystem with Softree. Expert migration services for BI platforms, databases, data warehouses and ETL pipelines.",
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  keywords: [
    "Data Migration Services",
    "Enterprise Data Migration",
    "Data Migration Solutions",
    "Data Migration Strategy",
    "BI and Analytics Migration",
    "Data Warehouse Migration",
    "Database Migration",
    "ETL and Data Pipeline Migration",
    "Cloud Data Platform Migration",
    "Data Lake and Lakehouse Migration",
    "Microsoft Fabric Migration",
    "Databricks Migration",
  ],
  openGraph: {
    title: "Data Migration Services | Softree Technology",
    description:
      "Modernize your enterprise data ecosystem with Softree. Expert migration services for BI platforms, databases, data warehouses and ETL pipelines.",
    url: PAGE_URL,
    siteName: "Softree Technology",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Migration Services | Softree Technology",
    description:
      "Modernize your enterprise data ecosystem with Softree. Expert migration services for BI platforms, databases, data warehouses and ETL pipelines.",
  },
});

const dataMigrationStructuredData = {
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
      name: "Data Migration Services | Softree Technology",
      description:
        "Modernize your enterprise data ecosystem with Softree. Expert migration services for BI platforms, databases, data warehouses and ETL pipelines.",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      inLanguage: "en-US",
      mainEntity: {
        "@id": `${PAGE_URL}#service`,
      },
      about: {
        "@type": "Thing",
        name: "Enterprise Data Migration Services",
        description:
          "Cloud and enterprise data migration services across BI platforms, databases, data warehouses, ETL pipelines, lakehouses, Microsoft Fabric, and Databricks.",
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
          name: "Services",
          item: `${SITE_URL}/services`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Data Migration Services",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Enterprise Data Migration Services",
      serviceType:
        "Cloud, BI, Database, Data Warehouse, ETL Pipeline, Microsoft Fabric & Databricks Migration",
      category: "Enterprise Data Migration & Modernization",
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      areaServed: "Worldwide",
      url: PAGE_URL,
      description:
        "End-to-end enterprise data migration solutions covering BI and analytics migration, data warehouse migration, database migration, ETL and data pipeline migration, cloud data platform migration, data lake and lakehouse migration, Microsoft Fabric migration, and Databricks migration.",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Cloud and Enterprise Data Migration Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "BI and Analytics Migration",
              url: `${SITE_URL}/services/tableau-to-power-bi-migration`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Data Warehouse Migration",
              url: `${SITE_URL}/services/teradata-to-databricks`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Database Migration",
              url: `${SITE_URL}/services/sql-server-to-microsoft-fabric-migration`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "ETL and Data Pipeline Migration",
              url: `${SITE_URL}/services/azure-data-factory-to-microsoft-fabric-migration`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Cloud Data Platform Migration",
              url: `${SITE_URL}/services/azure-synapse-to-microsoft-fabric-migration`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Data Lake and Lakehouse Migration",
              url: `${SITE_URL}/services/synapse-to-databricks`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Microsoft Fabric Migration",
              url: `${SITE_URL}/services/power-bi-to-microsoft-fabric-migration`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Databricks Migration",
              url: `${SITE_URL}/services/ssis-to-databricks-migration`,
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

export default async function DataMigrationServicesPage() {
  const caseStudies = await getMigrationCaseStudies();

  return (
    <main className="min-h-screen bg-white font-sans text-slate-900 selection:bg-orange-500 selection:text-white overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(dataMigrationStructuredData),
        }}
      />
      <NavigationClient />

      <DataMigrationServicesHero />

      <TrustedBrandsMarquee />

      <DataMigrationServices />

      <DataMigrationServicesChallenges />

      <DataMigrationServicesProcess />

      <DataMigrationServicesSuccessStories caseStudies={caseStudies} />

      <DataMigrationServicesTechnologyStack />

      <MicrosoftFoundryWhyChooseWithTestimonials />
      <TrustRecognitionSection bgClassName="bg-white" />
      <div className="w-full bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ClutchRiskFreeTrialSection className="!mb-0" />
        </div>
      </div>

      <DataMigrationServicesFAQ />

      <LightContactSection />

      <Footer />
    </main>
  );
}
