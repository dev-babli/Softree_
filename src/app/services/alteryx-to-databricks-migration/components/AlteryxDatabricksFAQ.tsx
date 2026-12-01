"use client";

import React from "react";
import LightFAQExact from "@/components/homepage-light/LightFAQExact";
import { alteryxDatabricksFAQs, type FAQItem } from "../data/faqs";

export { alteryxDatabricksFAQs };

export default function AlteryxDatabricksFAQ({ faqs }: { faqs?: FAQItem[] }) {
  return <LightFAQExact faqs={faqs || alteryxDatabricksFAQs} />;
}

export { AlteryxDatabricksFAQ as FAQ };
