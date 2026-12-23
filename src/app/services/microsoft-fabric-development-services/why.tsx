"use client";

import WhyChooseTestimonialsSection, {
  type WhyChooseItem,
} from "@/components/sections/WhyChooseTestimonialsSection";
import {
  Users,
  Tag,
  Expand,
  BrainCircuit,
  UserPlus,
  Globe,
} from "lucide-react";

const FABRIC_WHY_CHOOSE: WhyChooseItem[] = [
  {
    icon: Users,
    title: "Offshore Engineering Teams",
    desc: "Access experienced Microsoft Fabric engineers who integrate with your team to design, develop, and modernize enterprise data platforms.",
  },
  {
    icon: Tag,
    title: "White-Label Delivery",
    desc: "Deliver Microsoft Fabric solutions under your brand while Softree manages data engineering, pipeline development, Power BI integration, and implementation.",
  },
  {
    icon: Expand,
    title: "Flexible & Scalable Engagements",
    desc: "Scale your Microsoft Fabric capabilities with dedicated engineers, project-based delivery, or ongoing data platform modernization support.",
  },
  {
    icon: BrainCircuit,
    title: "AI, Microsoft & Modern Engineering Expertise",
    desc: "Build and modernize data ecosystems using Microsoft Fabric, OneLake, Azure Data Factory, Power BI, Azure AI, and modern data engineering technologies.",
  },
  {
    icon: UserPlus,
    title: "Your Team, Extended",
    desc: "Work with Softree as an extension of your team, from Fabric architecture and data migration to implementation, analytics, and ongoing support.",
  },
  {
    icon: Globe,
    title: "Cost-Effective Global Delivery",
    desc: "Leverage India-based Microsoft Fabric engineering teams to accelerate data modernization while maintaining delivery quality and cost efficiency.",
  },
];

export default function WhyChooseWithTestimonials() {
  return (
    <WhyChooseTestimonialsSection
      whyChoose={FABRIC_WHY_CHOOSE}
      testimonialCardTheme="orange-red"
    />
  );
}
