import * as React from "react";
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";

type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];
type CarouselPlugin = UseCarouselParameters[1];

interface UseCarouselProps {
  count: number;
  initialIndex?: number;
  orientation?: "horizontal" | "vertical";
  opts?: CarouselOptions;
  plugins?: CarouselPlugin;
  setApi?: (api: CarouselApi) => void;
}

// Name the public return types so declaration emit does not reference Embla's
// internal Options module through a package-manager-specific filesystem path.
interface UseCarouselResult {
  readonly carouselRef: UseEmblaCarouselType[0];
  readonly api: CarouselApi;
  readonly opts: CarouselOptions;
  readonly orientation: "horizontal" | "vertical";
  readonly activeIndex: number;
  readonly canScrollPrev: boolean;
  readonly canScrollNext: boolean;
  readonly scrollPrev: () => void;
  readonly scrollNext: () => void;
  readonly scrollTo: (index: number) => void;
  readonly handleKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => void;
}

export function useCarousel({
  count,
  initialIndex = 0,
  orientation = "horizontal",
  opts,
  plugins,
  setApi,
}: UseCarouselProps): UseCarouselResult {
  // Embla needs to be told the layout runs right to left; read it once mounted.
  const [direction, setDirection] = React.useState<"ltr" | "rtl">("ltr");
  const [carouselRef, api] = useEmblaCarousel(
    {
      inViewThreshold: 1,
      direction,
      ...opts,
      startIndex: initialIndex,
      axis: orientation === "horizontal" ? "x" : "y",
    },
    plugins
  );

  const [activeIndex, setActiveIndex] = React.useState(initialIndex);
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(count > 1);

  const onSelect = React.useCallback((emblaApi: CarouselApi) => {
    if (!emblaApi) return;
    setActiveIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, []);

  React.useEffect(() => {
    if (!api) return;
    onSelect(api);
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api, onSelect]);

  React.useEffect(() => {
    if (!api || !setApi) return;
    setApi(api);
  }, [api, setApi]);

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev();
  }, [api]);

  const scrollNext = React.useCallback(() => {
    api?.scrollNext();
  }, [api]);

  const scrollTo = React.useCallback(
    (index: number) => {
      if (!api) return;
      const clamped = Math.max(0, Math.min(index, count - 1));
      api.scrollTo(clamped);
    },
    [api, count]
  );

  React.useEffect(() => {
    if (!api) return;
    const next = getComputedStyle(api.rootNode()).direction === "rtl" ? "rtl" : "ltr";
    setDirection((current) => (current === next ? current : next));
  }, [api]);

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      // The arrows follow the screen, so previous is to the right in RTL.
      const [back, forward] =
        direction === "rtl" ? ["ArrowRight", "ArrowLeft"] : ["ArrowLeft", "ArrowRight"];
      if (event.key === back) {
        event.preventDefault();
        scrollPrev();
      } else if (event.key === forward) {
        event.preventDefault();
        scrollNext();
      }
    },
    [direction, scrollPrev, scrollNext]
  );

  return {
    carouselRef,
    api,
    opts,
    orientation: orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
    activeIndex,
    canScrollPrev,
    canScrollNext,
    scrollPrev,
    scrollNext,
    scrollTo,
    handleKeyDown,
  } as const;
}
