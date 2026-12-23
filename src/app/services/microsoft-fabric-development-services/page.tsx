import HeroWithTestimonial from "./hero";
import AIReadinessBanner from "./components/AIReadinessBanner";
import { FabricServices } from "./components/FabricServices";
import { FabricStickyScroll } from "./components/FabricStickyScroll";
import SoftreeEnterpriseCarousel from "./components/SoftreeEnterpriseCarousel";
import FabricCaseStudies from "./casestudies";
import WhyChooseWithTestimonials from "./why";
import TrustedBrandsMarquee from "../offshore-power-platform-development/trust";
import { FabricHowWeWork } from "./components/FabricHowWeWork";
import FabricTechnologyStack from "./components/FabricTechnologyStack";
import FabricArchitectureWarp from "./components/FabricArchitectureWarp";
import FabricDevelopmentProcess from "./components/FabricDevelopmentProcess";
import FabricOffshoreEngineeringSection from "./components/FabricOffshoreEngineeringSection";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import LightContactSection from "@/components/homepage-light/LightContactSection";
import LightFAQExact from "@/components/homepage-light/LightFAQExact";
import FabricWhoDoWeServeSection from "./components/FabricWhoDoWeServeSection";
import type { Metadata } from "next";

const fabricFAQs = [
  {
    id: 1,
    serial: "question 01",
    question: "What Microsoft Fabric consulting and development services do you offer?",
    answer:
      "We offer comprehensive Microsoft Fabric consulting and development services tailored to enterprise needs. Our offshore engineering teams specialize in full-scale Microsoft Fabric implementation, encompassing Data Factory for robust ETL/ELT pipelines, Synapse Data Engineering for scalable data processing, Synapse Data Science for machine learning workloads, Synapse Real-Time Analytics for streaming data, and advanced Power BI visualization. By leveraging a unified architecture, we build end-to-end analytics platforms that seamlessly connect OneLake with all your structured and unstructured enterprise data sources, ensuring high performance, centralized governance, and accelerated time-to-insight.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "How long does it take to develop a Microsoft Fabric solution?",
    answer:
      "The development timeline for a Microsoft Fabric solution depends on the complexity of your data ecosystem. Simple setups and proof-of-concepts—often focused on core OneLake configuration and basic Power BI reporting—typically take 4-6 weeks. For complex enterprise analytics platforms requiring multi-source integration, custom ETL/ELT data pipelines via Data Factory, Spark-based transformations, and advanced interactive dashboards, projects generally range from 8-12 weeks. Our offshore engineering teams work closely with you during the discovery phase to provide a precise architectural roadmap, detailed scope, and timeline before initiating development.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "Can you integrate Microsoft Fabric with existing systems?",
    answer:
      "Absolutely. Our Microsoft Fabric integration services are designed to unify fragmented data ecosystems. We seamlessly integrate Fabric with enterprise systems like Dynamics 365, SharePoint, SQL Server, on-premises databases, ERP systems, third-party APIs, and legacy multi-cloud environments (AWS, GCP). Utilizing native Fabric connectors and Shortcuts, we establish seamless data flow and logical data virtualization without unnecessary data duplication. This ensures optimal lakehouse organization, robust data governance, and unified access controls across your entire hybrid or cloud data architecture.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "Do you provide ongoing support and maintenance for Microsoft Fabric solutions?",
    answer:
      "Yes, we offer dedicated managed services and ongoing support for Microsoft Fabric environments. Beyond initial implementation, our offshore engineering teams provide continuous operational support, proactive performance monitoring, and advanced architecture optimization. We actively manage your OneLake environment, maintain and troubleshoot complex ETL pipelines in Data Factory, optimize Synapse compute costs, and ensure your Fabric data workloads—from Real-Time Analytics to Power BI semantic models—run reliably and efficiently in production.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "How do you handle Microsoft Fabric security and governance?",
    answer:
      "Data security and governance are central to our Microsoft Fabric development approach. We strictly implement Microsoft best practices, leveraging deep integration with Microsoft Purview for comprehensive data lineage, cataloging, and policy enforcement. Our security engineers configure robust workspace identity management, robust row-level security (RLS) and column-level security (CLS) within semantic models, and role-based access control (RBAC). We ensure your unified data architecture complies fully with your organization's internal governance rules and global compliance standards, protecting your enterprise data assets at every layer.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "Can Softree work as a white-label Microsoft Fabric development partner?",
    answer:
      "Yes, Softree is a trusted white-label Microsoft Fabric development partner for consulting firms and system integrators worldwide. We provide flexible, high-tier offshore engineering capacity that operates entirely behind your brand. This partnership model allows you to confidently expand your data and analytics service offerings and retain the primary client relationship, while our specialized Fabric architects, data engineers, and Power BI experts handle the complex technical delivery, architecture design, and backend development.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "Can you provide dedicated Microsoft Fabric developers?",
    answer:
      "Yes, we offer flexible engagement models tailored to your specific project needs. You can augment your existing staff by engaging individual, pre-vetted Microsoft Fabric developers, or you can build a complete, dedicated offshore Fabric engineering team. Our teams typically include Fabric Solution Architects, Data Engineers, and Power BI Analytics Engineers who work seamlessly as an extension of your in-house staff, adopting your workflows, communication tools, and Agile methodologies to accelerate your data initiatives.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "Can Softree support Fabric migration?",
    answer:
      "Yes, Softree specializes in complex data platform migrations and modernization initiatives moving to Microsoft Fabric. Our experts conduct thorough assessments of your existing legacy systems—such as on-premises SQL Server, legacy Azure Synapse, AWS Redshift, or traditional data warehouses. We then design a strategic migration roadmap and execute the seamless transition of your data, ETL pipelines, and BI reporting into a unified Fabric lakehouse architecture, ensuring zero data loss, minimal downtime, and improved long-term ROI.",
  },
]

