import { Button } from "@/radix/ui/button";
import { Checkbox } from "@/radix/ui/checkbox";
import { Field, FieldLabel } from "@/radix/ui/field";
import { Input } from "@/radix/ui/input";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";
import { Textarea } from "@/radix/ui/textarea";

export type Contact11Values = {
  name?: string;
  email?: string;
  message?: string;
  consent?: boolean;
};

export type Contact11Props = {
  /** Section id for in-page links. */
  anchor?: string;
  tagline?: string;
  heading?: string;
  description?: string;
  nameLabel?: string;
  namePlaceholder?: string;
  emailLabel?: string;
  emailPlaceholder?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  /** Text before the privacy link; "" hides the consent row. */
  consentText?: string;
  privacyLabel?: string;
  privacyHref?: string;
  submitLabel?: string;
  /** Controlled field values; omit to leave the form uncontrolled. */
  values?: Contact11Values;
  onValuesChange?: (values: Contact11Values) => void;
  /** When set, the form submits in place with its field values. */
  onSubmit?: (values: Contact11Values) => void;
  submitDisabled?: boolean;
  /** Shown under the button after a submit, for example a confirmation. */
  statusMessage?: string;
};

type TextField = Exclude<keyof Contact11Values, "consent">;

export function Contact11({
  anchor,
  tagline = "Support",
  heading = "Need Help? We're Here to Help",
  description = "Our support team is available to assist you with any questions or issues you may have.",
  nameLabel = "Name",
  namePlaceholder = "Joe Smith",
  emailLabel = "Email",
  emailPlaceholder = "joe@example.com",
  messageLabel = "Message",
  messagePlaceholder = "Hi, this is my message",
  consentText = "You agree to our simple",
  privacyLabel = "Privacy Policy",
  privacyHref = "#",
  submitLabel = "Send message",
  values,
  onValuesChange,
  onSubmit,
  submitDisabled,
  statusMessage,
}: Contact11Props = {}) {
  const wired = Boolean(onSubmit || values);
  const field = (name: TextField) =>
    wired
      ? {
          name,
          required: true,
          ...(values && {
            value: values[name] ?? "",
            onChange: (
              event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
            ) => onValuesChange?.({ ...values, [name]: event.target.value }),
          }),
        }
      : {};

  return (
    <section id={anchor} className="py-(--sc-space-6) lg:py-(--sc-space-20)">
      <div className="mx-auto flex max-w-7xl flex-col gap-(--sc-space-16) px-(--sc-space-5) lg:px-(--sc-space-8)">
        {/* Section Heading */}
        <div className="mx-auto w-full max-w-md">
          <SectionHeading alignment="center">
            {tagline && <SectionHeadingTagline>{tagline}</SectionHeadingTagline>}
            <SectionHeadingTitle>{heading}</SectionHeadingTitle>
            {description && <SectionHeadingBody>{description}</SectionHeadingBody>}
          </SectionHeading>
        </div>

        {/* Contact Form */}
        <div className="mx-auto w-full max-w-md">
          <form
            className="flex flex-col gap-(--sc-space-4)"
            aria-label="Contact form"
            onSubmit={
              onSubmit &&
              ((event) => {
                event.preventDefault();
                onSubmit(values ?? readContactValues(event.currentTarget));
              })
            }
          >
            <Field>
              <FieldLabel htmlFor="input-1">{nameLabel}</FieldLabel>
              <Input id="input-1" placeholder={namePlaceholder} {...field("name")} />
            </Field>

            <Field>
              <FieldLabel htmlFor="input-2">{emailLabel}</FieldLabel>
              <Input
                id="input-2"
                placeholder={emailPlaceholder}
                {...(wired && { type: "email" })}
                {...field("email")}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="input-3">{messageLabel}</FieldLabel>
              <Textarea
                id="input-3"
                placeholder={messagePlaceholder}
                className="h-16"
                {...field("message")}
              />
            </Field>

            {consentText && (
              <Field orientation="horizontal">
                <Checkbox
                  id="input-4"
                  {...(wired && { name: "consent", required: true })}
                  {...(values && {
                    checked: values.consent ?? false,
                    onCheckedChange: (checked: boolean | "indeterminate") =>
                      onValuesChange?.({ ...values, consent: checked === true }),
                  })}
                />
                <FieldLabel htmlFor="input-4" className="font-normal">
                  {consentText}{" "}
                  <a href={privacyHref} className="text-primary underline">
                    {privacyLabel}
                  </a>
                </FieldLabel>
              </Field>
            )}

            <Button type="submit" className="w-full" disabled={submitDisabled}>
              {submitLabel}
            </Button>

            {statusMessage && (
              <p
                role="status"
                className="cn-sc-text-sm text-pretty text-muted-foreground"
              >
                {statusMessage}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function readContactValues(form: HTMLFormElement): Contact11Values {
  const data = new FormData(form);
  const read = (name: TextField) => String(data.get(name) ?? "");
  return {
    name: read("name"),
    email: read("email"),
    message: read("message"),
    consent: data.get("consent") !== null,
  };
}
