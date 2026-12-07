"use client";

import {
  TopNavigation3,
  type TopNavigation3Props,
} from "@/radix/blocks/pro-marketing/top-navigation/top-navigation-3";
import { Avatar, AvatarImage } from "@/radix/ui/avatar";
import { Button } from "@/radix/ui/button";
import { AvatarStack } from "@/radix/ui/pro-marketing/avatar-stack";
import {
  PageHeading,
  PageHeadingActions,
  PageHeadingBody,
  PageHeadingTitle,
} from "@/radix/ui/pro-marketing/page-heading";

export type Hero3Props = {
  /** Section id for in-page links. */
  anchor?: string;
  /** Content for the embedded TopNavigation3; false hides it. */
  navigation?: TopNavigation3Props | false;
  heading?: string;
  description?: string;
  primaryLabel?: string;
  onPrimaryAction?: () => void;
  primaryDisabled?: boolean;
  /** Avatar photo URLs; [] hides the stack. */
  avatars?: string[];
  /** Line under the avatars; "" hides it. */
  socialProof?: string;
  /** Decorative full-bleed background (inverted in dark mode). */
  backgroundSrc?: string;
};

export function Hero3({
  anchor,
  navigation,
  heading = "Make Better Decisions, With Ease",
  description = "Acme Inc's personal AI helps you cut through the noise, speed up delivery, and stay focused without switching contexts.",
  primaryLabel = "Get Started",
  onPrimaryAction,
  primaryDisabled,
  avatars = DEFAULT_AVATARS,
  socialProof = "Loved by 4200+ professionals",
  backgroundSrc = "https://assets.shadcncraft.com/registry/pro-marketing/heroes/3.webp",
}: Hero3Props) {
  return (
    <>
      {navigation !== false && (
        <div className="sticky top-0 z-50">
          <TopNavigation3 {...navigation} />
        </div>
      )}

      <section id={anchor} className="py-(--sc-space-12) lg:py-(--sc-space-20)">
        {/* Background image */}
        <BackgroundImage src={backgroundSrc} />

        <div className="mx-auto max-w-7xl px-(--sc-space-5) lg:px-(--sc-space-8)">
          <PageHeading alignment="center" className="mx-auto w-full">
            <PageHeadingTitle>{heading}</PageHeadingTitle>
            {description && <PageHeadingBody>{description}</PageHeadingBody>}
            <PageHeadingActions>
              <Button onClick={onPrimaryAction} disabled={primaryDisabled}>
                {primaryLabel}
              </Button>
            </PageHeadingActions>

            {/* Avatar Stack */}
            {(avatars.length > 0 || socialProof) && (
              <div className="flex flex-col items-center gap-(--sc-space-2) pt-(--sc-space-5) lg:pt-(--sc-space-9)">
                {avatars.length > 0 && (
                  <AvatarStack>
                    {avatars.map((avatar, index) => (
                      <Avatar key={index}>
                        <AvatarImage src={avatar} />
                      </Avatar>
                    ))}
                  </AvatarStack>
                )}
                {socialProof && (
                  <span className="cn-sc-text-xs text-muted-foreground">
                    {socialProof}
                  </span>
                )}
              </div>
            )}
          </PageHeading>
        </div>
      </section>
    </>
  );
}

function BackgroundImage({ src }: { src: string }) {
  // Replace with your own background images
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[-1] overflow-clip"
      aria-hidden="true"
    >
      <img
        src={src}
        alt=""
        className="absolute inset-0 size-full object-cover dark:invert"
      />
    </div>
  );
}

const DEFAULT_AVATARS = [
  "https://assets.shadcncraft.com/images/registry/person-3.webp",
  "https://assets.shadcncraft.com/images/registry/person-1.webp",
  "https://assets.shadcncraft.com/images/registry/person-6.webp",
  "https://assets.shadcncraft.com/images/registry/person-5.webp",
  "https://assets.shadcncraft.com/images/registry/person-4.webp",
  "https://assets.shadcncraft.com/images/registry/person-2.webp",
];
