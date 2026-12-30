"use client";

import React from "react";
import type { EmblaOptionsType } from "embla-carousel";
import {
  Carousel,
  Slider,
  SliderContainer,
  SliderControls,
  ThumbsSlider,
} from "@/components/ui/thumbnail-slider-utils/carousel";
import { cn } from "@/lib/utils";

export interface ThumbnailSlideItem {
  id: string | number;
  src?: string;
  alt?: string;
  title?: string;
  badge?: string;
  caption?: string;
  thumbnailLabel?: string;
  thumbnailSublabel?: string;
  /** Live React document/report UI preview rendered instead of a static image. */
  preview?: React.ReactNode;
}

export interface ThumbnailSliderProps {
  slides: ThumbnailSlideItem[];
  activeIndex?: number;
  onSlideChange?: (index: number) => void;
  options?: EmblaOptionsType;
  showControls?: boolean;
  thumbsClassName?: string;
  className?: string;
}

function ThumbnailSlider({
  slides,
  activeIndex,
  onSlideChange,
  options = { loop: false },
  showControls = true,
  thumbsClassName,
  className,
}: ThumbnailSliderProps) {
  return (
    <div className={cn("w-full", className)}>
      <Carousel
        options={options}
        activeIndex={activeIndex}
        onIndexChange={onSlideChange}
        className="relative"
      >
        <div className="relative">
          <SliderContainer className="gap-3">
            {slides.map((slide) => (
              <Slider
                key={slide.id}
                className="relative min-h-[380px] w-full overflow-hidden rounded-2xl border border-neutral-800 bg-[#0e0a08] sm:min-h-[420px] lg:min-h-[450px]"
                thumbnailSrc={slide.src}
                thumbnailAlt={slide.alt}
                thumbnailLabel={slide.thumbnailLabel ?? slide.title}
                thumbnailSublabel={slide.thumbnailSublabel}
              >
                {slide.preview ? (
                  <div className="h-full w-full">{slide.preview}</div>
                ) : (
                  slide.src && (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={slide.src}
                        width={1400}
                        height={800}
                        alt={slide.alt ?? slide.title ?? "Preview"}
                        className="h-full w-full object-cover"
                      />
                      {(slide.badge || slide.title || slide.caption) && (
                        <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/45 to-transparent p-5 sm:p-7">
                          {slide.badge && (
                            <span className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#FF5812]/45 bg-[#FF5812]/20 px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#FFB38A] backdrop-blur-md">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
                              {slide.badge}
                            </span>
                          )}
                          {slide.title && (
                            <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                              {slide.title}
                            </h3>
                          )}
                          {slide.caption && (
                            <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-neutral-200 sm:text-sm">
                              {slide.caption}
                            </p>
                          )}
                        </div>
                      )}
                    </>
                  )
                )}
              </Slider>
            ))}
          </SliderContainer>

          {showControls && (
            <div className="absolute right-4 top-3.5 z-10">
              <SliderControls />
            </div>
          )}
        </div>

        <ThumbsSlider
          className="px-0.5 pb-1"
          thumbsClassName={thumbsClassName ?? "basis-[32%] sm:basis-[22%] md:basis-0 md:flex-1"}
        />
      </Carousel>
    </div>
  );
}

export { ThumbnailSlider };
export default ThumbnailSlider;
