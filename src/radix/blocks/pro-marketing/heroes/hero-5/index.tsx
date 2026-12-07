import {
  TopNavigation2,
  type TopNavigation2Props,
} from "@/radix/blocks/pro-marketing/top-navigation/top-navigation-2";
import { Button } from "@/radix/ui/button";
import { Input } from "@/radix/ui/input";
import {
  PageHeading,
  PageHeadingBody,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/radix/ui/pro-marketing/page-heading";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type Hero5Props = {
  /** Section id for in-page links. */
  anchor?: string;
  /** Content for the embedded TopNavigation2; false hides it. */
  navigation?: TopNavigation2Props | false;
  tagline?: string;
  heading?: string;
  description?: string;
  emailPlaceholder?: string;
  /** Accessible name for the email field. */
  emailLabel?: string;
  buttonLabel?: string;
  /** Controlled email value; omit to leave the field uncontrolled. */
  email?: string;
  onEmailChange?: (email: string) => void;
  /** When set, the form submits in place instead of navigating. */
  onSubmit?: (email: string) => void;
  submitDisabled?: boolean;
  /** Shown under the form after a submit. */
  statusMessage?: string;
  imageSrc?: string;
  imageAlt?: string;
};

export function Hero5({
  anchor,
  navigation,
  tagline = "Early access waitlist",
  heading = "Make Better Decisions, With Ease",
  description = "Acme Inc's personal AI helps you cut through the noise, speed up delivery, and stay focused without switching contexts.",
  emailPlaceholder = "email@example.com",
  emailLabel,
  buttonLabel = "Join Waitlist",
  email,
  onEmailChange,
  onSubmit,
  submitDisabled,
  statusMessage,
  imageSrc = "https://assets.shadcncraft.com/registry/pro-marketing/heroes/5.webp",
  imageAlt = "Hero 5",
}: Hero5Props) {
  return (
    <>
      {navigation !== false && (
        <div className="sticky top-0 z-50 bg-background">
          <TopNavigation2 {...navigation} />
        </div>
      )}

      <section id={anchor} className="py-(--sc-space-6) lg:py-(--sc-space-20)">
        <div className="mx-auto grid max-w-7xl items-center gap-(--sc-space-16) px-(--sc-space-5) md:grid-cols-2 lg:px-(--sc-space-8)">
          {/* Left Column - Page Heading and CTA */}
          <div className="flex flex-col gap-(--sc-space-5) lg:gap-(--sc-space-16)">
            <PageHeading>
              {tagline && <PageHeadingTagline>{tagline}</PageHeadingTagline>}
              <PageHeadingTitle>{heading}</PageHeadingTitle>
              {description && <PageHeadingBody>{description}</PageHeadingBody>}
            </PageHeading>

            {/* Waitlist Form */}
            <form
              className="flex w-full flex-col gap-(--sc-space-2) sm:flex-row"
              onSubmit={
                onSubmit &&
                ((event) => {
                  event.preventDefault();
                  const field = event.currentTarget.elements.namedItem("email");
                  onSubmit(field instanceof HTMLInputElement ? field.value : "");
                })
              }
            >
              <Input
                dir="ltr"
                type="email"
                placeholder={emailPlaceholder}
                className="w-full sm:w-fit"
                aria-label={emailLabel}
                {...(onSubmit && { name: "email", required: true })}
                {...(email !== undefined && {
                  value: email,
                  onChange: (event: React.ChangeEvent<HTMLInputElement>) =>
                    onEmailChange?.(event.target.value),
                })}
              />
              <Button type="submit" disabled={submitDisabled}>
                {buttonLabel}{" "}
                <IconPlaceholder
                  lucide="Mail"
                  tabler="IconMail"
                  hugeicons="Mail01Icon"
                  phosphor="EnvelopeIcon"
                  remixicon="RiMailLine"
                />
              </Button>
            </form>
            {statusMessage && (
              <p role="status" className="cn-sc-text-sm text-muted-foreground">
                {statusMessage}
              </p>
            )}
          </div>

          {/* Right Column - Image */}
          <div className="relative aspect-5/4 size-full overflow-clip rounded-(--sc-radius) bg-muted">
            <img src={imageSrc} className="size-full object-cover" alt={imageAlt} />
          </div>
        </div>
      </section>
    </>
  );
}
