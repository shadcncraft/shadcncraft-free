import { FiLinkedin } from "react-icons/fi";
import { RiTwitterXLine } from "react-icons/ri";

import { PlaceholderLogo } from "@/radix/ui/pro-marketing/placeholder-logo";
import { Separator } from "@/radix/ui/separator";

export type FooterSocialLink = {
  platform: "linkedin" | "x";
  /** Without an href the icon shows but is not a link. */
  href?: string;
};

const SOCIAL_ICONS = { linkedin: FiLinkedin, x: RiTwitterXLine };
const SOCIAL_LABELS = { linkedin: "LinkedIn", x: "X" };

const DEFAULT_SOCIAL_LINKS: FooterSocialLink[] = [
  { platform: "linkedin" },
  { platform: "x" },
];

export type Footer4Section = {
  title: string;
  links: { label: string; href: string }[];
};

export type Footer4Props = {
  /** Text wordmark shown instead of the placeholder logo. */
  brandName?: string;
  /** Logo image; takes precedence over brandName. */
  logoSrc?: string;
  logoAlt?: string;
  homeHref?: string;
  /** Line under the logo; "" hides it. */
  description?: string;
  sections?: Footer4Section[];
  socialLinks?: FooterSocialLink[];
  copyright?: string;
};

export function Footer4({
  brandName,
  logoSrc,
  logoAlt,
  homeHref = "/",
  description = "Building tools that help teams work smarter and faster.",
  sections = DEFAULT_SECTIONS,
  socialLinks = DEFAULT_SOCIAL_LINKS,
  copyright = "© Copyright Acme Inc. 2025. All right reserved.",
}: Footer4Props) {
  return (
    <footer
      className="w-full bg-background py-(--sc-space-6) lg:py-(--sc-space-20)"
      role="contentinfo"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-(--sc-space-16) px-(--sc-space-5) lg:gap-(--sc-space-9) lg:px-(--sc-space-8)">
        <Separator role="presentation" aria-hidden="true" />

        <div className="grid grid-cols-4 gap-(--sc-space-6) lg:flex-row lg:items-start lg:justify-between lg:gap-(--sc-space-9)">
          {/* Logo and Description */}
          <div className="col-span-full flex flex-col justify-between gap-(--sc-space-9) lg:col-span-1">
            <a href={homeHref} aria-label="Go to home page">
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={logoAlt ?? brandName ?? ""}
                  className="h-6 w-auto"
                />
              ) : brandName ? (
                <span className="cn-sc-text-base font-semibold tracking-tight text-nowrap">
                  {brandName}
                </span>
              ) : (
                <PlaceholderLogo />
              )}
            </a>

            <div className="flex flex-col gap-(--sc-space-4)">
              {description && (
                <p className="cn-sc-text-sm text-pretty text-muted-foreground">
                  {description}
                </p>
              )}
              <div className="flex items-center gap-(--sc-space-2)">
                {socialLinks.map((social, index) => {
                  const Icon = SOCIAL_ICONS[social.platform];
                  return social.href ? (
                    <a
                      key={index}
                      href={social.href}
                      aria-label={SOCIAL_LABELS[social.platform]}
                    >
                      <Icon className="size-4" />
                    </a>
                  ) : (
                    <Icon key={index} className="size-4" />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav
            className="col-span-full grid gap-(--sc-space-6) md:grid-cols-2 lg:col-span-3 lg:grid-cols-3 lg:gap-(--sc-space-9)"
            aria-label="Footer navigation"
          >
            {sections.map((section, i) => (
              <div key={i} className="flex flex-col gap-(--sc-space-2_5)">
                <h3 className="text-sm font-medium text-muted-foreground">
                  {section.title}
                </h3>
                <ul className="flex flex-col gap-(--sc-space-3)">
                  {section.links.map((link, index) => (
                    <li key={index} className="cn-sc-text-base">
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <Separator role="presentation" aria-hidden="true" />

        {/* Social Links and Copyright */}
        <div className="w-full">
          <p className="cn-sc-text-sm text-muted-foreground">{copyright}</p>
        </div>
      </div>
    </footer>
  );
}

const DEFAULT_SECTIONS: Footer4Section[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Press", href: "#" },
      { label: "Leadership", href: "#" },
      { label: "Partners", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Help Center", href: "#" },
      { label: "FAQs", href: "#" },
      { label: "Guides", href: "#" },
      { label: "Community", href: "#" },
      { label: "Case Studies", href: "#" },
      { label: "Events", href: "#" },
      { label: "Tutorials", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Security", href: "#" },
      { label: "Cookie Settings", href: "#" },
      { label: "Data Processing Agreement", href: "#" },
      { label: "Compliance", href: "#" },
      { label: "Accessibility", href: "#" },
    ],
  },
];
