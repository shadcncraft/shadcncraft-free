import {
  ProfileCard,
  ProfileCardAvatar,
  ProfileCardBody,
  ProfileCardDetails,
  ProfileCardName,
  ProfileCardVerifiedBadge,
} from "@/radix/ui/pro-marketing/profile-card";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";

export type Team1Member = {
  name: string;
  title: string;
  imageSrc: string;
  /** Shows the verified badge after the name; defaults to true. */
  verified?: boolean;
};

export type Team1Props = {
  /** Section id for in-page links. */
  anchor?: string;
  tagline?: string;
  heading?: string;
  description?: string;
  members?: Team1Member[];
};

export function Team1({
  anchor,
  tagline = "Our Team",
  heading = "Meet the Team",
  description = "The people behind Acme AI are builders, designers, and problem-solvers dedicated to helping you work smarter every day.",
  members = teamMembersData,
}: Team1Props = {}) {
  return (
    <section id={anchor} className="py-(--sc-space-6) lg:py-(--sc-space-20)">
      <div className="mx-auto flex max-w-7xl flex-col gap-(--sc-space-16) px-(--sc-space-6) lg:gap-(--sc-space-20) lg:px-(--sc-space-10)">
        {/* Section Heading */}
        <SectionHeading alignment="center" className="mx-auto w-full max-w-3xl">
          {tagline && <SectionHeadingTagline>{tagline}</SectionHeadingTagline>}
          <SectionHeadingTitle>{heading}</SectionHeadingTitle>
          {description && <SectionHeadingBody>{description}</SectionHeadingBody>}
        </SectionHeading>

        {/* Team Members */}
        <div className="grid grid-cols-2 gap-(--sc-space-6) md:grid-cols-3 lg:grid-cols-4 lg:gap-(--sc-space-10)">
          {members.map((member, index) => (
            <ProfileCard key={`${member.name}-${index}`} variant="vertical">
              <ProfileCardAvatar
                src={member.imageSrc}
                name={member.name}
                className="size-24"
              />
              <ProfileCardDetails>
                <ProfileCardName>
                  {member.name}{" "}
                  {member.verified !== false && <ProfileCardVerifiedBadge />}
                </ProfileCardName>
                <ProfileCardBody>{member.title}</ProfileCardBody>
              </ProfileCardDetails>
            </ProfileCard>
          ))}
        </div>
      </div>
    </section>
  );
}

const teamMembersData: Team1Member[] = [
  {
    name: "Sophie Tan",
    title: "Founder & CEO",
    imageSrc: "https://assets.shadcncraft.com/registry/pro-marketing/team/v2/1.webp",
  },
  {
    name: "Liam Johnson",
    title: "Chief Technology Officer",
    imageSrc: "https://assets.shadcncraft.com/registry/pro-marketing/team/v2/2.webp",
  },
  {
    name: "Ava Smith",
    title: "Head of Marketing",
    imageSrc: "https://assets.shadcncraft.com/registry/pro-marketing/team/v2/3.webp",
  },
  {
    name: "Noah Brown",
    title: "Product Manager",
    imageSrc: "https://assets.shadcncraft.com/registry/pro-marketing/team/v2/4.webp",
  },
  {
    name: "Emma Wilson",
    title: "Lead Designer",
    imageSrc: "https://assets.shadcncraft.com/registry/pro-marketing/team/v2/5.webp",
  },
  {
    name: "Oliver Lee",
    title: "Data Analyst",
    imageSrc: "https://assets.shadcncraft.com/registry/pro-marketing/team/v2/6.webp",
  },
  {
    name: "Mia Davis",
    title: "Customer Success Manager",
    imageSrc: "https://assets.shadcncraft.com/registry/pro-marketing/team/v2/7.webp",
  },
  {
    name: "Lucas Rodriguez",
    title: "Software Engineer",
    imageSrc: "https://assets.shadcncraft.com/registry/pro-marketing/team/v2/8.webp",
  },
];
