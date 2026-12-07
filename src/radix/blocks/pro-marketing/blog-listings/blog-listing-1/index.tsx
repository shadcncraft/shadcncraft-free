"use client";

import { BlogListingCard1 } from "@/radix/components/pro-marketing/blog-listing-card/blog-listing-card-1";
import { Button } from "@/radix/ui/button";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";

export type BlogListing1Post = {
  id: string;
  title: string;
  body: string;
  category?: string;
  imageSrc: string;
  readTime: string;
  date: string;
  authorName: string;
  authorImageSrc: string;
  /** Link to the post; the whole card becomes clickable. */
  href?: string;
};

export type BlogListing1Props = {
  /** Section id for in-page links. */
  anchor?: string;
  tagline?: string;
  heading?: string;
  description?: string;
  posts?: BlogListing1Post[];
  /** Called when a card is clicked, instead of following its href. */
  onPostSelect?: (post: BlogListing1Post, index: number) => void;
  /** Label of the "See all" button; "" hides it. */
  actionLabel?: string;
  onAction?: () => void;
  actionDisabled?: boolean;
};

export function BlogListing1({
  anchor,
  tagline = "Blog",
  heading = "Acme Inc. Insights",
  description = "Insights, tips, and stories to help you work smarter and finish faster.",
  posts = blogListings,
  onPostSelect,
  actionLabel = "See all",
  onAction,
  actionDisabled,
}: BlogListing1Props = {}) {
  return (
    <section id={anchor} className="py-(--sc-space-6) lg:py-(--sc-space-20)">
      <div className="mx-auto flex max-w-7xl flex-col gap-(--sc-space-16) px-(--sc-space-5) lg:px-(--sc-space-8)">
        <div className="flex">
          {/* Section Heading */}
          <SectionHeading className="flex-1">
            {tagline && <SectionHeadingTagline>{tagline}</SectionHeadingTagline>}
            <SectionHeadingTitle>{heading}</SectionHeadingTitle>
            {description && <SectionHeadingBody>{description}</SectionHeadingBody>}
          </SectionHeading>

          {/* See All Button */}
          {actionLabel && (
            <Button
              variant="secondary"
              className="ms-auto hidden self-end-safe lg:flex"
              onClick={onAction}
              disabled={actionDisabled}
            >
              {actionLabel}
            </Button>
          )}
        </div>

        {/* Blog Listings */}
        <div className="grid w-full grid-cols-1 gap-(--sc-space-5) md:grid-cols-2 lg:grid-cols-3 lg:gap-(--sc-space-9)">
          {posts.map((blogListing, index) => (
            <BlogListingCard1
              key={blogListing.id}
              title={blogListing.title}
              body={blogListing.body}
              category={blogListing.category}
              imageSrc={blogListing.imageSrc}
              readTime={blogListing.readTime}
              date={blogListing.date}
              authorName={blogListing.authorName}
              authorImageSrc={blogListing.authorImageSrc}
              href={blogListing.href}
              onSelect={onPostSelect && (() => onPostSelect(blogListing, index))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const blogListings: BlogListing1Post[] = [
  {
    id: "1",
    title: "5 Ways AI Helps Teams Stay in Flow",
    body: "Discover simple ways to cut distractions.",
    category: "Productivity",
    imageSrc:
      "https://assets.shadcncraft.com/registry/pro-marketing/blog-listings/1.webp",
    readTime: "8 min read",
    date: "4 Sept, 2025",
    authorName: "Sophie Tan",
    authorImageSrc: "https://assets.shadcncraft.com/images/registry/person-1.webp",
  },
  {
    id: "2",
    title: "The End of Context Switching",
    body: "How AI keeps your focus where it matters.",
    category: "Workflow",
    imageSrc:
      "https://assets.shadcncraft.com/registry/pro-marketing/blog-listings/2.webp",
    readTime: "7 min read",
    date: "4 Sept, 2025",
    authorName: "Hanna Lee",
    authorImageSrc: "https://assets.shadcncraft.com/images/registry/person-6.webp",
  },
  {
    id: "3",
    title: "Why Small Teams Win Big with AI",
    body: "Lean setups, smarter workflows, and faster.",
    category: "Startups",
    imageSrc:
      "https://assets.shadcncraft.com/registry/pro-marketing/blog-listings/3.webp",
    readTime: "3 min read",
    date: "4 Sept, 2025",
    authorName: "Alex Morgan",
    authorImageSrc: "https://assets.shadcncraft.com/images/registry/person-2.webp",
  },
];
