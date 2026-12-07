"use client";

import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/radix/ui/button";
import { Input } from "@/radix/ui/input";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";
import { Spinner } from "@/radix/ui/spinner";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type CTA4Props = {
  heading?: string;
  description?: string;
  /** Accessible name for the email field. */
  emailLabel?: string;
  emailPlaceholder?: string;
  /** Initial value of the email field. */
  defaultEmail?: string;
  primaryLabel?: string;
  /**
   * Called with the address when the form is submitted. Return a promise to
   * show a busy button; reject to keep the form in place with `errorMessage`
   * under the field, so the visitor can submit the same address again.
   */
  onPrimaryAction?: (email: string) => void | Promise<void>;
  primaryDisabled?: boolean;
  /** Shown under the field when the browser rejects the address. */
  validationMessage?: string;
  /** Shown under the field when the action rejects, until the next edit or submit. */
  errorMessage?: string;
  /** Short assurances shown under the form. */
  assurances?: string[];
  /** Heading of the confirmation that replaces the form. */
  successHeading?: string;
};

export function CTA4({
  heading = "Start your free trial today",
  description = "Enter your work email and we'll set up a workspace for your team.",
  emailLabel = "Work email",
  emailPlaceholder = "name@company.com",
  defaultEmail,
  primaryLabel = "Start free trial",
  onPrimaryAction,
  primaryDisabled,
  validationMessage = "Enter an email address like name@company.com.",
  errorMessage = "Something went wrong. Please try again.",
  assurances = ["14 days free", "No card required", "Cancel anytime"],
  successHeading = "Check your inbox",
}: CTA4Props = {}) {
  const emailId = useId();
  const errorId = useId();
  const field = useRef<HTMLInputElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  // An action failure is the form's problem, not the address's, so it is shown
  // without marking the field invalid.
  const [error, setError] = useState<{
    message: string;
    invalid?: boolean;
  } | null>(null);
  const [pending, setPending] = useState(false);

  // The form gives way to the confirmation, so focus moves there to announce it.
  useEffect(() => {
    if (sentTo) confirmation.current?.focus();
  }, [sentTo]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const node = field.current;
    if (!node) return;
    // Browsers already trim an email field; trim again for the address we hand on.
    const value = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    if (!node.checkValidity()) {
      setError({ message: validationMessage, invalid: true });
      node.focus();
      return;
    }
    setError(null);
    setPending(true);
    try {
      await onPrimaryAction?.(value);
      setSentTo(value);
    } catch {
      // A rejected action is the host's failure to report: the form stays put
      // with a visible line, ready for the same address to be submitted again.
      setError({ message: errorMessage });
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="py-(--sc-space-6) lg:py-(--sc-space-20)">
      <div className="mx-auto max-w-7xl px-(--sc-space-5) lg:px-(--sc-space-8)">
        <div className="grid items-center gap-(--sc-space-8) rounded-(--sc-radius-card) border bg-muted/50 p-(--sc-space-6) lg:grid-cols-2 lg:gap-(--sc-space-16) lg:p-(--sc-space-16)">
          <SectionHeading size="sm">
            <SectionHeadingTitle className="font-medium">{heading}</SectionHeadingTitle>
            {description && <SectionHeadingBody>{description}</SectionHeadingBody>}
          </SectionHeading>

          <div className="flex flex-col gap-(--sc-space-4)">
            {sentTo ? (
              <div
                ref={confirmation}
                role="status"
                tabIndex={-1}
                className="flex min-h-10 items-center gap-(--sc-space-3) rounded-(--sc-radius) border bg-background px-(--sc-space-4) py-(--sc-space-2)"
              >
                <IconPlaceholder
                  lucide="CircleCheck"
                  tabler="IconCircleCheck"
                  hugeicons="CheckmarkCircle02Icon"
                  phosphor="CheckCircleIcon"
                  remixicon="RiCheckboxCircleLine"
                  className="size-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <p className="min-w-0 cn-sc-text-sm text-pretty">
                  <span className="font-medium">{successHeading}</span>{" "}
                  <span className="break-words text-muted-foreground">
                    We sent a sign-in link to <bdi>{sentTo}</bdi>
                  </span>
                </p>
              </div>
            ) : (
              <form
                noValidate
                className="flex flex-col gap-(--sc-space-2)"
                onSubmit={submit}
              >
                <div className="flex flex-col gap-(--sc-space-2) sm:flex-row">
                  <label htmlFor={emailId} className="sr-only">
                    {emailLabel}
                  </label>
                  <Input
                    ref={field}
                    id={emailId}
                    name="email"
                    type="email"
                    dir="ltr"
                    autoComplete="email"
                    inputMode="email"
                    enterKeyHint="go"
                    spellCheck={false}
                    autoCapitalize="none"
                    required
                    defaultValue={defaultEmail}
                    aria-invalid={error?.invalid ? true : undefined}
                    aria-describedby={error ? errorId : undefined}
                    placeholder={emailPlaceholder}
                    className="h-10 flex-1 bg-background"
                    onChange={() => {
                      if (error) setError(null);
                    }}
                  />
                  <Button
                    type="submit"
                    size="lg"
                    className="h-10 shrink-0"
                    disabled={primaryDisabled || pending}
                    aria-busy={pending || undefined}
                  >
                    {pending && (
                      <Spinner
                        aria-hidden="true"
                        className="motion-reduce:animate-none"
                      />
                    )}
                    {primaryLabel}
                  </Button>
                </div>
                {error && (
                  <p id={errorId} role="alert" className="cn-sc-text-sm text-destructive">
                    {error.message}
                  </p>
                )}
              </form>
            )}

            {assurances.length > 0 && (
              <ul className="flex flex-wrap gap-x-(--sc-space-5) gap-y-(--sc-space-2)">
                {assurances.map((assurance) => (
                  <li
                    key={assurance}
                    className="flex items-center gap-(--sc-space-1_5) cn-sc-text-sm text-muted-foreground"
                  >
                    <IconPlaceholder
                      lucide="Check"
                      tabler="IconCheck"
                      hugeicons="Tick02Icon"
                      phosphor="CheckIcon"
                      remixicon="RiCheckLine"
                      className="size-4 shrink-0 text-foreground"
                      aria-hidden="true"
                    />
                    {assurance}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
