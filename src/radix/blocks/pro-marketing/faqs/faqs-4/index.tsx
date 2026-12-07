import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/radix/ui/accordion";
import {
  SectionHeading,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";

export type Faqs4Item = {
  question: string;
  answer: string;
};

export type Faqs4Props = {
  /** Section id for in-page links. */
  anchor?: string;
  tagline?: string;
  heading?: string;
  faqs?: Faqs4Item[];
  /** Text before the support link; "" hides the line. */
  contactText?: string;
  contactLinkLabel?: string;
  contactHref?: string;
};

export function Faqs4({
  anchor,
  tagline = "FAQ",
  heading = "Your questions answered",
  faqs = defaultFaqs,
  contactText = "Still have questions? We're here to help.",
  contactLinkLabel = "Contact support",
  contactHref = "#",
}: Faqs4Props = {}) {
  return (
    <section id={anchor} className="py-(--sc-space-12) lg:py-(--sc-space-20)">
      <div className="mx-auto flex max-w-7xl flex-col gap-(--sc-space-16) px-(--sc-space-5) lg:px-0">
        {/* Section Heading */}
        <div className="mx-auto w-full max-w-2xl">
          <SectionHeading alignment="center">
            {tagline && <SectionHeadingTagline>{tagline}</SectionHeadingTagline>}
            <SectionHeadingTitle>{heading}</SectionHeadingTitle>
          </SectionHeading>
        </div>

        {/* FAQs Accordion */}
        <div className="mx-auto w-full max-w-2xl">
          <Accordion type="single" className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={`${faq.question}-${index}`} value={`${index}`}>
                <AccordionTrigger className="cn-sc-text-base">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="h-auto">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Contact CTA */}
        {contactText && (
          <div className="mx-auto w-full max-w-2xl text-center">
            <p className="text-muted-foreground">
              {contactText}{" "}
              <a href={contactHref} className="text-foreground underline">
                {contactLinkLabel}
              </a>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

const defaultFaqs: Faqs4Item[] = [
  {
    question: "What is Acme Inc.?",
    answer:
      "Acme Inc. is a productivity platform designed to help teams work smarter and faster. It provides tools for collaboration, project management, and workflow optimization.",
  },
  {
    question: "How do I get started?",
    answer:
      "Getting started is easy. Sign up for a free account, complete the onboarding process, and you'll be ready to use Acme Inc. in minutes.",
  },
  {
    question: "What are the pricing plans?",
    answer:
      "We offer flexible pricing plans to suit teams of all sizes. Visit our pricing page to see detailed information about each plan and choose the one that fits your needs.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes, we offer a free trial period so you can explore all features before committing to a paid plan. No credit card required.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Absolutely. You can cancel your subscription at any time from your account settings. There are no long-term contracts or cancellation fees.",
  },
  {
    question: "Do you offer customer support?",
    answer:
      "Yes, we provide customer support via email and chat. Premium plans include priority support with faster response times.",
  },
];
