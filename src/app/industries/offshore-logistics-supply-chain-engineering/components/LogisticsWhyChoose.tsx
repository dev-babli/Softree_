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
    title: "Dedicated Logistics Tech Teams",
    desc: "Experienced supply chain software, EDI, and AI engineers providing dedicated long-term capacity for your freight technology roadmap.",
  },
  {
    icon: Tag,
    title: "Flexible Engagement Models",
    desc: "Choose between dedicated offshore squads, staff augmentation, fixed-scope pilots, or fully managed engineering delivery.",
  },
  {
    icon: Expand,
    title: "End-to-End Engineering",
    desc: "From initial supply chain assessment and architecture design to TMS/WMS integration, continuous testing, and rollout.",
  },
  {
    icon: BrainCircuit,
    title: "High-Availability Cloud Architecture",
    desc: "Enterprise cloud systems built for 99.99% uptime, real-time GPS telemetry streams, and high-volume freight transactions.",
  },
  {
    icon: UserPlus,
    title: "Frictionless Enterprise Integration",
    desc: "Seamlessly integrate custom applications with SAP, Oracle, Manhattan, Blue Yonder, and legacy AS400 freight systems.",
  },
  {
    icon: Globe,
    title: "Post-Launch Continuous Optimization",
    desc: "24/7 monitoring, telemetry pipeline support, SLA governance, and continuous model retraining as shipment volumes scale.",
  },
];

export default function LogisticsWhyChoose() {
  return (
    <WhyChooseTestimonialsSection
      headingPrefix="Engineering Built for"
      headingAccent="Resilient Supply Chains"
      whyChoose={whyChoose}
      feedbackHeading="Trusted by Supply Chain & Logistics Teams"
    />
  );
}