export const metadata: Metadata = {
  title: {
    absolute: "Microsoft Fabric Development Services | Softree",
  },

  description:
    "Offshore Microsoft Fabric development services. Build enterprise OneLake architectures, Synapse data pipelines, and analytics solutions with Softree.",

  keywords: [
    "Microsoft Fabric Development Services",
    "Microsoft Fabric Services",
    "Microsoft Fabric Engineering Services",
    "Microsoft Fabric Development Team",
    "Offshore Microsoft Fabric Team",
    "Microsoft Fabric Data Engineering",
    "Microsoft Fabric Implementation",
    "Microsoft Fabric Analytics",
    "Microsoft Fabric Migration Services",
  ],

  alternates: {
    canonical:
      "https://www.softreetechnology.com/services/microsoft-fabric-development-services",
  },

  openGraph: {
    title: "Microsoft Fabric Development Services | Softree",
    description:
      "Offshore Microsoft Fabric development services. Build enterprise OneLake architectures, Synapse data pipelines, and analytics solutions with Softree.",
    url:
      "https://www.softreetechnology.com/services/microsoft-fabric-development-services",
    siteName: "Softree Technology",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Microsoft Fabric Development Services | Softree",
    description:
      "Offshore Microsoft Fabric development services. Build enterprise OneLake architectures, Synapse data pipelines, and analytics solutions with Softree.",
  },
};
export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.softreetechnology.com/#organization",
        "name": "Softree Technology",
        "url": "https://www.softreetechnology.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.softreetechnology.com/logo/Softree-Technology-Final-Logo.png"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.softreetechnology.com/services/microsoft-fabric-development-services#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.softreetechnology.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": "https://www.softreetechnology.com/services"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Microsoft Fabric Development Services",
            "item": "https://www.softreetechnology.com/services/microsoft-fabric-development-services"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://www.softreetechnology.com/services/microsoft-fabric-development-services#service",
        "name": "Microsoft Fabric Development Services",
        "description": "Offshore Microsoft Fabric development team delivering data engineering, analytics, integration, migration, and scalable Microsoft Fabric solutions.",
        "provider": {
          "@id": "https://www.softreetechnology.com/#organization"
        },
        "serviceType": "Data Engineering & Analytics Platform Development",
        "areaServed": "Worldwide"
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.softreetechnology.com/services/microsoft-fabric-development-services#faq",
        "mainEntity": fabricFAQs.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      },
      {
        "@type": "VideoObject",
        "@id": "https://www.softreetechnology.com/services/microsoft-fabric-development-services#video",
        "name": "Microsoft Fabric Architecture & Offshore Development Team Overview",
        "description": "Discover how Softree Technology delivers offshore and white-label Microsoft Fabric engineering, unified data pipelines, OneLake analytics, and enterprise BI solutions.",
        "thumbnailUrl": [
          "https://www.softreetechnology.com/ai-development-service-video/fabric-ai-banner-poster.webp",
          "https://www.softreetechnology.com/og-image.png"
        ],
        "uploadDate": "2025-01-15T08:00:00+00:00",
        "contentUrl": "https://www.softreetechnology.com/ai-development-service-video/ai-2.mp4",
        "embedUrl": "https://www.softreetechnology.com/services/microsoft-fabric-development-services",
        "duration": "PT11S",
        "publisher": {
          "@type": "Organization",
          "name": "Softree Technology",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.softreetechnology.com/logo/Softree-Technology-Final-Logo.png"
          }
        }
      }
    ]
  };

  return (
    <main className="relative min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <NavigationClient />
      <HeroWithTestimonial />
      <TrustedBrandsMarquee className="!py-7 lg:!py-9" />
      {/* <AIReadinessBanner />*/}
      {/* <FabricServices />*/}
      {/* <FabricWhoDoWeServeSection className="bg-white" /> */}
      <FabricStickyScroll />
      <FabricArchitectureWarp />
      <SoftreeEnterpriseCarousel />
      <FabricDevelopmentProcess />
      <FabricCaseStudies />
      {/* <FabricTechnologyStack />*/}
      {/* <FabricOffshoreEngineeringSection /> */}
      {/* <FabricHowWeWork /> */}

      <WhyChooseWithTestimonials />
      <LightFAQExact faqs={fabricFAQs} />
      <LightContactSection className="py-7 lg:py-9" />


      <Footer />
    </main>
  );
}
