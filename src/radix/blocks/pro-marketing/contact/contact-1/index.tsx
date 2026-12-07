"use client";

import * as React from "react";

import { Button } from "@/radix/ui/button";
import { Checkbox } from "@/radix/ui/checkbox";
import { Input } from "@/radix/ui/input";
import { Label } from "@/radix/ui/label";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";
import { Textarea } from "@/radix/ui/textarea";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type Contact1Values = {
  /** The chosen topic card's value. */
  topic?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  message?: string;
  consent?: boolean;
};

export type Contact1Topic = {
  value: string;
  label: string;
  icon?: "sales" | "support" | "partners";
};

export type Contact1Props = {
  /** Section id for in-page links. */
  anchor?: string;
  tagline?: string;
  heading?: string;
  description?: string;
  /** Legend above the topic cards. */
  topicLabel?: string;
  /** One card per topic; an empty array removes the choice. */
  topics?: Contact1Topic[];
  /** Field labels. */
  firstNameLabel?: string;
  lastNameLabel?: string;
  emailLabel?: string;
  phoneLabel?: string;
  messageLabel?: string;
  /** Text before the privacy link; "" hides the consent row. */
  consentText?: string;
  privacyLabel?: string;
  privacyHref?: string;
  submitLabel?: string;
  /** Controlled field values; omit to leave the form uncontrolled. */
  values?: Contact1Values;
  onValuesChange?: (values: Contact1Values) => void;
  /** Called with the field values on submit. Without it the form confirms in place on its own. */
  onSubmit?: (values: Contact1Values) => void;
  submitDisabled?: boolean;
  /** Shows the confirmation in place of the form. Set it once your submit succeeds. */
  submitted?: boolean;
  /** Heading of the confirmation. */
  successHeading?: string;
  /** Line under it; "{email}" is replaced with the address that was sent. */
  successDescription?: string;
  /** Button that brings the form back; "" hides it. */
  resetLabel?: string;
  onReset?: () => void;
  /** Shown under the button after a submit, for example an error. */
  statusMessage?: string;
};

type TextField = Exclude<keyof Contact1Values, "consent" | "topic">;

const DEFAULT_TOPICS: Contact1Topic[] = [
  { value: "sales", label: "Sales", icon: "sales" },
  { value: "support", label: "Support", icon: "support" },
  { value: "partners", label: "Partnerships", icon: "partners" },
];

