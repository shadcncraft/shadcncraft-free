"use client";

import * as React from "react";

import {
  TopNavigation4,
  type TopNavigation4Props,
} from "@/radix/blocks/pro-marketing/top-navigation/top-navigation-4";
import { Button } from "@/radix/ui/button";
import {
  PageHeading,
  PageHeadingActions,
  PageHeadingBody,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/radix/ui/pro-marketing/page-heading";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type Hero1Props = {
  /** Section id for in-page links. */
  anchor?: string;
  /** Content for the embedded TopNavigation4; false hides it. */
  navigation?: TopNavigation4Props | false;
  tagline?: string;
  heading?: string;
  description?: string;
  primaryLabel?: string;
  onPrimaryAction?: () => void;
  primaryDisabled?: boolean;
  imageSrc?: string;
  imageAlt?: string;
  /** Play button over the image; null hides it. */
  onPlay?: (() => void) | null;
  playDisabled?: boolean;
  /** Accessible name of the play button when onPlay is set. */
  playLabel?: string;
  /** Video that plays in place of the image when onPlay isn't set; null turns inline playback off. */
  videoSrc?: string | null;
};

export function Hero1({
  anchor,
  navigation,
  tagline = "New features released",
  heading = "Make Better Decisions, With Ease",
  description = "Acme Inc's personal AI helps you cut through the noise, speed up delivery, and stay focused without switching contexts.",
  primaryLabel = "Get Started",
  onPrimaryAction,
  primaryDisabled,
  imageSrc = "https://assets.shadcncraft.com/registry/pro-marketing/heroes/1.webp",
  imageAlt = "Hero 1",
  onPlay,
  playDisabled,
  playLabel = "Play video",
  videoSrc,
}: Hero1Props) {
  const [playing, setPlaying] = React.useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  // Pass your own product video; without one, or with `onPlay`, the poster just sits there.
  const inline = !onPlay && !!videoSrc;
  const canPlay = onPlay != null || inline;

  function play() {
    if (onPlay) return onPlay();
    if (!inline) return;
    setPlaying(true);
    void videoRef.current?.play().catch(() => setPlaying(false));
  }

  // Scrubbing pauses the video for a moment; only a real pause returns to the poster.
  function handlePause() {
    if (!videoRef.current?.seeking) {
      setPlaying(false);
    }
  }

  return (
    <>
      {navigation !== false && (
        <div className="sticky top-0 z-50">
          <TopNavigation4 {...navigation} />
        </div>
      )}

      <section id={anchor} className="py-(--sc-space-6) lg:py-(--sc-space-20)">
        <div className="mx-auto flex max-w-7xl flex-col gap-(--sc-space-16) px-(--sc-space-5) lg:px-(--sc-space-8)">
          {/* Page Heading */}
          <PageHeading alignment="center" className="mx-auto w-full">
            {tagline && <PageHeadingTagline>{tagline}</PageHeadingTagline>}
            <PageHeadingTitle>{heading}</PageHeadingTitle>
            {description && <PageHeadingBody>{description}</PageHeadingBody>}
            <PageHeadingActions>
              <Button onClick={onPrimaryAction} disabled={primaryDisabled}>
                {primaryLabel}
              </Button>
            </PageHeadingActions>
          </PageHeading>

          {/* Media showcase: with no onPlay, the image swaps to the video in place, and back on pause or close. */}
          <div className="relative aspect-5/3 w-full overflow-clip rounded-(--sc-radius) bg-muted">
            {inline && (
              <video
                ref={videoRef}
                src={videoSrc ?? undefined}
                controls={playing}
                playsInline
                preload="none"
                tabIndex={playing ? 0 : -1}
                aria-hidden={!playing}
                aria-label={imageAlt}
                onPause={handlePause}
                onEnded={() => setPlaying(false)}
                className="size-full object-cover"
              />
            )}

            {playing ? (
              <Button
                variant="secondary"
                size="icon-sm"
                className="absolute end-(--sc-space-3) top-(--sc-space-3) z-10"
                aria-label="Close video"
                onClick={() => videoRef.current?.pause()}
              >
                <IconPlaceholder
                  lucide="XIcon"
                  tabler="IconX"
                  hugeicons="Cancel01Icon"
                  phosphor="XIcon"
                  remixicon="RiCloseLine"
                  aria-hidden
                />
              </Button>
            ) : (
              <>
                <img
                  src={imageSrc}
                  className="absolute inset-0 size-full object-cover"
                  alt={imageAlt}
                />
                {onPlay !== null && canPlay && (
                  <button
                    type="button"
                    aria-label={playLabel}
                    onClick={play}
                    disabled={playDisabled}
                    className="group absolute inset-0 z-10 m-auto flex size-16 items-center justify-center rounded-full bg-background p-(--sc-space-3) shadow-2xs outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <IconPlaceholder
                      lucide="Play"
                      tabler="IconPlayerPlay"
                      hugeicons="PlayIcon"
                      phosphor="PlayIcon"
                      remixicon="RiPlayLine"
                      className="size-6 transition-all duration-300 group-hover:scale-110"
                      aria-hidden
                    />
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
