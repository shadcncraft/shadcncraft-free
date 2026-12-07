import { Card, CardContent } from "@/radix/ui/card";
import {
  ProfileCard,
  ProfileCardAvatar,
  ProfileCardDetails,
} from "@/radix/ui/pro-marketing/profile-card";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type Testimonials11Item = Testimonial;

export type Testimonials11Props = {
  /** Section id for in-page links. */
  anchor?: string;
  tagline?: string;
  heading?: string;
  description?: string;
  /** Quote cards with name, title and avatar. */
  testimonials?: Testimonials11Item[];
};

export function Testimonials11({
  anchor,
  tagline = "Testimonials",
  heading = "What Our Customers Say",
  description = "Don't just take our word for it. See what teams are saying about Acme Inc.",
  testimonials = testimonialsData,
}: Testimonials11Props = {}) {
  return (
    <section id={anchor} className="py-(--sc-space-6) lg:py-(--sc-space-20)">
      <div className="mx-auto flex max-w-7xl flex-col gap-(--sc-space-12) px-(--sc-space-5) lg:gap-(--sc-space-16) lg:px-(--sc-space-8)">
        {/* Section Heading */}
        <SectionHeading alignment="center" className="mx-auto w-full max-w-3xl">
          {tagline && <SectionHeadingTagline>{tagline}</SectionHeadingTagline>}
          <SectionHeadingTitle>{heading}</SectionHeadingTitle>
          {description && <SectionHeadingBody>{description}</SectionHeadingBody>}
        </SectionHeading>

        {/* Testimonials Grid */}
        <div className="grid gap-(--sc-space-5) md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={testimonial.id ?? index}>
              <CardContent className="group flex flex-1 flex-col gap-(--sc-space-6)">
                <IconPlaceholder
                  lucide="Quote"
                  tabler="IconQuote"
                  hugeicons="QuoteDownIcon"
                  phosphor="QuotesIcon"
                  remixicon="RiDoubleQuotesL"
                  className="size-6 rotate-180 text-muted-foreground transition-colors group-hover:text-foreground"
                />
                <blockquote className="cn-sc-text-lg font-medium text-pretty">
                  {testimonial.quote}
                </blockquote>
                <IconPlaceholder
                  lucide="Quote"
                  tabler="IconQuote"
                  hugeicons="QuoteDownIcon"
                  phosphor="QuotesIcon"
                  remixicon="RiDoubleQuotesL"
                  className="size-6 self-end text-muted-foreground transition-colors group-hover:text-foreground"
                />
                <ProfileCard className="mt-auto">
                  <ProfileCardAvatar src={testimonial.imageSrc} name={testimonial.name} />
                  <ProfileCardDetails name={testimonial.name} body={testimonial.title} />
                </ProfileCard>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

type Testimonial = {
  id?: number;
  quote: string;
  name: string;
  title: string;
  imageSrc: string;
};

const testimonialsData: Testimonial[] = [
  {
    id: 1,
    quote:
      "From onboarding to ongoing support, Acme Inc. has impressed us every step of the way. The tools are robust, yet easy to use.",
    name: "Paula Rodriguez",
    title: "Head of Operations",
    imageSrc: "https://assets.shadcncraft.com/images/registry/person-7.webp",
  },
  {
    id: 2,
    quote:
      "I love how seamlessly everything integrates. Our workflows are smoother and our clients have noticed the difference.",
    name: "Marcus Lee",
    title: "Client Success Manager",
    imageSrc: "https://assets.shadcncraft.com/images/registry/person-2.webp",
  },
  {
    id: 3,
    quote:
      "The constant updates and improvements show Acme Inc. truly cares about its users. Highly recommended for any growing company.",
    name: "Vivian Chen",
    title: "CTO",
    imageSrc: "https://assets.shadcncraft.com/images/registry/person-5.webp",
  },
  {
    id: 4,
    quote:
      "Acme Inc. made our project launches less stressful and more organized. The dashboard is a delight to work with each day.",
    name: "Sean O'Malley",
    title: "Project Coordinator",
    imageSrc: "https://assets.shadcncraft.com/images/registry/person-4.webp",
  },
  {
    id: 5,
    quote:
      "The feedback from our own customers has been overwhelmingly positive ever since we switched to Acme's platform.",
    name: "Linda Kim",
    title: "Customer Experience Lead",
    imageSrc: "https://assets.shadcncraft.com/images/registry/person-3.webp",
  },
  {
    id: 6,
    quote:
      "Powerful features, beautiful UI, and a support team that listens. I can't recommend Acme Inc. highly enough.",
    name: "Hanna Lee",
    title: "VP of Marketing",
    imageSrc: "https://assets.shadcncraft.com/images/registry/person-6.webp",
  },
];
