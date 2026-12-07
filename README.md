# shadcn/ui blocks, components and hooks — free

[![shadcn/ui](https://img.shields.io/badge/built%20on-shadcn%2Fui-000000?style=flat-square)](https://ui.shadcn.com)
[![Radix UI + Base UI](https://img.shields.io/badge/primitives-Radix%20UI%20%2B%20Base%20UI-6E56CF?style=flat-square)](#all-eight-styles)
[![8 styles](https://img.shields.io/badge/styles-8-0EA5E9?style=flat-square)](#all-eight-styles)
[![61 blocks](https://img.shields.io/badge/blocks-61-16A34A?style=flat-square)](#blocks-61)
[![28 components](https://img.shields.io/badge/components-28-16A34A?style=flat-square)](#components-28)
[![Free tier](https://img.shields.io/badge/license-free%20tier-F59E0B?style=flat-square)](https://shadcncraft.com/license)

The free half of [shadcncraft](https://shadcncraft.com): **61 blocks, 28 components and 4 hooks** for shadcn/ui, in **all 8 shadcn styles**, for **Radix UI or Base UI**, with 5 icon sets. Marketing, application and ecommerce screens that look designed rather than generated.

Every item installs with the shadcn CLI. No license key, no card, no signup.

```bash
npx shadcn@latest add @shadcncraft/hero-1
```

That one command adds the block, its components and its dependencies to your project, in the style already set in your `components.json`.

- **Live gallery:** [shadcncraft.com/free](https://shadcncraft.com/free)
- **Figma starter file:** [Figma Community](https://www.figma.com/community/file/1534076420225325960)
- **Docs:** [shadcncraft.com/docs/free](https://shadcncraft.com/docs/free)
- **Pro:** [700+ blocks, 66 components, 8 apps](https://shadcncraft.com/pricing)

## Install in one prompt

Already working in Claude Code, Cursor, VS Code, Codex or OpenCode? Paste this and let the agent do it:

```text
Set up shadcncraft Free in this project.

1. If this folder has no project yet, create a new Next.js app with
   npx shadcn@latest init and tell me what you chose.
2. Add shadcn's MCP server for the client you are running in:
   npx shadcn@latest mcp init --client claude, cursor, vscode, codex, or opencode.
3. Add the @shadcncraft registry to components.json, keeping everything else:
   "registries": { "@shadcncraft": "https://shadcncraft.com/r/{style}/{name}.json" }
4. Reload the MCP server and confirm it lists @shadcncraft items.
5. Give me three example requests I can try.
```

Then ask in plain words: *"Add hero-1 to my homepage and pricing-1 below the features."*

This repo does not run its own MCP server. Free items are served by **shadcn's official MCP server** once `@shadcncraft` is in `components.json`, so there is nothing extra to host, trust or keep running.

## Manual setup

```bash
# one item
npx shadcn@latest add @shadcncraft/pricing-1

# several at once
npx shadcn@latest add @shadcncraft/hero-1 @shadcncraft/pricing-1 @shadcncraft/table-1
```

To add the registry before installing, put this in `components.json`. The `{style}` placeholder makes installs follow your `style` field:

```json
{
  "style": "radix-nova",
  "registries": {
    "@shadcncraft": "https://shadcncraft.com/r/{style}/{name}.json"
  }
}
```

Requirements: a project with [shadcn/ui](https://ui.shadcn.com/docs/installation) set up. `npx shadcn@latest init` creates one.

## All eight styles

| Style | Feel | Base |
| ----- | ---- | ---- |
| **Vega** | Clean, neutral, familiar | Radix UI or Base UI |
| **Nova** | Reduced padding and margins | Radix UI or Base UI |
| **Maia** | Rounded, generous spacing | Radix UI or Base UI |
| **Lyra** | Sharp, compact | Radix UI or Base UI |
| **Mira** | Dense, information-first | Radix UI or Base UI |
| **Luma** | Soft, high-contrast | Radix UI or Base UI |
| **Sera** | Editorial, wide type | Radix UI or Base UI |
| **Rhea** | Bold, product-led | Radix UI or Base UI |

Every free item works in all eight. Switch the `style` field in `components.json`, or reinstall with a different style, and the same block arrives restyled. Icons come from 5 supported sets, so a block matches what the rest of your project already uses.

## Blocks (61)

Each row links to a live preview on shadcncraft.com. Install any of them with the command in the row.

### Marketing blocks (39)

| Block | What it is | Install | Preview |
|-------|------------|---------|---------|
| **404 1** | Minimalist error page with navigation recovery actions | `npx shadcn@latest add @shadcncraft/404-1` | [Preview](https://shadcncraft.com/blocks/pro-marketing/404/404-1) |
| **Banner 10** | Inline announcement link with icon | `npx shadcn@latest add @shadcncraft/banner-10` | [Preview](https://shadcncraft.com/blocks/pro-marketing/banners/banner-10) |
| **Banner 3** | Inline announcement banner with actions | `npx shadcn@latest add @shadcncraft/banner-3` | [Preview](https://shadcncraft.com/blocks/pro-marketing/banners/banner-3) |
| **Benefits 1** | Alternating rows with text and image | `npx shadcn@latest add @shadcncraft/benefits-1` | [Preview](https://shadcncraft.com/blocks/pro-marketing/benefits/benefits-1) |
| **Benefits 13** | Card grid with one-object visuals | `npx shadcn@latest add @shadcncraft/benefits-13` | [Preview](https://shadcncraft.com/blocks/pro-marketing/benefits/benefits-13) |
| **Benefits 5** | Side heading with hairline icon grid | `npx shadcn@latest add @shadcncraft/benefits-5` | [Preview](https://shadcncraft.com/blocks/pro-marketing/benefits/benefits-5) |
| **Blog Listing 1** | Featured grid | `npx shadcn@latest add @shadcncraft/blog-listing-1` | [Preview](https://shadcncraft.com/blocks/pro-marketing/blog-listings/blog-listing-1) |
| **Careers 1** | Job list with metadata | `npx shadcn@latest add @shadcncraft/careers-1` | [Preview](https://shadcncraft.com/blocks/pro-marketing/careers/careers-1) |
| **Comparison Table 1** | Us versus a competitor | `npx shadcn@latest add @shadcncraft/comparison-table-1` | [Preview](https://shadcncraft.com/blocks/pro-marketing/comparison-tables/comparison-table-1) |
| **Contact 1** | Centered form, single-column | `npx shadcn@latest add @shadcncraft/contact-1` | [Preview](https://shadcncraft.com/blocks/pro-marketing/contact/contact-1) |
| **Contact 11** | Centered form with supporting sidebar | `npx shadcn@latest add @shadcncraft/contact-11` | [Preview](https://shadcncraft.com/blocks/pro-marketing/contact/contact-11) |
| **CTA 1** | Centered headline with stacked actions | `npx shadcn@latest add @shadcncraft/cta-1` | [Preview](https://shadcncraft.com/blocks/pro-marketing/cta/cta-1) |
| **CTA 4** | Email capture panel | `npx shadcn@latest add @shadcncraft/cta-4` | [Preview](https://shadcncraft.com/blocks/pro-marketing/cta/cta-4) |
| **CTA 5** | Split content with feature list and media | `npx shadcn@latest add @shadcncraft/cta-5` | [Preview](https://shadcncraft.com/blocks/pro-marketing/cta/cta-5) |
| **FAQ 3** | Wide accordion with stacked mobile preview | `npx shadcn@latest add @shadcncraft/faqs-3` | [Preview](https://shadcncraft.com/blocks/pro-marketing/faqs/faqs-3) |
| **FAQ 4** | Centered accordion with supporting panel | `npx shadcn@latest add @shadcncraft/faqs-4` | [Preview](https://shadcncraft.com/blocks/pro-marketing/faqs/faqs-4) |
| **Footer 1** | Multi-column sitemap footer | `npx shadcn@latest add @shadcncraft/footer-1` | [Preview](https://shadcncraft.com/blocks/pro-marketing/footers/footer-1) |
| **Footer 4** | Brand-led sitemap footer | `npx shadcn@latest add @shadcncraft/footer-4` | [Preview](https://shadcncraft.com/blocks/pro-marketing/footers/footer-4) |
| **Hero 1** | Centered headline with media hero | `npx shadcn@latest add @shadcncraft/hero-1` | [Preview](https://shadcncraft.com/blocks/pro-marketing/heroes/hero-1) |
| **Hero 3** | Light background with centered content | `npx shadcn@latest add @shadcncraft/hero-3` | [Preview](https://shadcncraft.com/blocks/pro-marketing/heroes/hero-3) |
| **Hero 5** | Split layout with waitlist capture | `npx shadcn@latest add @shadcncraft/hero-5` | [Preview](https://shadcncraft.com/blocks/pro-marketing/heroes/hero-5) |
| **Metrics 1** | Wide stats row with geographic backdrop | `npx shadcn@latest add @shadcncraft/metrics-1` | [Preview](https://shadcncraft.com/blocks/pro-marketing/metrics/metrics-1) |
| **Metrics 2** | Centered headline with inline stat columns | `npx shadcn@latest add @shadcncraft/metrics-2` | [Preview](https://shadcncraft.com/blocks/pro-marketing/metrics/metrics-2) |
| **Newsletter Signup 1** | Split layout with visual anchor | `npx shadcn@latest add @shadcncraft/newsletter-signup-1` | [Preview](https://shadcncraft.com/blocks/pro-marketing/newsletter-signup/newsletter-signup-1) |
| **Newsletter Signup 5** | Inline callout with contained form | `npx shadcn@latest add @shadcncraft/newsletter-signup-5` | [Preview](https://shadcncraft.com/blocks/pro-marketing/newsletter-signup/newsletter-signup-5) |
| **Pricing 1** | Three-tier card pricing grid | `npx shadcn@latest add @shadcncraft/pricing-1` | [Preview](https://shadcncraft.com/blocks/pro-marketing/pricing/pricing-1) |
| **Pricing 2** | Focused two-plan comparison | `npx shadcn@latest add @shadcncraft/pricing-2` | [Preview](https://shadcncraft.com/blocks/pro-marketing/pricing/pricing-2) |
| **Pricing 3** | Single plan spotlight | `npx shadcn@latest add @shadcncraft/pricing-3` | [Preview](https://shadcncraft.com/blocks/pro-marketing/pricing/pricing-3) |
| **Social Proof 1** | Inline logo strip | `npx shadcn@latest add @shadcncraft/social-proof-1` | [Preview](https://shadcncraft.com/blocks/pro-marketing/social-proof/social-proof-1) |
| **Social Proof 2** | Auto-scrolling logo marquee | `npx shadcn@latest add @shadcncraft/social-proof-2` | [Preview](https://shadcncraft.com/blocks/pro-marketing/social-proof/social-proof-2) |
| **Team 1** | Centered team roster grid | `npx shadcn@latest add @shadcncraft/team-1` | [Preview](https://shadcncraft.com/blocks/pro-marketing/team/team-1) |
| **Testimonial 1** | Single feature quote | `npx shadcn@latest add @shadcncraft/testimonials-1` | [Preview](https://shadcncraft.com/blocks/pro-marketing/testimonials/testimonials-1) |
| **Testimonial 11** | Editorial quote grid | `npx shadcn@latest add @shadcncraft/testimonials-11` | [Preview](https://shadcncraft.com/blocks/pro-marketing/testimonials/testimonials-11) |
| **Testimonial 2** | Centered quote with attribution focus | `npx shadcn@latest add @shadcncraft/testimonials-2` | [Preview](https://shadcncraft.com/blocks/pro-marketing/testimonials/testimonials-2) |
| **Top Navigation 2** | Centered primary navigation | `npx shadcn@latest add @shadcncraft/top-navigation-2` | [Preview](https://shadcncraft.com/blocks/pro-marketing/top-navigation/top-navigation-2) |
| **Top Navigation 3** | Compact bar with progressive disclosure | `npx shadcn@latest add @shadcncraft/top-navigation-3` | [Preview](https://shadcncraft.com/blocks/pro-marketing/top-navigation/top-navigation-3) |
| **Top Navigation 4** | Centered pill navigation with dropdown menu | `npx shadcn@latest add @shadcncraft/top-navigation-4` | [Preview](https://shadcncraft.com/blocks/pro-marketing/top-navigation/top-navigation-4) |
| **Top Navigation 5** | Minimal center-aligned links with inline auth | `npx shadcn@latest add @shadcncraft/top-navigation-5` | [Preview](https://shadcncraft.com/blocks/pro-marketing/top-navigation/top-navigation-5) |
| **Upgrade Modal 1** | Sidebar plan selector | `npx shadcn@latest add @shadcncraft/upgrade-modal-1` | [Preview](https://shadcncraft.com/blocks/pro-marketing/modals/upgrade-modal-1) |

### Application blocks (15)

| Block | What it is | Install | Preview |
|-------|------------|---------|---------|
| **Activity Feed 1** | Filterable timeline with inline context | `npx shadcn@latest add @shadcncraft/activity-feed-1` | [Preview](https://shadcncraft.com/blocks/pro-application/activity-feed/activity-feed-1) |
| **App Shell 1** | Sidebar | `npx shadcn@latest add @shadcncraft/app-shell-1` | [Preview](https://shadcncraft.com/blocks/pro-application/app-shells/app-shell-1) |
| **App Shell Header 1** | App shell header with a page selector, date range presets, filters, and search. | `npx shadcn@latest add @shadcncraft/app-shell-header-1` | [Preview](https://shadcncraft.com/blocks/pro-application/app-shell-headers/app-shell-header-1) |
| **App Shell Header 2** | App shell header with a breadcrumb, faceted filters, and a search field. | `npx shadcn@latest add @shadcncraft/app-shell-header-2` | [Preview](https://shadcncraft.com/blocks/pro-application/app-shell-headers/app-shell-header-2) |
| **File Upload 1** | Drag-and-drop upload with inline progress | `npx shadcn@latest add @shadcncraft/file-upload-1` | [Preview](https://shadcncraft.com/blocks/pro-application/file-uploads/file-upload-1) |
| **Header 1** | Page header with actions and search | `npx shadcn@latest add @shadcncraft/header-1` | [Preview](https://shadcncraft.com/blocks/pro-application/headers/header-1) |
| **Header 3** | Page header with tabs | `npx shadcn@latest add @shadcncraft/header-3` | [Preview](https://shadcncraft.com/blocks/pro-application/headers/header-3) |
| **Modal 1** | Centered dialog modal | `npx shadcn@latest add @shadcncraft/modal-1` | [Preview](https://shadcncraft.com/blocks/pro-application/modals/modal-1) |
| **Modal 3** | Authentication modal | `npx shadcn@latest add @shadcncraft/modal-3` | [Preview](https://shadcncraft.com/blocks/pro-application/modals/modal-3) |
| **Multistep 1** | Split onboarding layout | `npx shadcn@latest add @shadcncraft/multistep-1` | [Preview](https://shadcncraft.com/blocks/pro-application/multistep/multistep-1) |
| **Progress 1** | Horizontal step overview | `npx shadcn@latest add @shadcncraft/progress-1` | [Preview](https://shadcncraft.com/blocks/pro-application/progress/progress-1) |
| **Section Footer 1** | Minimal action-focused footer bar | `npx shadcn@latest add @shadcncraft/section-footer-1` | [Preview](https://shadcncraft.com/blocks/pro-application/section-footers/section-footer-1) |
| **Table 1** | Customer data table | `npx shadcn@latest add @shadcncraft/table-1` | [Preview](https://shadcncraft.com/blocks/pro-application/tables/table-1) |
| **Table 2** | Invoice list | `npx shadcn@latest add @shadcncraft/table-2` | [Preview](https://shadcncraft.com/blocks/pro-application/tables/table-2) |
| **Table 4** | Team members | `npx shadcn@latest add @shadcncraft/table-4` | [Preview](https://shadcncraft.com/blocks/pro-application/tables/table-4) |

### Ecommerce blocks (7)

| Block | What it is | Install | Preview |
|-------|------------|---------|---------|
| **Checkout 1** | Checkout page with shipping, payment and order summary | `npx shadcn@latest add @shadcncraft/checkout-1` | [Preview](https://shadcncraft.com/blocks/pro-ecommerce/checkout/checkout-1) |
| **Product Category 1** | Category navigation grid with immersive hero imagery | `npx shadcn@latest add @shadcncraft/product-category-1` | [Preview](https://shadcncraft.com/blocks/pro-ecommerce/product-category/product-category-1) |
| **Product Details 1** | Product overview with configuration | `npx shadcn@latest add @shadcncraft/product-details-1` | [Preview](https://shadcncraft.com/blocks/pro-ecommerce/product-details/product-details-1) |
| **Product List 1** | Product grid with header & action cards | `npx shadcn@latest add @shadcncraft/product-list-1` | [Preview](https://shadcncraft.com/blocks/pro-ecommerce/product-list/product-list-1) |
| **Product List 2** | Centered header with product grid | `npx shadcn@latest add @shadcncraft/product-list-2` | [Preview](https://shadcncraft.com/blocks/pro-ecommerce/product-list/product-list-2) |
| **Shopping Cart 1** | Overlay with itemized list and checkout | `npx shadcn@latest add @shadcncraft/shopping-cart-1` | [Preview](https://shadcncraft.com/blocks/pro-ecommerce/shopping-cart/shopping-cart-1) |
| **Shopping Cart 2** | Shopping cart page with order summary and promo section | `npx shadcn@latest add @shadcncraft/shopping-cart-2` | [Preview](https://shadcncraft.com/blocks/pro-ecommerce/shopping-cart/shopping-cart-2) |

## Components (28)

| Component | What it is | Install | Preview |
|-------|------------|---------|---------|
| **Activity Feed Item 1** | A flexible feed item for displaying recent activity in a clear, scannable format. | `npx shadcn@latest add @shadcncraft/activity-feed-item-1` | [Preview](https://shadcncraft.com/components/pro-application/activity-feed-item-1) |
| **Avatar Stack** | A compact, visually appealing component for displaying multiple user avatars in an overlapping stack. | `npx shadcn@latest add @shadcncraft/avatar-stack` | [Preview](https://shadcncraft.com/components/pro-marketing/avatar-stack) |
| **Badge** | Displays a badge or a component that looks like a badge. | `npx shadcn@latest add @shadcncraft/badge` | [Preview](https://shadcncraft.com/components/pro-application/badge) |
| **Blog Listing Card 1** | A component that displays a blog listing card in a vertical or horizontal orientation. | `npx shadcn@latest add @shadcncraft/blog-listing-card-1` | [Preview](https://shadcncraft.com/components/pro-marketing/blog-listing-card-1) |
| **Cart Item 1** | A cart line with a thumbnail, title, price and description beside a quantity stepper and an optional Remove button, both disabled while an update is pending. | `npx shadcn@latest add @shadcncraft/cart-item-1` | [Preview](https://shadcncraft.com/components/pro-ecommerce/cart-item-1) |
| **Chip** | A component that combines small text with an icon for quick callouts. | `npx shadcn@latest add @shadcncraft/chip` | [Preview](https://shadcncraft.com/components/pro-marketing/chip) |
| **Data Table Pagination** | A pagination footer for TanStack Table data tables. | `npx shadcn@latest add @shadcncraft/data-table-pagination` | [Preview](https://shadcncraft.com/components/pro-application/data-table-pagination) |
| **Feature Stack** | A component that arranges an icon, header, body text, and CTA in different layout styles. | `npx shadcn@latest add @shadcncraft/feature-stack` | [Preview](https://shadcncraft.com/components/pro-marketing/feature-stack) |
| **Featured Icon** | A component that places an icon inside a styled square or circle frame for extra prominence. | `npx shadcn@latest add @shadcncraft/featured-icon` | [Preview](https://shadcncraft.com/components/pro-marketing/featured-icon) |
| **File Upload Area 1** | A dedicated drop zone for selecting files via drag-and-drop or manual browsing. | `npx shadcn@latest add @shadcncraft/file-upload-area-1` | [Preview](https://shadcncraft.com/components/pro-application/file-upload-area-1) |
| **File Upload Card 1** | A self-contained upload item that shows the status of an individual file during and after upload. | `npx shadcn@latest add @shadcncraft/file-upload-card-1` | [Preview](https://shadcncraft.com/components/pro-application/file-upload-card-1) |
| **Image Zoom** | Image zoom is a component that allows you to zoom in on an image. | `npx shadcn@latest add @shadcncraft/image-zoom` | [Preview](https://shadcncraft.com/components/pro-ecommerce/image-zoom) |
| **Job Listing** | A component that displays open roles in a card format with a badge, title, short body, and feature chips. | `npx shadcn@latest add @shadcncraft/job-listing` | [Preview](https://shadcncraft.com/components/pro-marketing/job-listing) |
| **Marquee** | A smooth, endlessly looping scroller ideal for showcasing logos, testimonials, images, or sponsor lists. | `npx shadcn@latest add @shadcncraft/marquee` | [Preview](https://shadcncraft.com/components/pro-marketing/marquee) |
| **Metric** | A component that displays large stats with a sub-label for context. | `npx shadcn@latest add @shadcncraft/metric` | [Preview](https://shadcncraft.com/components/pro-marketing/metric) |
| **Mobile Navigation Menu** | A Mobile Navigation Menu component that provides expandable menus for small screens. | `npx shadcn@latest add @shadcncraft/mobile-navigation-menu` | [Preview](https://shadcncraft.com/components/pro-marketing/mobile-navigation-menu) |
| **Page Heading** | A component that acts as the text-focused version of a hero banner. | `npx shadcn@latest add @shadcncraft/page-heading` | [Preview](https://shadcncraft.com/components/pro-marketing/page-heading) |
| **Placeholder Logo** | A component that can be replaced with your brand's main logo. | `npx shadcn@latest add @shadcncraft/placeholder-logo` | [Preview](https://shadcncraft.com/components/pro-marketing/placeholder-logo) |
| **Pricing Card 1** | A plan card with an optional Most Popular badge, an icon, a large amount and billing period, a tax note, a feature list with optional tooltips, and a call-to-action you supply. | `npx shadcn@latest add @shadcncraft/pricing-card-1` | [Preview](https://shadcncraft.com/components/pro-marketing/pricing-card-1) |
| **Pricing Table 1** | A three-column current-versus-target plan comparison using native Table primitives. | `npx shadcn@latest add @shadcncraft/pricing-table-1` | [Preview](https://shadcncraft.com/components/pro-marketing/pricing-table-1) |
| **Product Card 1** | A product card with a tall image and optional badge, a star rating, then title, price and description over a full-width add button, aligned left or center. | `npx shadcn@latest add @shadcncraft/product-card-1` | [Preview](https://shadcncraft.com/components/pro-ecommerce/product-card-1) |
| **Product Category Card 1** | A category tile with a photo under a dark gradient overlay and its title and description pinned to the bottom, composed from parts. | `npx shadcn@latest add @shadcncraft/product-category-card-1` | [Preview](https://shadcncraft.com/components/pro-ecommerce/product-category-card-1) |
| **Profile Card** | An extension of the avatar component with more details on the individual. | `npx shadcn@latest add @shadcncraft/profile-card` | [Preview](https://shadcncraft.com/components/pro-marketing/profile-card) |
| **Progress Item 1** | A single step within a progress sequence used to show order, status, and context. | `npx shadcn@latest add @shadcncraft/progress-item-1` | [Preview](https://shadcncraft.com/components/pro-application/progress-item-1) |
| **Section Heading** | A component that standardizes heading typography and spacing. | `npx shadcn@latest add @shadcncraft/section-heading` | [Preview](https://shadcncraft.com/components/pro-marketing/section-heading) |
| **Star Rating** | A component that displays ratings with stars and an optional label. | `npx shadcn@latest add @shadcncraft/star-rating` | [Preview](https://shadcncraft.com/components/pro-marketing/star-rating) |
| **Tagline** | A component that displays a tagline with different variants. | `npx shadcn@latest add @shadcncraft/tagline` | [Preview](https://shadcncraft.com/components/pro-marketing/tagline) |
| **Upgrade Modal Billing 1** | Controlled monthly/yearly billing cards composed from native RadioGroup and Field primitives. | `npx shadcn@latest add @shadcncraft/upgrade-modal-billing-1` | [Preview](https://shadcncraft.com/components/pro-marketing/upgrade-modal-billing-1) |

## Hooks (4)

Small, style-independent hooks the free blocks build on. Install one the same way as any component.

| Hook | What it does | Install |
|------|--------------|---------|
| **use-carousel** | Carousel state and controls from Embla: previous, next, go-to and keyboard handling. | `npx shadcn@latest add @shadcncraft/use-carousel` |
| **use-click-outside** | Calls back when a click lands outside the element, for dismissing popovers, menus and dialogs. | `npx shadcn@latest add @shadcncraft/use-click-outside` |
| **use-file-upload** | Upload state and handlers for a drop zone or file input: previews, drag state and validation against accepted types, size and count. | `npx shadcn@latest add @shadcncraft/use-file-upload` |
| **use-mobile** | Reports whether the viewport is below the mobile breakpoint. | `npx shadcn@latest add @shadcncraft/use-mobile` |

## Free Figma starter file

The [Figma starter file](https://www.figma.com/community/file/1534076420225325960) matches this repo: the same 8 styles as native Figma variables, and all 61 blocks as frames under the same names as the install commands. Design and code stay in step, one to one.

1. Open the file on Figma Community.
2. Click **Open in Figma** — a free account works.
3. Figma copies it into your drafts, so it is yours to edit.

The [Figma plugin](https://www.figma.com/community/plugin/1596974152705664025) handles theme import, export and icon switching for free.

## Browse and install from your editor

The [shadcncraft IDE extension](https://shadcncraft.com/ide-extension) for VS Code and Cursor lists every free block and component with previews, and installs them with one click. Free covers browsing and installs; Pro adds the rest of the library and the paid extension features.

## Free vs Pro

| | Free | Pro Blocks | Pro Blocks + Apps |
| --- | --- | --- | --- |
| Blocks | 61 | 700+ | 700+ |
| Components | 28 | 66 | 66 |
| Hooks | 4 | All | All |
| Styles | All 8 | All 8 | All 8 |
| Radix UI and Base UI | Yes | Yes | Yes |
| IDE extension | Browse and install | Full | Full |
| Figma | Free starter file | Free starter file | Complete Pro Figma bundle |
| Figma plugin | Free features | Free features | Pro features |
| Apps | — | — | 8 complete apps |
| Commercial projects | Unlimited | Unlimited | Unlimited |
| Price | Free | One payment | One payment |

Pro is a one-time purchase with lifetime updates, and you can upgrade from Pro Blocks to Pro Blocks + Apps for the difference. [Compare the bundles](https://shadcncraft.com/pricing).

## License

Free blocks and components can be used in unlimited personal, commercial and client projects, and you can modify them. You cannot redistribute or resell the library itself, republish it as a competing library, or use the files to train AI models.

The Figma starter file is distributed under the Figma Community license. The full terms are on the [license page](https://shadcncraft.com/license).

## Star this repo

If these blocks saved you an afternoon, [star the repo](https://github.com/shadcncraft/shadcncraft-free). It is how other people find the free set, and it is the clearest signal that we should keep adding to it.

Issues and pull requests are welcome for bugs and docs. Feature requests go through [shadcncraft.com](https://shadcncraft.com).

Built with [shadcn/ui](https://ui.shadcn.com) and [Tailwind CSS](https://tailwindcss.com).
