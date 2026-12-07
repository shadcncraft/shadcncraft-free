"use client";

import { cn } from "@/radix/lib/utils";

export type SocialProof2Logo = {
  /** Company name shown beside the mark; "" hides it. */
  label?: string;
  /** Logo image; the built-in placeholder mark shows when omitted. */
  imageSrc?: string;
  /** Logo image for dark mode. */
  imageDarkSrc?: string;
  alt?: string;
  svg?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

export type SocialProof2Props = {
  /** Section id for in-page links. */
  anchor?: string;
  logos?: SocialProof2Logo[];
  /** Line beside or under the logos; "" hides it. */
  caption?: string;
};

export function SocialProof2({
  anchor,
  logos = DEFAULT_LOGOS,
  caption = "Trusted by leading companies",
}: SocialProof2Props) {
  return (
    <section id={anchor} className="py-(--sc-space-6) lg:py-(--sc-space-20)">
      <div className="mx-auto flex max-w-7xl flex-col gap-(--sc-space-5) px-(--sc-space-5) lg:gap-(--sc-space-9) lg:px-(--sc-space-8)">
        {/* Social Proof Logos */}
        <div className="marquee-container min-h-10">
          <div className="marquee-content">
            {/* Three identical groups - animation translates by exactly one group width */}
            {[0, 1, 2].map((groupIndex) => (
              <div
                key={groupIndex}
                className="marquee-group"
                aria-hidden={groupIndex > 0 ? true : undefined}
              >
                {logos.map((logo, index) => (
                  <div
                    key={index}
                    className="flex shrink-0 items-center gap-(--sc-space-2)"
                  >
                    {logo.imageSrc ? (
                      <>
                        <img
                          src={logo.imageSrc}
                          alt={logo.alt ?? ""}
                          className={cn(
                            "aspect-square size-7.5 object-contain lg:size-10",
                            logo.imageDarkSrc && "dark:hidden"
                          )}
                        />
                        {logo.imageDarkSrc && (
                          <img
                            src={logo.imageDarkSrc}
                            alt={logo.alt ?? ""}
                            className="hidden aspect-square size-7.5 object-contain lg:size-10 dark:block"
                          />
                        )}
                      </>
                    ) : (
                      logo.svg && (
                        <logo.svg className="aspect-square size-7.5 text-muted-foreground lg:size-10" />
                      )
                    )}
                    {logo.label && (
                      <span className="cn-sc-text-lg font-medium tracking-tight text-muted-foreground lg:cn-sc-text-xl">
                        {logo.label}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Social Proof Text */}
        {caption && (
          <p className="text-center cn-sc-text-sm text-muted-foreground">{caption}</p>
        )}
      </div>

      <style>{`
        @keyframes marquee-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(calc(-33.333% - var(--gap) / 3));
          }
        }

        .marquee-container {
          --gap: 40px;
          display: flex;
          overflow: hidden;
          mask-image: linear-gradient(
            to right,
            transparent,
            black 10%,
            black 90%,
            transparent
          );
          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            black 10%,
            black 90%,
            transparent
          );
        }

        .marquee-content {
          display: flex;
          gap: var(--gap);
          animation: marquee-scroll 25s linear infinite;
          will-change: transform;
        }

        .marquee-content:hover {
          animation-play-state: paused;
        }

        .marquee-group {
          display: flex;
          flex-shrink: 0;
          gap: var(--gap);
        }
      `}</style>
    </section>
  );
}

const DEFAULT_LOGOS: SocialProof2Logo[] = [
  {
    label: "Logoipsum",
    svg: ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="40"
        height="40"
        fill="none"
        viewBox="0 0 40 40"
        className={cn("text-[#1447e6]", className)}
        {...props}
      >
        <path
          fill="currentColor"
          d="M25.093 1.054 21.16 0l-3.315 12.37-2.992-11.168-3.933 1.054 3.233 12.066L6.1 6.269l-2.88 2.88 8.834 8.832-11-2.947L0 18.967l12.019 3.22a8.144 8.144 0 1 1 15.869-.011l10.922 2.926 1.054-3.933-12.066-3.233 11-2.947-1.054-3.934-12.066 3.234 8.053-8.053-2.88-2.88-8.71 8.711z"
        />
        <path
          fill="currentColor"
          d="M27.877 22.221a8.1 8.1 0 0 1-2.026 3.733l7.913 7.913 2.88-2.88zm-2.106 3.816a8.14 8.14 0 0 1-3.639 2.151l2.88 10.746 3.933-1.054zm-3.786 2.19a8.2 8.2 0 0 1-2.033.256 8.2 8.2 0 0 1-2.172-.293l-2.882 10.756L18.83 40zm-4.345-.077a8.14 8.14 0 0 1-3.574-2.183L6.133 33.9l2.88 2.879zM14 25.897a8.1 8.1 0 0 1-1.976-3.686L1.066 25.147 2.12 29.08z"
        />
      </svg>
    ),
  },
  {
    label: "Logoipsum",
    svg: ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="40"
        height="40"
        fill="none"
        viewBox="0 0 40 40"
        className={cn("text-[#e7000b]", className)}
        {...props}
      >
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M20 40c11.046 0 20-8.954 20-20S31.046 0 20 0 0 8.954 0 20s8.954 20 20 20m6.24-30.683c.303-1.079-.744-1.717-1.7-1.036L11.193 17.79c-1.037.738-.874 2.21.245 2.21h3.515v-.027h6.85l-5.582 1.97-2.46 8.74c-.304 1.079.743 1.717 1.699 1.036l13.347-9.509c1.037-.738.874-2.21-.245-2.21h-5.33z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    label: "Logoipsum",
    svg: ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="40"
        height="40"
        fill="none"
        viewBox="0 0 40 40"
        className={cn("text-[#193cb8]", className)}
        {...props}
      >
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M8.553 3.598c-1.43 1-2.725 2.183-3.848 3.514 4.59-.426 10.42.27 17.19 3.655 7.228 3.614 13.049 3.736 17.1 2.955a20 20 0 0 0-1.379-3.2c-4.637.49-10.582-.158-17.51-3.622-4.4-2.2-8.278-3.106-11.553-3.302m26.354 3.069A19.95 19.95 0 0 0 20 0c-1.74 0-3.427.222-5.036.64 2.179.594 4.494 1.464 6.93 2.682 5.073 2.537 9.452 3.353 13.013 3.345m4.954 10.961c-4.894.966-11.652.768-19.755-3.284-7.576-3.787-13.606-3.74-17.672-2.836q-.315.07-.615.147a20 20 0 0 0-1.262 3.64q.488-.132 1.01-.247C6.5 13.95 13.47 13.998 21.893 18.21 29.47 22 35.5 21.951 39.566 21.048q.21-.046.412-.096a20.3 20.3 0 0 0-.117-3.324m-.536 7.544c-4.847.848-11.408.522-19.22-3.383C12.53 18 6.5 18.049 2.435 18.952a20 20 0 0 0-2.431.703L0 20c0 11.046 8.954 20 20 20 9.257 0 17.045-6.29 19.325-14.828"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    label: "Logoipsum",
    svg: ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="41"
        height="41"
        fill="none"
        viewBox="0 0 41 41"
        className={cn("text-[#e7000b]", className)}
        {...props}
      >
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M20.391 0c11.262 0 20.392 9.13 20.392 20.391 0 11.262-9.13 20.392-20.392 20.392S0 31.653 0 20.39 9.13 0 20.391 0M40 20.391C40 9.561 31.22.783 20.391.783q-1.31.001-2.577.167a19 19 0 0 1 1.654-.072c10.348 0 18.737 8.39 18.737 18.738s-8.389 18.737-18.737 18.737C9.67 38.353 1.63 30.833.8 21.252 1.251 31.682 9.85 40 20.391 40 31.221 40 40 31.22 40 20.391m-2.578-.775c0-9.916-8.038-17.955-17.954-17.955q-1.208 0-2.375.156.717-.06 1.451-.061c9.435 0 17.083 7.648 17.083 17.083S27.98 35.922 18.544 35.922c-8.92 0-16.244-6.838-17.015-15.558.392 9.569 8.273 17.206 17.939 17.206 9.916 0 17.954-8.038 17.954-17.954M18.544 2.539c9.003 0 16.3 7.297 16.3 16.3s-7.297 16.3-16.3 16.3c-8.793 0-15.96-6.964-16.288-15.677.707 7.865 7.316 14.028 15.365 14.028 8.52 0 15.427-6.907 15.427-15.427S26.141 2.635 17.621 2.635q-.66 0-1.309.055 1.096-.15 2.232-.151m13.722 15.524c0-8.088-6.557-14.645-14.645-14.645q-1.026.001-2.014.137.54-.042 1.09-.042c7.606 0 13.773 6.166 13.773 13.773S24.303 31.06 16.696 31.06c-7.16 0-13.043-5.462-13.71-12.447.289 7.834 6.73 14.096 14.635 14.096 8.088 0 14.645-6.557 14.645-14.645M16.696 4.296c7.175 0 12.99 5.816 12.99 12.99s-5.815 12.99-12.99 12.99c-7.033 0-12.76-5.588-12.984-12.567.603 6.13 5.772 10.92 12.06 10.92 6.694 0 12.12-5.426 12.12-12.12S22.466 4.391 15.772 4.391q-.459 0-.912.033.9-.127 1.836-.128M27.11 16.51c0-6.261-5.075-11.337-11.336-11.337q-.858 0-1.682.124.375-.027.758-.027c5.78 0 10.464 4.685 10.464 10.464S20.628 26.197 14.85 26.197c-5.415 0-9.87-4.113-10.409-9.386.16 6.122 5.173 11.035 11.333 11.035 6.26 0 11.336-5.076 11.336-11.336M14.85 6.052c5.347 0 9.681 4.334 9.681 9.68 0 5.348-4.334 9.682-9.68 9.682-5.28 0-9.571-4.225-9.68-9.478a8.81 8.81 0 0 0 17.565-.98 8.81 8.81 0 0 0-9.363-8.792 10 10 0 0 1 1.477-.112m7.104 8.904a8.027 8.027 0 0 0-9.334-7.92q.19-.011.382-.011A7.155 7.155 0 1 1 5.9 15.061a8.027 8.027 0 0 0 16.053-.104M13 7.809a6.373 6.373 0 1 1-6.372 6.347 5.501 5.501 0 1 0 5.244-6.248q.55-.099 1.128-.1m3.794 5.596a4.717 4.717 0 1 0-9.434 0 4.717 4.717 0 0 0 9.434 0"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    label: "Logoipsum",
    svg: ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="40"
        height="40"
        fill="none"
        viewBox="0 0 40 40"
        className={cn("text-[#297eff]", className)}
        {...props}
      >
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M20 40c11.046 0 20-8.954 20-20S31.046 0 20 0 0 8.954 0 20s8.954 20 20 20m3.087-24.547a4.366 4.366 0 1 0-6.174 0L20 18.54zm1.46 7.634a4.366 4.366 0 1 0 0-6.174L21.462 20zm-1.46 7.634a4.366 4.366 0 0 0 0-6.174L20 21.462l-3.087 3.087a4.366 4.366 0 0 0 6.174 6.173M9.279 23.087a4.366 4.366 0 0 1 6.174-6.174L18.54 20l-3.087 3.087a4.366 4.366 0 0 1-6.174 0"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
];
