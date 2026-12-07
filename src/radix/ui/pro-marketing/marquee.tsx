"use client";

import { cn } from "@/radix/lib/utils";

interface MarqueeProps extends React.ComponentProps<"div"> {
  /**
   * Direction of the animation
   * @default "horizontal"
   */
  direction?: "horizontal" | "vertical";
  /**
   * Whether to reverse the animation direction
   * @default false
   */
  reverse?: boolean;
  /**
   * Whether to pause the animation on hover
   * @default false
   */
  pauseOnHover?: boolean;
  /**
   * Number of times to repeat the content
   * @default 4
   */
  repeat?: number;
}

function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  direction = "horizontal",
  repeat = 4,
  ...props
}: MarqueeProps) {
  return (
    <div
      role="marquee"
      data-slot="marquee"
      data-direction={direction}
      data-reverse={reverse}
      data-pause-on-hover={pauseOnHover}
      data-repeat={repeat}
      className={cn(
        "group/marquee flex w-full min-w-0 gap-(--gap) overflow-hidden [--duration:20s] [--gap:1.25rem]",
        direction === "horizontal" ? "flex-row" : "flex-col",
        "has-data-[fade='left']:mask-l-from-80%",
        "has-data-[fade='right']:mask-r-from-80%",
        "has-data-[fade='top']:mask-t-from-80%",
        "has-data-[fade='bottom']:mask-b-from-80%",
        "has-data-[fade='vertical']:mask-y-from-80%",
        "has-data-[fade='horizontal']:mask-x-from-80%",
        className
      )}
      {...props}
    >
      {Array(repeat)
        .fill(0)
        .map((_, i) => (
          <div
            key={i}
            aria-hidden={i > 0 || undefined}
            data-slot={`marquee-repeat-${i + 1}`}
            className={cn("flex min-w-0 shrink-0 justify-around gap-(--gap)", {
              "animate-marquee flex-row": direction === "horizontal",
              "animate-marquee-vertical flex-col": direction === "vertical",
              "group-hover/marquee:paused group-has-focus-visible/marquee:paused":
                pauseOnHover,
              // Reverse runs the other way; in right-to-left layouts the
              // default direction flips so the content still enters from
              // the side the reader starts on.
              "[animation-direction:reverse] rtl:[animation-direction:normal]":
                reverse && direction === "horizontal",
              "rtl:[animation-direction:reverse]": !reverse && direction === "horizontal",
              // With reduced motion the row holds still. A horizontal row also
              // hides its copies; the content decides whether it wraps.
              "motion-reduce:animate-none": true,
              "motion-reduce:hidden": i > 0 && direction === "horizontal",
              "motion-reduce:w-full motion-reduce:shrink":
                i === 0 && direction === "horizontal",
            })}
          >
            {children}
          </div>
        ))}
    </div>
  );
}

function MarqueeFade({
  fade,
}: {
  fade: "left" | "right" | "top" | "bottom" | "horizontal" | "vertical";
}) {
  return (
    <div
      data-slot="marquee-fade"
      data-fade={fade}
      className="hidden"
      aria-hidden="true"
    />
  );
}

export { Marquee, MarqueeFade };
