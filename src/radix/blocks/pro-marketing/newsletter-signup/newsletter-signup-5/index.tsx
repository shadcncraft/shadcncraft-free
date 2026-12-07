"use client";

import { Button } from "@/radix/ui/button";
import { Input } from "@/radix/ui/input";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type NewsletterSignup5Values = { email?: string };

export type NewsletterSignup5Props = {
  /** Section id for in-page links. */
  anchor?: string;
  heading?: string;
  description?: string;
  emailPlaceholder?: string;
  /** Accessible name for the email field. */
  emailLabel?: string;
  buttonLabel?: string;
  /** Accessible name for the button; defaults to the sample's own. */
  buttonAriaLabel?: string;
  /** Small print under the form; "" hides it. */
  privacyNote?: string;
  /** Controlled field values; omit to leave the field uncontrolled. */
  values?: NewsletterSignup5Values;
  onValuesChange?: (values: NewsletterSignup5Values) => void;
  /** When set, the form submits in place with the email. */
  onSubmit?: (values: NewsletterSignup5Values) => void;
  submitDisabled?: boolean;
  /** Shown under the form after a submit, for example a confirmation. */
  statusMessage?: string;
};

export function NewsletterSignup5({
  anchor,
  heading = "Stay in the loop",
  description = "Get insights, product updates, and productivity tips straight to your inbox.",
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
}: NewsletterSignup5Props = {}) {
  const wired = Boolean(onSubmit || values);
  return (
    <section id={anchor} className="py-(--sc-space-6) lg:py-(--sc-space-20)">
      <div className="mx-auto max-w-7xl px-(--sc-space-5) lg:px-(--sc-space-8)">
        <div className="flex flex-col justify-between gap-(--sc-space-16) rounded-(--sc-radius) border bg-muted px-(--sc-space-5) py-(--sc-space-12) lg:flex-row lg:items-end lg:px-(--sc-space-16) lg:py-(--sc-space-20)">
          {/* Section Heading */}
          <div className="flex-1">
            <SectionHeading>
              <SectionHeadingTitle>{heading}</SectionHeadingTitle>
              {description && (
                <SectionHeadingBody className="text-balance">
                  {description}
                </SectionHeadingBody>
              )}
            </SectionHeading>
          </div>

          {/* Newsletter Form */}
          <div className="flex max-w-md flex-col gap-(--sc-space-2) lg:gap-(--sc-space-3)">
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
                className="w-full"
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
              <span
                className="text-center cn-sc-text-sm text-muted-foreground lg:text-end"
                role="note"
              >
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
      </div>
    </section>
  );
}
