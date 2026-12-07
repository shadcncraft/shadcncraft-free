import { FiLinkedin } from "react-icons/fi";
import { RiTwitterXLine } from "react-icons/ri";

import { Badge } from "@/radix/ui/badge";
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

export type Footer1Props = {
  /** Text wordmark shown instead of the placeholder logo. */
  brandName?: string;
  /** Logo image; takes precedence over brandName. */
  logoSrc?: string;
  logoAlt?: string;
  homeHref?: string;
  sections?: Footer1Section[];
  socialLinks?: FooterSocialLink[];
  copyright?: string;
};

export function Footer1({
  brandName,
  logoSrc,
  logoAlt,
  homeHref = "/",
  sections = DEFAULT_SECTIONS,
  socialLinks = DEFAULT_SOCIAL_LINKS,
  copyright = "© Copyright Acme Inc. 2025. All right reserved.",
}: Footer1Props) {
  return (
    <footer
      className="w-full bg-background py-(--sc-space-6) lg:py-(--sc-space-20)"
      role="contentinfo"
      aria-label="Website footer"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-(--sc-space-8) px-(--sc-space-5) lg:gap-(--sc-space-9) lg:px-(--sc-space-8)">
        {/* Navigation */}
        <nav
          className="grid gap-(--sc-space-12) md:grid-cols-2 lg:grid-cols-4 lg:gap-(--sc-space-9)"
          aria-label="Footer navigation"
        >
          {sections.map((section, i) => (
            <div key={i} className="flex flex-col gap-(--sc-space-2_5)">
              <h3 className="cn-sc-text-sm font-medium text-muted-foreground">
                {section.title}
              </h3>
              <ul className="flex flex-col gap-(--sc-space-3)">
                {section.links.map((link, index) => (
                  <li key={index} className="cn-sc-text-base">
                    <a href={link.href} className="flex items-center gap-(--sc-space-1)">
                      {link.label}
                      {link.badge && <Badge variant="outline">{link.badge}</Badge>}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <Separator role="presentation" aria-hidden="true" />

        {/* Logo and Social Links and Copyright */}
        <div className="flex flex-col gap-(--sc-space-9) md:flex-row md:items-center md:justify-between">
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

          {/* Social Links and Copyright */}
          <div className="flex flex-col gap-(--sc-space-4) md:flex-row md:items-center">
            <div className="flex items-center gap-(--sc-space-3) md:gap-(--sc-space-4)">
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
            <p className="cn-sc-text-sm text-muted-foreground">{copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export interface Footer1Link {
  label: string;
  href: string;
  badge?: string;
}

export interface Footer1Section {
  title: string;
  links: Footer1Link[];
}

const DEFAULT_SECTIONS: Footer1Section[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#" },
      { label: "Pricing", href: "#" },
      { label: "Integrations", href: "#", badge: "New" },
      { label: "Demo", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Press", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Help Center", href: "#" },
      { label: "FAQs", href: "#" },
      { label: "Guides", href: "#" },
      { label: "Community", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Security", href: "#" },
      { label: "Cookie Settings", href: "#" },
    ],
  },
];
