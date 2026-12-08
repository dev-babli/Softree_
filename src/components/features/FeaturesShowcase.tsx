"use client";

import React from "react";
import ProductArcSlider from "./ProductArcSlider";
import InfoSection from "./InfoSection";

/**
 * FeaturesShowcase
 *
 * Two stacked sections (`ProductArcSlider` + `InfoSection`) sharing one
 * continuous `#F8F9FC` canvas.
 */
export default function FeaturesShowcase() {
  return (
    <div className="relative w-full" style={{ backgroundColor: "#F8F9FC" }}>
      <ProductArcSlider />
      <InfoSection />
    </div>
  );
}
