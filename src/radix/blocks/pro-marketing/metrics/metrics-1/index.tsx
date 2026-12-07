import {
  Metric,
  MetricLabel,
  MetricSubLabel,
} from "@/radix/ui/pro-marketing/metric";

export type Metrics1Item = {
  /** Display value, shown verbatim ("98%", "$1.2M"). */
  value: string;
  label: string;
};

const DEFAULT_METRICS: Metrics1Item[] = [
  {
    value: "12,500+",
    label: "Projects completed",
  },
  {
    value: "38% faster",
    label: "Delivery across teams",
  },
  {
    value: "94%",
    label: "User satisfaction",
  },
  {
    value: "8 zones",
    label: "With active customers",
  },
];

export type Metrics1Props = {
  /** Section id for in-page links. */
  anchor?: string;
  imageSrc?: string;
  imageAlt?: string;
  metrics?: Metrics1Item[];
};

export function Metrics1({
  anchor,
  imageSrc = "https://assets.shadcncraft.com/registry/map.svg",
  imageAlt = "Map",
  metrics = DEFAULT_METRICS,
}: Metrics1Props) {
  return (
    <section id={anchor} className="py-(--sc-space-6) lg:py-(--sc-space-20)">
      <div className="mx-auto flex max-w-7xl flex-col gap-(--sc-space-5) px-(--sc-space-5) lg:gap-(--sc-space-9) lg:px-(--sc-space-8)">
        {/* Map Image */}
        <div className="pointer-events-auto relative aspect-21/9 h-auto w-full overflow-hidden mask-y-from-60%">
          <img src={imageSrc} className="size-full object-cover" alt={imageAlt} />
        </div>

        {/* Metrics */}
        <div className="grid gap-(--sc-space-5) md:grid-cols-2 lg:grid-cols-4 lg:gap-(--sc-space-9)">
          {metrics.map((metric, index) => (
            <Metric key={index}>
              <MetricLabel>{metric.value}</MetricLabel>
              <MetricSubLabel>{metric.label}</MetricSubLabel>
            </Metric>
          ))}
        </div>
      </div>
    </section>
  );
}
