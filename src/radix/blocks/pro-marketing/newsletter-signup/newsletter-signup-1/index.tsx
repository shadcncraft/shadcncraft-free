import { Button } from "@/radix/ui/button";
import { Input } from "@/radix/ui/input";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type NewsletterSignup1Values = { email?: string };

export type NewsletterSignup1Props = {
  /** Section id for in-page links. */
  anchor?: string;
  heading?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  emailPlaceholder?: string;
  /** Accessible name for the email field. */
  emailLabel?: string;
  buttonLabel?: string;
  /** Accessible name for the button; defaults to the sample's own. */
  buttonAriaLabel?: string;
  /** Small print under the form; "" hides it. */
  privacyNote?: string;
  /** Controlled field values; omit to leave the field uncontrolled. */
  values?: NewsletterSignup1Values;
  onValuesChange?: (values: NewsletterSignup1Values) => void;
  /** When set, the form submits in place with the email. */
  onSubmit?: (values: NewsletterSignup1Values) => void;
  submitDisabled?: boolean;
  /** Shown under the form after a submit, for example a confirmation. */
  statusMessage?: string;
};

export function NewsletterSignup1({
  anchor,
  heading = "Stay Ahead with Acme AI",
  description = "Get insights, product updates, and productivity tips straight to your inbox.",
  imageSrc = "https://assets.shadcncraft.com/registry/pro-marketing/newsletter-signup/1.webp",
  imageAlt = "Newsletter Signup 1",
  emailPlaceholder = "email@example.com",
  emailLabel,
  buttonLabel = "Subscribe",
  buttonAriaLabel = "Subscribe to newsletter",
  privacyNote = "We respect your privacy.",
  values,
  onValuesChange,
  onSubmit,
  submitDisabled,
  statusMessage,
}: NewsletterSignup1Props = {}) {
  const wired = Boolean(onSubmit || values);
  return (
    <section id={anchor} className="py-(--sc-space-6) lg:py-(--sc-space-20)">
      <div className="mx-auto grid max-w-7xl items-center gap-(--sc-space-16) px-(--sc-space-5) md:grid-cols-2 lg:gap-(--sc-space-9) lg:px-(--sc-space-8)">
        {/* Section Heading and Newsletter Form */}
        <div className="flex max-w-xl flex-col gap-(--sc-space-4)">
          {/* Section Heading */}
          <SectionHeading>
            <SectionHeadingTitle>{heading}</SectionHeadingTitle>
            {description && <SectionHeadingBody>{description}</SectionHeadingBody>}
          </SectionHeading>

          {/* Newsletter Form */}
          <div className="flex w-full flex-col gap-(--sc-space-2) sm:max-w-md">
            <form
              className="flex flex-col gap-(--sc-space-2) sm:flex-row"
              onSubmit={
                onSubmit &&
                ((event) => {
                  event.preventDefault();
                  const field = event.currentTarget.elements.namedItem("email");
                  onSubmit(
                    values ?? {
                      email: field instanceof HTMLInputElement ? field.value : "",
                    }
                  );
                })
              }
            >
              <Input
                placeholder={emailPlaceholder}
                className="w-full flex-1"
                {...(wired && {
                  name: "email",
                  type: "email",
                  required: true,
                  "aria-label": emailLabel ?? emailPlaceholder,
                })}
                {...(values && {
                  value: values.email ?? "",
                  onChange: (event: React.ChangeEvent<HTMLInputElement>) =>
                    onValuesChange?.({ ...values, email: event.target.value }),
                })}
              />
              <Button
                type="submit"
                className="w-full sm:w-fit"
                aria-label={buttonAriaLabel}
                disabled={submitDisabled}
              >
                <IconPlaceholder
                  lucide="Mail"
                  tabler="IconMail"
                  hugeicons="Mail01Icon"
                  phosphor="EnvelopeIcon"
                  remixicon="RiMailLine"
                />{" "}
                {buttonLabel}
              </Button>
            </form>

            {/* Privacy Policy */}
            {privacyNote && (
              <span className="cn-sc-text-xs text-muted-foreground" role="note">
                {privacyNote}
              </span>
            )}

            {statusMessage && (
              <p
                role="status"
                className="cn-sc-text-sm text-pretty text-muted-foreground"
              >
                {statusMessage}
              </p>
            )}
          </div>
        </div>

        {/* Newsletter Image */}
        <div className="relative isolate h-120">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="z-1 size-full overflow-visible object-contain"
          />

          {/* Background Blob */}
          <img
            src="https://assets.shadcncraft.com/registry/pro-marketing/newsletter-signup/1-blob.svg"
            alt="Blob"
            className="pointer-events-none absolute inset-0 z-[-1] m-auto size-[95%] object-contain object-center"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
