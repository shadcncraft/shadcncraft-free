import {
  ProfileCard,
  ProfileCardAvatar,
  ProfileCardDetails,
} from "@/radix/ui/pro-marketing/profile-card";
import { StarRating } from "@/radix/ui/pro-marketing/star-rating";

interface Testimonials2Props {
  quote?: string;
  name?: string;
  title?: string;
  company?: string;
  imageSrc?: string;
  rating?: number;
}

export function Testimonials2({
  quote = "Acme Inc. has completely streamlined the way I work. I can move between projects without losing momentum, and decisions are clearer and faster than ever.",
  name = "Alex Morgan",
  title = "Product Manager",
  company = "Deloitte",
  imageSrc = "https://assets.shadcncraft.com/images/registry/person-2.webp",
  rating = 5,
}: Testimonials2Props) {
  return (
    <section className="py-(--sc-space-6) lg:py-(--sc-space-20)">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-(--sc-space-6) px-(--sc-space-5) lg:gap-(--sc-space-4) lg:px-(--sc-space-8)">
        {/* Testimonial Quote */}
        <div className="text-center">
          <div className="cn-sc-text-2xl font-medium text-muted-foreground lg:cn-sc-text-4xl">
            “
          </div>
          <blockquote className="cn-sc-text-2xl tracking-tight lg:cn-sc-text-4xl">
            {quote.trim()}
          </blockquote>
        </div>

        {/* Testimonial Profile Card and Rating */}
        <div className="flex flex-col items-center gap-(--sc-space-3)">
          <ProfileCard variant="vertical">
            <ProfileCardAvatar src={imageSrc} name={name} />
            <ProfileCardDetails name={`${name}, ${title}`} body={company} />
          </ProfileCard>

          <StarRating value={rating} />
        </div>
      </div>
    </section>
  );
}
