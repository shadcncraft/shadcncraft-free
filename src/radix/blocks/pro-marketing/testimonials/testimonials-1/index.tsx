import {
  ProfileCard,
  ProfileCardAvatar,
  ProfileCardDetails,
} from "@/radix/ui/pro-marketing/profile-card";

interface Testimonials1Props {
  quote?: string;
  name?: string;
  title?: string;
  date?: string;
  imageSrc?: string;
}

export function Testimonials1({
  quote = "Acme Inc. has completely streamlined the way I work. I can move between projects without losing momentum, and decisions are clearer and faster than ever.",
  name = "Alex Morgan",
  title = "Product Manager",
  date = "June 2025",
  imageSrc = "https://assets.shadcncraft.com/images/registry/person-2.webp",
}: Testimonials1Props) {
  return (
    <section className="py-(--sc-space-6) lg:py-(--sc-space-20)">
      <div className="mx-auto max-w-5xl px-(--sc-space-5) lg:px-(--sc-space-8)">
        {/* Testimonial Quote */}
        <div className="flex w-full flex-col">
          <div className="cn-sc-text-2xl font-medium text-muted-foreground lg:cn-sc-text-4xl">
            “
          </div>
          <blockquote className="cn-sc-text-2xl tracking-tight lg:cn-sc-text-4xl">
            {quote.trim()}
          </blockquote>
          <div className="self-end cn-sc-text-2xl font-medium text-muted-foreground lg:cn-sc-text-4xl">
            ”
          </div>
        </div>

        {/* Testimonial Profile Card */}
        <ProfileCard>
          <ProfileCardAvatar src={imageSrc} name={name} className="size-12" />
          <ProfileCardDetails name={`${name}, ${title}`} body={date} />
        </ProfileCard>
      </div>
    </section>
  );
}