export function Contact1({
  anchor,
  tagline = "Contact us",
  heading = "Let’s talk",
  description = "Have questions about Acme AI? Our team is here to help you get the answers you need.",
  topicLabel = "Topic",
  topics = DEFAULT_TOPICS,
  firstNameLabel = "First name",
  lastNameLabel = "Last name",
  emailLabel = "Email",
  phoneLabel = "Phone",
  messageLabel = "Message",
  consentText = "You agree to our simple",
  privacyLabel = "Privacy policy",
  privacyHref = "#",
  submitLabel = "Send message",
  values,
  onValuesChange,
  onSubmit,
  submitDisabled,
  submitted,
  successHeading = "Message sent",
  successDescription = "We’ll reply to {email} within one business day.",
  resetLabel = "Send another message",
  onReset,
  statusMessage,
}: Contact1Props = {}) {
  const id = React.useId();
  const formRef = React.useRef<HTMLFormElement>(null);
  const [sent, setSent] = React.useState<Contact1Values | null>(null);
  const done = submitted ?? sent !== null;
  const sentEmail = values?.email || sent?.email;

  const field = (name: TextField) => ({
    id: `${id}-${name}`,
    name,
    ...(values && {
      value: values[name] ?? "",
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        onValuesChange?.({ ...values, [name]: event.target.value }),
    }),
  });

  return (
    <section id={anchor} className="py-(--sc-space-6) lg:py-(--sc-space-20)">
      <div className="mx-auto flex max-w-7xl flex-col gap-(--sc-space-9) px-(--sc-space-5) lg:gap-(--sc-space-12) lg:px-(--sc-space-8)">
        {/* Section Heading */}
        <SectionHeading alignment="center" className="mx-auto w-full max-w-md">
          {tagline && <SectionHeadingTagline>{tagline}</SectionHeadingTagline>}
          <SectionHeadingTitle>{heading}</SectionHeadingTitle>
          {description && <SectionHeadingBody>{description}</SectionHeadingBody>}
        </SectionHeading>

        {/* The form and its confirmation share one cell, so the section keeps its height. */}
        <div className="mx-auto grid w-full max-w-md">
          <form
            ref={formRef}
            className="col-start-1 row-start-1 grid grid-cols-2 gap-x-(--sc-space-4) gap-y-(--sc-space-5) aria-hidden:invisible"
            aria-label="Contact form"
            aria-hidden={done || undefined}
            inert={done}
            autoComplete="on"
            name="contact"
            onSubmit={(event) => {
              event.preventDefault();
              const next = values ?? readContactValues(event.currentTarget);
              if (onSubmit) onSubmit(next);
              else setSent(next);
            }}
          >
            {/* Topic */}
            {topics.length > 0 && (
              <fieldset className="col-span-full flex flex-col gap-(--sc-space-2)">
                <legend className="mb-(--sc-space-2) cn-sc-text-sm font-medium">
                  {topicLabel}
                </legend>
                <div className="grid grid-cols-3 gap-(--sc-space-2)">
                  {topics.map((topic) => {
                    const topicId = `${id}-topic-${topic.value}`;
                    const isChecked = (values?.topic ?? topics[0].value) === topic.value;
                    return (
                      <Label
                        key={topic.value}
                        htmlFor={topicId}
                        className="relative flex cursor-pointer flex-col items-start gap-(--sc-space-3) rounded-(--sc-radius) border p-(--sc-space-3) transition-colors hover:bg-muted/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5 has-[:focus-visible]:border-ring has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/50"
                      >
                        {/* A real radio input, so the browser sees exactly the control its label points at. */}
                        <input
                          type="radio"
                          id={topicId}
                          name="topic"
                          value={topic.value}
                          className="peer sr-only"
                          {...(values
                            ? {
                                checked: isChecked,
                                onChange: () =>
                                  onValuesChange?.({ ...values, topic: topic.value }),
                              }
                            : { defaultChecked: isChecked })}
                        />
                        <TopicIcon icon={topic.icon} />
                        <span className="cn-sc-text-sm font-medium">{topic.label}</span>
                        <IconPlaceholder
                          lucide="Check"
                          tabler="IconCheck"
                          hugeicons="Tick02Icon"
                          phosphor="CheckIcon"
                          remixicon="RiCheckLine"
                          aria-hidden="true"
                          className="absolute end-(--sc-space-3) top-(--sc-space-3) size-4 text-primary opacity-0 peer-checked:opacity-100"
                        />
                      </Label>
                    );
                  })}
                </div>
              </fieldset>
            )}

            <div className="flex flex-col gap-(--sc-space-2)">
              <Label htmlFor={`${id}-firstName`}>{firstNameLabel}</Label>
              <Input
                type="text"
                autoComplete="given-name"
                placeholder="Jane"
                required
                {...field("firstName")}
              />
            </div>

            <div className="flex flex-col gap-(--sc-space-2)">
              <Label htmlFor={`${id}-lastName`}>{lastNameLabel}</Label>
              <Input
                type="text"
                autoComplete="family-name"
                placeholder="Doe"
                required
                {...field("lastName")}
              />
            </div>

            <div className="col-span-full flex flex-col gap-(--sc-space-2)">
              <Label htmlFor={`${id}-email`}>{emailLabel}</Label>
              <Input
                dir="ltr"
                type="email"
                inputMode="email"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="you@example.com"
                required
                className="rtl:text-end"
                {...field("email")}
              />
            </div>

            <div className="col-span-full flex flex-col gap-(--sc-space-2)">
              <Label htmlFor={`${id}-phone`}>
                {phoneLabel}{" "}
                <span className="font-normal text-muted-foreground">(optional)</span>
              </Label>
              <Input
                dir="ltr"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+1 555 010 2030"
                className="rtl:text-end"
                {...field("phone")}
              />
            </div>

            <div className="col-span-full flex flex-col gap-(--sc-space-2)">
              <Label htmlFor={`${id}-message`}>{messageLabel}</Label>
              <Textarea
                required
                autoComplete="off"
                placeholder="How can we help?"
                className="min-h-24"
                {...field("message")}
              />
            </div>

            {consentText && (
              <div className="col-span-full flex items-center gap-(--sc-space-2)">
                <Checkbox
                  id={`${id}-consent`}
                  name="consent"
                  required
                  {...(values && {
                    checked: values.consent ?? false,
                    onCheckedChange: (checked: boolean | "indeterminate") =>
                      onValuesChange?.({ ...values, consent: checked === true }),
                  })}
                />
                <Label htmlFor={`${id}-consent`} className="font-normal">
                  <span>
                    {consentText}{" "}
                    <a href={privacyHref} className="text-primary underline">
                      {privacyLabel}
                    </a>
                  </span>
                </Label>
              </div>
            )}

            <Button type="submit" className="col-span-full" disabled={submitDisabled}>
              {submitLabel}
            </Button>

            {statusMessage && (
              <p
                role="status"
                className="col-span-full cn-sc-text-sm text-pretty text-muted-foreground"
              >
                {statusMessage}
              </p>
            )}
          </form>

          {/* Confirmation */}
          {done && (
            <div
              role="status"
              className="col-start-1 row-start-1 flex flex-col items-center justify-center gap-(--sc-space-5) rounded-(--sc-radius-card) border bg-card p-(--sc-space-6) text-center"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <IconPlaceholder
                  lucide="Check"
                  tabler="IconCheck"
                  hugeicons="Tick02Icon"
                  phosphor="CheckIcon"
                  remixicon="RiCheckLine"
                  aria-hidden="true"
                  className="size-6"
                />
              </span>
              <div className="flex flex-col gap-(--sc-space-1_5)">
                <h3 className="cn-font-heading cn-sc-text-xl font-medium tracking-tight">
                  {successHeading}
                </h3>
                {successDescription && (
                  <p className="cn-sc-text-sm text-pretty text-muted-foreground">
                    {successDescription.split("{email}").map((part, index) => (
                      <React.Fragment key={index}>
                        {index > 0 && (
                          <bdi className="font-medium text-foreground">
                            {sentEmail || "you"}
                          </bdi>
                        )}
                        {part}
                      </React.Fragment>
                    ))}
                  </p>
                )}
              </div>
              {resetLabel && (
                <Button
                  variant="outline"
                  onClick={() => {
                    formRef.current?.reset();
                    setSent(null);
                    onReset?.();
                  }}
                >
                  {resetLabel}
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function TopicIcon({ icon }: { icon?: Contact1Topic["icon"] }) {
  const className = "size-5 text-muted-foreground";
  if (icon === "support") {
    return (
      <IconPlaceholder
        lucide="LifeBuoy"
        tabler="IconLifebuoy"
        hugeicons="CustomerSupportIcon"
        phosphor="LifebuoyIcon"
        remixicon="RiLifebuoyLine"
        aria-hidden="true"
        className={className}
      />
    );
  }
  if (icon === "partners") {
    return (
      <IconPlaceholder
        lucide="Handshake"
        tabler="IconHeartHandshake"
        hugeicons="Agreement01Icon"
        phosphor="HandshakeIcon"
        remixicon="RiShakeHandsLine"
        aria-hidden="true"
        className={className}
      />
    );
  }
  return (
    <IconPlaceholder
      lucide="MessagesSquare"
      tabler="IconMessages"
      hugeicons="Message01Icon"
      phosphor="ChatsIcon"
      remixicon="RiQuestionAnswerLine"
      aria-hidden="true"
      className={className}
    />
  );
}

function readContactValues(form: HTMLFormElement): Contact1Values {
  const data = new FormData(form);
  const read = (name: TextField | "topic") => String(data.get(name) ?? "");
  return {
    topic: read("topic"),
    firstName: read("firstName"),
    lastName: read("lastName"),
    email: read("email"),
    phone: read("phone"),
    message: read("message"),
    consent: data.get("consent") !== null,
  };
}
