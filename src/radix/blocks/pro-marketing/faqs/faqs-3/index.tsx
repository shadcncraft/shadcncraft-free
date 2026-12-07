import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/radix/ui/accordion";
import {
  SectionHeading,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";

export type FAQs3Item = {
  question: string;
  answer: string;
};

export type FAQs3Props = {
  /** Section id for in-page links. */
  anchor?: string;
  heading?: string;
  faqs?: FAQs3Item[];
};

export function FAQs3({
  anchor,
  heading = "Your questions answered",
  faqs = defaultFaqs,
}: FAQs3Props = {}) {
  return (
    <section id={anchor} className="py-(--sc-space-12) lg:py-(--sc-space-20)">
      <div className="mx-auto flex max-w-7xl flex-col gap-(--sc-space-16) px-(--sc-space-5) lg:px-(--sc-space-8)">
        {/* Section Heading */}
        <SectionHeading>
          <SectionHeadingTitle>{heading}</SectionHeadingTitle>
        </SectionHeading>

        {/* FAQs */}
        <Accordion type="single" defaultValue="0">
          {faqs.map((faq, index) => (
            <AccordionItem key={`${faq.question}-${index}`} value={index.toString()}>
              <AccordionTrigger className="cn-sc-text-base">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="h-auto max-w-2xl text-foreground/75">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

const defaultFaqs: FAQs3Item[] = [
  {
    question: "What is Acme AI?",
    answer:
      "Acme AI is a personal AI workspace that helps individuals and teams cut context switching, gain clarity, and complete projects faster.",
  },
  {
    question: "Who is Acme AI for?",
    answer:
      "It's built for creators, teams, and businesses of all sizes who want to streamline their workflow and make smarter decisions.",
  },
  {
    question: "How much does it cost?",
    answer:
      "We offer flexible one-time plans starting at 199 USD. See our pricing section for details.",
  },
  {
    question: "Do I need technical skills to use Acme AI?",
    answer:
      "Not at all. Acme AI is designed to work out of the box with minimal setup, and integrates with the tools you already use.",
  },
  {
    question: "Can I try it before I buy?",
    answer: "Yes — we offer a demo so you can see how Acme AI fits into your workflow.",
  },
  {
    question: "How does Acme AI handle my data?",
    answer:
      "Your privacy and security are our top priority. All data is encrypted and never shared with third parties.",
  },
];
