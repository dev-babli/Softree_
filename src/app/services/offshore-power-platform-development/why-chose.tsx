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
    title: "Offshore Power Platform Engineering Teams",
    desc: "Access experienced offshore Power Platform engineers and dedicated development teams that support your projects and work as an extension of your team.",
  },

  {
    icon: Tag,
    title: "White-Label Power Platform Delivery",
    desc: "Deliver Microsoft Power Platform solutions under your brand while Softree supports development, QA, integration, and delivery behind the scenes.",
  },

  {
    icon: Expand,
    title: "Flexible & Scalable Engagements",
    desc: "Scale your Power Platform development capacity through dedicated teams, project-based delivery, or flexible offshore resources.",
  },

  {
    icon: BrainCircuit,
    title: "AI, Microsoft & Modern Engineering Expertise",
    desc: "Build and modernize solutions across Microsoft Power Platform, Azure, SharePoint, data, cloud, integrations, and modern application technologies.",
  },

  {
    icon: UserPlus,
    title: "Your Team, Extended",
    desc: "Work with Softree as an extension of your team across Power Platform development, integration, modernization, and ongoing support.",
  },

  {
    icon: Globe,
    title: "Global Offshore Delivery",
    desc: "Extend your delivery capacity with India-based engineering teams supporting international clients and technology partners.",
  },

];

export default function WhyChooseWithTestimonials() {
  return (
    <WhyChooseTestimonialsSection
      eyebrow="Why Choose Softree for Power Platform Development?"
      whyChoose={whyChoose}
    />
  );
}
