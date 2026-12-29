"use client";

import WhyChooseTestimonialsSection, {
  type WhyChooseItem,
} from "@/components/sections/WhyChooseTestimonialsSection";
import {
  Cpu,
  Workflow,
  Users,
  Tag,
  ShieldCheck,
  Expand,
} from "lucide-react";

const ETL_WHY_CHOOSE: WhyChooseItem[] = [
  {
    icon: Cpu,
    title: "Microsoft Technology Expertise",
    desc: "Engineering capabilities across Microsoft Fabric, Azure, SQL Server, Power BI, and enterprise integration platforms.",
  },
  {
    icon: Workflow,
    title: "End-to-End Data Engineering",
    desc: "Support across data architecture, pipeline development, optimization, migration, testing, and deployment.",
  },
  {
    icon: Users,
    title: "Flexible Offshore Engineering",
    desc: "Extend your data engineering capacity with dedicated engineering resources from India.",
  },
  {
    icon: Tag,
    title: "White-Label Development",
    desc: "Support technology consulting companies and implementation partners with engineering delivery under their own brand.",
  },
  {
    icon: ShieldCheck,
    title: "Security and Quality Focus",
    desc: "ISO 27001:2022 and ISO 9001:2015 certified management systems.",
  },
  {
    icon: Expand,
    title: "Flexible Engagement Models",
    desc: "Choose hourly engineering, dedicated resources, or project-based delivery.",
  },
];

export default function ETLProcessOptimizationWhyChoose() {
  return (
    <WhyChooseTestimonialsSection
      whyChoose={ETL_WHY_CHOOSE}
      testimonialCardTheme="orange-red"
    />
  );
}
