import { cn } from "@/radix/lib/utils";
import { PlaceholderLogo } from "@/radix/ui/pro-marketing/placeholder-logo";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/radix/ui/table";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export function ComparisonTable1() {
  return (
    <section className="py-(--sc-space-12) lg:py-(--sc-space-20)">
      <div className="mx-auto flex max-w-4xl flex-col gap-(--sc-space-10) px-(--sc-space-5) lg:gap-(--sc-space-12) lg:px-(--sc-space-8)">
        <SectionHeading alignment="center">
          <SectionHeadingTitle>Acme vs Northwind</SectionHeadingTitle>
          <SectionHeadingBody>
            Checked against Northwind&apos;s own pages.
          </SectionHeadingBody>
        </SectionHeading>

        {/* The table container must not clip, or the header cannot stick to the page. */}
        <div className="*:data-[slot=table-container]:overflow-visible">
          <Table className="border-separate border-spacing-0 cn-sc-text-base md:table-fixed max-md:block">
            <caption className="sr-only">Acme compared with Northwind</caption>
            <colgroup className="max-md:hidden">
              <col className="w-[30%]" />
              <col className="w-[35%]" />
              <col className="w-[35%]" />
            </colgroup>

            {/* Set --comparison-table-top to the height of a sticky site header. On small
                screens every answer carries its own name, so the header is for screen readers. */}
            <TableHeader className="top-(--comparison-table-top,0px) z-10 bg-background md:sticky max-md:sr-only">
              <TableRow role="row" className="border-0 hover:bg-transparent">
                <TableHead
                  role="columnheader"
                  scope="col"
                  className="h-auto border-b p-0"
                >
                  <span className="sr-only">Feature</span>
                </TableHead>
                <TableHead
                  role="columnheader"
                  scope="col"
                  className="h-auto border-b px-(--sc-space-6) py-(--sc-space-4) text-start font-normal whitespace-normal text-muted-foreground"
                >
                  Northwind
                </TableHead>
                <TableHead
                  role="columnheader"
                  scope="col"
                  className="h-auto border-b p-0 text-start whitespace-normal"
                >
                  <div className="flex items-center gap-(--sc-space-2) rounded-t-(--sc-radius-card) bg-muted px-(--sc-space-6) py-(--sc-space-4) font-medium">
                    <PlaceholderLogo onlyIcon className="size-5" />
                    Acme
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>

            {groups.map((group, groupIndex) => (
              <TableBody key={group.title} role="rowgroup" className="max-md:block">
                <TableRow
                  role="row"
                  className="border-0 hover:bg-transparent max-md:block"
                >
                  <TableHead
                    role="columnheader"
                    scope="colgroup"
                    className={cn(
                      "h-auto px-0 pt-(--sc-space-9) pb-(--sc-space-2) text-start cn-sc-text-lg font-medium whitespace-normal max-md:block max-md:pt-(--sc-space-8) max-md:pb-(--sc-space-4)",
                      groupIndex === 0 && "max-md:pt-0"
                    )}
                  >
                    {group.title}
                  </TableHead>
                  <TableCell aria-hidden className="p-0 max-md:hidden" />
                  <TableCell aria-hidden className="bg-muted p-0 max-md:hidden" />
                </TableRow>

                {group.rows.map((row, rowIndex) => {
                  const isLast =
                    groupIndex === groups.length - 1 &&
                    rowIndex === group.rows.length - 1;
                  const isLastInGroup = rowIndex === group.rows.length - 1;

                  return (
                    <TableRow
                      key={row.feature}
                      role="row"
                      className={cn(
                        "border-0 hover:bg-transparent max-md:grid max-md:pb-(--sc-space-5)",
                        isLastInGroup && "max-md:pb-0"
                      )}
                    >
                      <TableHead
                        role="rowheader"
                        scope="row"
                        className={cn(
                          "h-auto px-0 text-start align-top font-medium whitespace-normal md:border-b md:py-(--sc-space-6) md:pe-(--sc-space-6) max-md:pb-(--sc-space-2)",
                          isLast && "md:border-b-0"
                        )}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-x-(--sc-space-3) gap-y-(--sc-space-1) md:flex-col md:justify-start">
                          {row.feature}
                          {row.source ? <SourceLink {...row.source} /> : null}
                        </div>
                      </TableHead>
                      <TableCell
                        role="cell"
                        className={cn(
                          "align-top whitespace-normal text-muted-foreground md:border-b md:px-(--sc-space-6) md:py-(--sc-space-6)",
                          answer,
                          "max-md:rounded-t-(--sc-radius) max-md:border-b-0",
                          isLast && "md:border-b-0"
                        )}
                      >
                        <span aria-hidden className="md:hidden">
                          Northwind
                        </span>
                        <ValueCell value={row.them} />
                      </TableCell>
                      <TableCell
                        role="cell"
                        className={cn(
                          "bg-muted align-top whitespace-normal md:border-b md:px-(--sc-space-6) md:py-(--sc-space-6)",
                          answer,
                          "max-md:rounded-b-(--sc-radius)",
                          isLast && "md:rounded-b-(--sc-radius-card) md:border-b-0"
                        )}
                      >
                        <span
                          aria-hidden
                          className="flex items-center gap-(--sc-space-1_5) font-medium md:hidden"
                        >
                          <PlaceholderLogo onlyIcon className="size-4" />
                          Acme
                        </span>
                        <ValueCell value={row.us} />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            ))}
          </Table>
        </div>
      </div>
    </section>
  );
}

/**
 * Small screens: the two answers to a feature stack into one bordered card, each with its
 * product's name beside it, so no answer depends on a header that has scrolled away.
 */
const answer =
  "max-md:grid max-md:grid-cols-[6.5rem_minmax(0,1fr)] max-md:items-start max-md:gap-x-(--sc-space-3) max-md:border max-md:px-(--sc-space-3) max-md:py-(--sc-space-2_5)";

function ValueCell({ value }: { value: ComparisonValue }) {
  if (typeof value === "string") {
    return <span>{value}</span>;
  }

  const included = typeof value === "boolean" ? value : value.included;
  const note = typeof value === "boolean" ? null : value.note;

  return (
    <div className="flex items-start gap-(--sc-space-2) md:gap-(--sc-space-3)">
      {/* The icon sits on the first text line whatever the type scale. */}
      <span className="flex h-[1lh] shrink-0 items-center">
        {included ? (
          <IconPlaceholder
            lucide="Check"
            tabler="IconCheck"
            hugeicons="Tick02Icon"
            phosphor="CheckIcon"
            remixicon="RiCheckLine"
            className="size-4 text-foreground"
            aria-hidden
          />
        ) : (
          <IconPlaceholder
            lucide="X"
            tabler="IconX"
            hugeicons="Cancel01Icon"
            phosphor="XIcon"
            remixicon="RiCloseLine"
            className="size-4 text-muted-foreground"
            aria-hidden
          />
        )}
      </span>
      {note ?? <span className="sr-only">{included ? "Yes" : "No"}</span>}
    </div>
  );
}

function SourceLink({ label, href }: ComparisonSource) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener nofollow"
      aria-label={`Source: ${label}`}
      className="inline-flex items-center gap-(--sc-space-1) rounded-(--sc-radius-inner) cn-sc-text-sm font-normal text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      Source
      <IconPlaceholder
        lucide="ArrowUpRight"
        tabler="IconArrowUpRight"
        hugeicons="ArrowUpRight01Icon"
        phosphor="ArrowUpRightIcon"
        remixicon="RiArrowRightUpLine"
        className="size-3.5 rtl:-scale-x-100"
        aria-hidden
      />
    </a>
  );
}

interface ComparisonSource {
  label: string;
  href: string;
}

/** `true` is a check, `false` a cross, a string is text, and an object pairs the icon with a note. */
type ComparisonValue = boolean | string | { included: boolean; note: string };

interface ComparisonRow {
  feature: string;
  them: ComparisonValue;
  us: ComparisonValue;
  source?: ComparisonSource;
}

interface ComparisonGroup {
  title: string;
  rows: ComparisonRow[];
}

const groups: ComparisonGroup[] = [
  {
    title: "Design",
    rows: [
      {
        feature: "Figma coverage",
        them: { included: false, note: "1 in 5 blocks" },
        us: { included: true, note: "Every block and component" },
        source: { label: "Northwind pricing", href: "#" },
      },
      {
        feature: "Styles",
        them: "2 themes",
        us: "8 styles, light and dark",
        source: { label: "Northwind Figma page", href: "#" },
      },
      {
        feature: "Icon libraries",
        them: "1",
        us: "5, switchable",
      },
    ],
  },
  {
    title: "Code",
    rows: [
      {
        feature: "Install from the CLI",
        them: true,
        us: true,
      },
      {
        feature: "Right-to-left layouts",
        them: false,
        us: true,
        source: { label: "Northwind docs", href: "#" },
      },
      {
        feature: "Full apps",
        them: false,
        us: { included: true, note: "6 apps with routing and data" },
      },
    ],
  },
  {
    title: "Licence",
    rows: [
      {
        feature: "Payment",
        them: "Yearly subscription",
        us: "One-time",
        source: { label: "Northwind pricing", href: "#" },
      },
      {
        feature: "Updates",
        them: "While subscribed",
        us: "Lifetime",
      },
    ],
  },
];
