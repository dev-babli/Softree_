"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType, EmblaOptionsType } from "embla-carousel";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ThumbnailMeta {
  src?: string;
  alt?: string;
  label?: string;
  sublabel?: string;
}

interface CarouselContextValue {
  mainRef: ReturnType<typeof useEmblaCarousel>[0];
  thumbsRef: ReturnType<typeof useEmblaCarousel>[0];
  mainApi: EmblaCarouselType | undefined;
  thumbsApi: EmblaCarouselType | undefined;
  selectedIndex: number;
  thumbnails: ThumbnailMeta[];
  setThumbnails: React.Dispatch<React.SetStateAction<ThumbnailMeta[]>>;
  onThumbClick: (index: number) => void;
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
}

const CarouselContext = createContext<CarouselContextValue | null>(null);

export function useThumbnailCarousel() {
  const ctx = useContext(CarouselContext);
  if (!ctx) {
    throw new Error("Carousel subcomponents must be used within <Carousel />.");
  }
  return ctx;
}

export interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: EmblaOptionsType;
  activeIndex?: number;
  onIndexChange?: (index: number) => void;
}

export function Carousel({
  options,
  activeIndex,
  onIndexChange,
  className,
  children,
  ...props
}: CarouselProps) {
  const [selectedIndex, setSelectedIndex] = useState(activeIndex ?? 0);
  const [thumbnails, setThumbnails] = useState<ThumbnailMeta[]>([]);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const [mainRef, mainApi] = useEmblaCarousel(options);
  const [thumbsRef, thumbsApi] = useEmblaCarousel({
    containScroll: "keepSnaps",
    dragFree: true,
  });

  const syncState = useCallback(
    (api: EmblaCarouselType) => {
      const idx = api.selectedScrollSnap();
      setSelectedIndex(idx);
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
      thumbsApi?.scrollTo(idx);
      onIndexChange?.(idx);
    },
    [onIndexChange, thumbsApi]
  );

  useEffect(() => {
    if (!mainApi) return;
    const raf = requestAnimationFrame(() => syncState(mainApi));
    mainApi.on("select", syncState);
    mainApi.on("reInit", syncState);
    return () => {
      cancelAnimationFrame(raf);
      mainApi.off("select", syncState);
      mainApi.off("reInit", syncState);
    };
  }, [mainApi, syncState]);

  useEffect(() => {
    if (
      typeof activeIndex === "number" &&
      mainApi &&
      activeIndex !== mainApi.selectedScrollSnap()
    ) {
      mainApi.scrollTo(activeIndex);
    }
  }, [activeIndex, mainApi]);

  const onThumbClick = useCallback(
    (index: number) => {
      if (!mainApi) return;
      mainApi.scrollTo(index);
    },
    [mainApi]
  );

  const scrollPrev = useCallback(() => {
    mainApi?.scrollPrev();
  }, [mainApi]);

  const scrollNext = useCallback(() => {
    mainApi?.scrollNext();
  }, [mainApi]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollNext();
      }
    },
    [scrollPrev, scrollNext]
  );

  const value = useMemo(
    () => ({
      mainRef,
      thumbsRef,
      mainApi,
      thumbsApi,
      selectedIndex,
      thumbnails,
      setThumbnails,
      onThumbClick,
      scrollPrev,
      scrollNext,
      canScrollPrev,
      canScrollNext,
    }),
    [
      mainRef,
      thumbsRef,
      mainApi,
      thumbsApi,
      selectedIndex,
      thumbnails,
      onThumbClick,
      scrollPrev,
      scrollNext,
      canScrollPrev,
      canScrollNext,
    ]
  );

  return (
    <CarouselContext.Provider value={value}>
      <div
        role="region"
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className={cn(
          "relative rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]/50",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

export interface SliderProps extends React.HTMLAttributes<HTMLDivElement> {
  thumbnailSrc?: string;
  thumbnailAlt?: string;
  thumbnailLabel?: string;
  thumbnailSublabel?: string;
}

export function Slider({ className, children, ...props }: SliderProps) {
  const divProps = Object.fromEntries(
    Object.entries(props).filter(
      ([key]) =>
        key !== "thumbnailSrc" &&
        key !== "thumbnailAlt" &&
        key !== "thumbnailLabel" &&
        key !== "thumbnailSublabel"
    )
  ) as React.HTMLAttributes<HTMLDivElement>;

  return (
    <div
      role="group"
      aria-roledescription="slide"
      className={cn("min-w-0 shrink-0 grow-0 basis-full", className)}
      {...divProps}
    >
      {children}
    </div>
  );
}

export function SliderContainer({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { mainRef, setThumbnails } = useThumbnailCarousel();

  const extractedThumbs = useMemo<ThumbnailMeta[]>(() => {
    const items: ThumbnailMeta[] = [];
    React.Children.forEach(children, (child) => {
      if (
        React.isValidElement<SliderProps>(child) &&
        (child.props?.thumbnailSrc || child.props?.thumbnailLabel)
      ) {
        items.push({
          src: child.props.thumbnailSrc,
          alt: child.props.thumbnailAlt,
          label: child.props.thumbnailLabel,
          sublabel: child.props.thumbnailSublabel,
        });
      }
    });
    return items;
  }, [children]);

  useEffect(() => {
    setThumbnails((prev) => {
      if (
        prev.length === extractedThumbs.length &&
        prev.every(
          (p, i) =>
            p.src === extractedThumbs[i]?.src &&
            p.label === extractedThumbs[i]?.label &&
            p.sublabel === extractedThumbs[i]?.sublabel
        )
      ) {
        return prev;
      }
      return extractedThumbs;
    });
  }, [extractedThumbs, setThumbnails]);

  return (
    <div ref={mainRef} className="overflow-hidden rounded-2xl">
      <div className={cn("flex", className)} {...props}>
        {children}
      </div>
    </div>
  );
}

export function SliderControls({ className }: { className?: string }) {
  const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } =
    useThumbnailCarousel();

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <button
        type="button"
        onClick={scrollPrev}
        disabled={!canScrollPrev}
        aria-label="Previous report preview"
        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur transition hover:border-[#FF5812] hover:bg-[#FF5812] disabled:cursor-not-allowed disabled:opacity-35"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={scrollNext}
        disabled={!canScrollNext}
        aria-label="Next report preview"
        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur transition hover:border-[#FF5812] hover:bg-[#FF5812] disabled:cursor-not-allowed disabled:opacity-35"
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

export interface ThumbsSliderProps extends React.HTMLAttributes<HTMLDivElement> {
  thumbsClassName?: string;
}

export function ThumbsSlider({
  className,
  thumbsClassName,
  ...props
}: ThumbsSliderProps) {
  const { thumbsRef, thumbnails, selectedIndex, onThumbClick } =
    useThumbnailCarousel();

  if (thumbnails.length === 0) return null;

  return (
    <div ref={thumbsRef} className={cn("mt-3.5 overflow-hidden", className)} {...props}>
      <div className="flex gap-2">
        {thumbnails.map((thumb, index) => {
          const isActive = index === selectedIndex;

          if (!thumb.src) {
            return (
              <button
                key={`${thumb.label ?? "tab"}-${index}`}
                type="button"
                onClick={() => onThumbClick(index)}
                aria-label={thumb.label ? `Preview ${thumb.label}` : `Preview page ${index + 1}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "group relative flex shrink-0 flex-col justify-between rounded-xl border px-3 py-2.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]",
                  isActive
                    ? "border-[#FF5812] bg-[#140d0a] text-white shadow-[0_8px_20px_-6px_rgba(255,88,18,0.4)]"
                    : "border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-[#FF5812]/40 hover:bg-white",
                  thumbsClassName ?? "basis-[36%] sm:basis-[22%] md:basis-[16%]"
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[10px] font-bold uppercase tracking-wider",
                    isActive ? "text-[#FF8A3D]" : "text-neutral-400"
                  )}
                >
                  {thumb.sublabel ?? `Page 0${index + 1}`}
                </span>
                <span className="mt-1 truncate text-xs font-bold tracking-tight">
                  {thumb.label ?? `Slide ${index + 1}`}
                </span>
                <span
                  className={cn(
                    "mt-2 h-0.5 w-full rounded-full transition-colors",
                    isActive ? "bg-[#FF5812]" : "bg-neutral-200 group-hover:bg-[#FF5812]/40"
                  )}
                />
              </button>
            );
          }

          return (
            <button
              key={`${thumb.src}-${index}`}
              type="button"
              onClick={() => onThumbClick(index)}
              aria-label={thumb.label ? `Preview ${thumb.label}` : `Preview slide ${index + 1}`}
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "group relative shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]",
                isActive
                  ? "border-[#FF5812] opacity-100 shadow-[0_6px_18px_-4px_rgba(255,88,18,0.4)]"
                  : "border-transparent opacity-60 hover:border-neutral-300 hover:opacity-95",
                thumbsClassName ?? "h-20 basis-[22%] sm:basis-[16%]"
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={thumb.src}
                alt={thumb.alt || thumb.label || `Slide ${index + 1}`}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                className={cn(
                  "pointer-events-none absolute inset-0 transition-colors",
                  isActive ? "bg-[#FF5812]/10" : "bg-black/25"
                )}
              />
              {thumb.label && (
                <span className="pointer-events-none absolute inset-x-1.5 bottom-1.5 truncate rounded bg-black/75 px-1.5 py-0.5 text-left font-mono text-[10px] font-semibold text-white backdrop-blur-sm">
                  {thumb.label}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
