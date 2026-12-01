"use client";

import React from "react";
import LightFAQExact from "@/components/homepage-light/LightFAQExact";
import { uipathPowerAutomateFAQs, type FAQItem } from "../data/faqs";

export { uipathPowerAutomateFAQs };

export default function UiPathPowerAutomateFAQ({ faqs }: { faqs?: FAQItem[] }) {
  return <LightFAQExact faqs={faqs || uipathPowerAutomateFAQs} />;
}

export { UiPathPowerAutomateFAQ as FAQ };
