import { cn } from "@/radix/lib/utils";
import {
  ProfileCard,
  ProfileCardAvatar,
  ProfileCardBody,
  ProfileCardDetails,
  ProfileCardName,
  ProfileCardVerifiedBadge,
} from "@/radix/ui/pro-marketing/profile-card";

interface BlogListingCard1Props {
  orientation?: "horizontal" | "vertical";
  title: string;
  body: string;
  category?: string;
  imageSrc: string;
  readTime: string;
  date: string;
  authorName: string;
  authorImageSrc: string;
  /** Image alt text; defaults to the title. */
  imageAlt?: string;
  /** Makes the whole card a link to the post. */
  href?: string;
  /** Called when the card's link is clicked, instead of following href. */
  onSelect?: () => void;
  /** Show the verified badge after the author's name. */
  authorVerified?: boolean;
}

export function BlogListingCard1({
  orientation = "vertical",
  title,
  body,
  category,
  imageSrc,
  readTime,
  date,
  authorName,
  authorImageSrc,
  imageAlt,
  href,
  onSelect,
  authorVerified = true,
  className,
  ...props
}: BlogListingCard1Props & React.ComponentProps<"div">) {
  return (
    <div
      data-slot="blog-listing-card"
      data-orientation={orientation}
      className={cn(
        "group/blog-listing-card relative flex flex-col",
        orientation === "horizontal" && "sm:flex-row",
        className
      )}
      {...props}
    >
      {/* Blog Listing Card Image */}
      <div
        data-slot="blog-listing-card-image"
        className={cn(
          "relative aspect-3/2 h-auto w-full rounded-(--sc-radius-card) bg-muted",
          orientation === "horizontal" && "sm:w-70"
        )}
      >
        <img
          src={imageSrc}
          alt={imageAlt ?? title}
          className="size-full rounded-(--sc-radius-card) object-cover transition group-hover/blog-listing-card:opacity-90"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 size-full rounded-(--sc-radius-card) opacity-0 ring-1 ring-foreground/15 ring-inset group-hover/blog-listing-card:opacity-100"
        />
      </div>

      {/* Blog Listing Card Content */}
      <div
        data-slot="blog-listing-card-content"
        className={cn(
          "group/blog-listing-card-content flex flex-1 flex-col gap-(--sc-space-3) py-3.5",
          orientation === "horizontal" && "sm:px-(--sc-space-6) sm:py-(--sc-space-2_5)"
        )}
      >
        {/* Listing meta */}
        <div
          data-slot="blog-listing-card-meta"
          className="flex items-center justify-between gap-(--sc-space-3)"
        >
          <span
            data-slot="blog-listing-card-category"
            className="cn-sc-text-sm font-medium text-primary"
          >
            {category}
          </span>
          <span
            data-slot="blog-listing-card-read-time"
            className="cn-sc-text-sm text-muted-foreground"
          >
            {readTime}
          </span>
        </div>

        {/* Title and body text */}
        <div className="grid max-w-3xl gap-(--sc-space-1)">
          <h3
            data-slot="blog-listing-card-title"
            className="cn-font-heading cn-sc-text-lg font-medium tracking-tight text-balance"
          >
            {href || onSelect ? (
              <a
                href={href ?? "#"}
                onClick={
                  onSelect &&
                  ((event) => {
                    event.preventDefault();
                    onSelect();
                  })
                }
                className="outline-none after:absolute after:inset-0 after:z-10 after:rounded-(--sc-radius-card) focus-visible:after:ring-2 focus-visible:after:ring-ring"
              >
                {title}
              </a>
            ) : (
              title
            )}
          </h3>
          <p
            data-slot="blog-listing-card-description"
            className="line-clamp-3 cn-sc-text-sm text-pretty text-muted-foreground"
          >
            {body}
          </p>
        </div>

        {/* Profile card */}
        <div data-slot="blog-listing-card-profile-container" className="mt-auto w-full">
          {orientation === "vertical" && (
            <ProfileCard className="mt-auto">
              <ProfileCardAvatar src={authorImageSrc} name={authorName} />
              <ProfileCardDetails>
                <ProfileCardName>
                  {authorName} {authorVerified && <ProfileCardVerifiedBadge />}
                </ProfileCardName>
                <ProfileCardBody>{date}</ProfileCardBody>
              </ProfileCardDetails>
            </ProfileCard>
          )}

          {orientation === "horizontal" && (
            <ProfileCard className="mt-auto" variant="horizontal">
              <ProfileCardAvatar src={authorImageSrc} name={authorName} size="sm" />
              <ProfileCardDetails>
                <ProfileCardName>
                  {authorName} {authorVerified && <ProfileCardVerifiedBadge />}
                </ProfileCardName>
                <ProfileCardBody>{date}</ProfileCardBody>
              </ProfileCardDetails>
            </ProfileCard>
          )}
        </div>
      </div>
    </div>
  );
}
