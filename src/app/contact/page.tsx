"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import NavigationClient from "@/components/sections/navigation-client";
import Footer from "@/components/sections/footer";
import Gallery from "@/components/Gallery/Gallery";
import ContactHero from "./ContactHero";
import ContactHub from "./ContactHub";
import { LightTestimonialFeature } from "@/components/qc/homepage-light/LightTestimonialFeature";
import TrustedBrandsMarquee from "@/app/services/offshore-power-platform-development/trust";

import { CONTACT_FAQS } from "@/data/contact-page";

const FdaMapsSectionLazy = dynamic(
  () => import("@/components/sections/FdaMapsSection"),
  { loading: () => <div className="min-h-[50vh] w-full bg-[#000000]" aria-hidden="true" /> }
);

const LightFAQExact = dynamic(
  () => import("@/components/homepage-light/LightFAQExact"),
  { loading: () => <div className="min-h-[48vh] w-full bg-white" aria-hidden="true" /> }
);

/**
 * Contact — focused conversion flow
 *  1. Hero — editorial headline + live office clocks
 *  2. Hub — message form + inline Calendly
 *  3. Gallery — three global offices
 *  4. Global map — tap pins (no scroll pin)
 *  5. FAQ — LightFAQExact accordion
 *  6. Footer
 */
export default function ContactPage() {
  useEffect(() => {
    import("gsap/ScrollTrigger").then((mod) => {
      const ST = mod.ScrollTrigger || mod.default;
      if (!ST) return;
      try {
        ST.getAll().forEach((trigger: any) => {
          if (trigger.pin) trigger.kill();
        });
        requestAnimationFrame(() => {
          try {
            ST.refresh(true);
          } catch (e) {
            console.warn("ScrollTrigger refresh error:", e);
          }
        });
      } catch (e) {
        console.warn("ScrollTrigger cleanup error:", e);
      }
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#000000] text-white">
      <NavigationClient />

      <ContactHero />
      <ContactHub />
      <LightTestimonialFeature />
      <TrustedBrandsMarquee />
      <Gallery
        title="Pay Us A Visit"
        ctaLabel="Book a call →"
        ctaHref="#schedule"
      />
      <FdaMapsSectionLazy embedded />
      <LightFAQExact faqs={[...CONTACT_FAQS]} />
      <Footer />
    </div>
  );
}
