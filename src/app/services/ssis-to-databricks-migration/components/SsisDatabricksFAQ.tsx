"use client";

import React from "react";
import LightFAQExact from "@/components/homepage-light/LightFAQExact";
import { ssisDatabricksFAQs, type FAQItem } from "../data/faqs";

export { ssisDatabricksFAQs };

export default function SsisDatabricksFAQ({ faqs }: { faqs?: FAQItem[] }) {
  return <LightFAQExact faqs={faqs || ssisDatabricksFAQs} />;
}

export { SsisDatabricksFAQ as FAQ };
