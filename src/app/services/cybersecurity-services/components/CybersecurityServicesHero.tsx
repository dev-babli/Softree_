"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";
import { MgEventHeroGrid } from "@/components/ui/mg-event-hero-grid";
import TrustStrip from "@/components/sections/TrustStrip";

export default function CybersecurityServicesHero() {
  return (
    <MgEventHeroGrid
      eyebrow="PENETRATION TESTING & SECURITY ASSESSMENT PARTNER"
      title="Cybersecurity Services & Penetration Testing"
      subtitle="Partner with specialized security engineers to uncover real attack paths across web apps, APIs, Microsoft workloads, and cloud infrastructure before adversaries do."
      bottomLeftLabel="ISO 27001 DISCIPLINED DELIVERY"
      bottomRightLabel="MANUAL VAPT & SECURITY AUDITS"
      emblem={<ShieldCheck className="h-6 w-6 stroke-[2.2]" aria-hidden="true" />}
      bottomSlot={<TrustStrip theme="orange-red-glass" className="!mt-2" />}
    />
  );
}
