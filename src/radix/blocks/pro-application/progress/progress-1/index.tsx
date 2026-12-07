import {
  ProgressItem,
  ProgressItemContent,
  ProgressItemDescription,
  ProgressItemHeader,
  ProgressItemIndicator,
  ProgressItemSeparator,
  ProgressItemTitle,
} from "@/radix/components/pro-application/progress-item/progress-item-1";

export type Progress1Step = { title: string; description?: string };

export type Progress1Props = {
  /** One numbered step per item, in order. */
  steps?: Progress1Step[];
};

const DEFAULT_STEPS: Progress1Step[] = [
  {
    title: "Account Setup",
    description: "Create your profile and set up basic information to get started.",
  },
  {
    title: "Verify Identity",
    description: "Upload a valid ID and complete verification.",
  },
  {
    title: "Choose Plan",
    description: "Select the subscription plan that best fits your needs and budget.",
  },
  {
    title: "Start Using",
    description: "Begin exploring features and customize your experience.",
  },
];

export function Progress1({ steps = DEFAULT_STEPS }: Progress1Props) {
  return (
    <div className="flex gap-(--sc-space-1)">
      {steps.map((step, index) => (
        <ProgressItem key={index}>
          <ProgressItemHeader>
            <ProgressItemIndicator>{index + 1}</ProgressItemIndicator>
            <ProgressItemSeparator />
          </ProgressItemHeader>

          <ProgressItemContent>
            <ProgressItemTitle>{step.title}</ProgressItemTitle>
            {step.description && (
              <ProgressItemDescription>{step.description}</ProgressItemDescription>
            )}
          </ProgressItemContent>
        </ProgressItem>
      ))}
    </div>
  );
}
