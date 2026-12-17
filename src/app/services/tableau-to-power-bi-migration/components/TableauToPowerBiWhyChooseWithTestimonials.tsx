"use client";

import {
  Users,
  Tag,
  Expand,
  BrainCircuit,
  UserPlus,
  Globe,
} from "lucide-react";
import WhyChooseTestimonialsSection, {
  type WhyChooseItem,
} from "@/components/sections/WhyChooseTestimonialsSection";

const whyChoose: WhyChooseItem[] = [
  {
    icon: Users,
    title: "Offshore Power BI Engineering Teams",
    desc: "Access experienced, pre-vetted Power BI developers and DAX specialists that integrate seamlessly with your team.",
  },
  {
    icon: Tag,
    title: "White-Label Delivery",
    desc: "Deliver solutions under your brand while Softree handles workbook conversion, DAX scripting, and QA behind the scenes.",
  },
  {
    icon: Expand,
    title: "Flexible & Scalable Engagements",
    desc: "Scale BI engineering capacity through dedicated teams, sprint delivery, or on-demand offshore resources.",
  },
  {
    icon: BrainCircuit,
    title: "Deep Microsoft BI & Fabric Expertise",
    desc: "Convert and modernize reporting solutions across Power BI Desktop/Service, Fabric OneLake, Direct Lake, and Purview.",
  },
  {
    icon: UserPlus,
    title: "Your Team, Extended",
    desc: "Work with Softree as an extension of your engineering team, from discovery and DAX translation through production deployment.",
  },
  {
    icon: Globe,
    title: "Cost-Effective Global Delivery",
    desc: "Leverage India-based BI engineering teams to maximize delivery speed and reduce migration costs while maintaining quality.",
  },
];

export function TableauToPowerBiWhyChooseWithTestimonials() {
  return (
    <WhyChooseTestimonialsSection
      whyChoose={whyChoose}
      feedbackHeading="Trusted by Global Engineering Teams"
    />
  );
}

export default TableauToPowerBiWhyChooseWithTestimonials;
