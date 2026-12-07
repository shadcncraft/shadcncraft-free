// The mobile menu trigger's icon: two strokes, the lower one shorter, that fold into a cross
// when the menu opens. It is drawn here instead of taken from the icon library, so it looks
// and moves the same whichever library the project uses.
const stroke =
  "transition-[translate,rotate,stroke-dasharray] duration-300 ease-out motion-reduce:transition-none";

export function MenuToggleIcon({
  open,
  ...props
}: React.ComponentProps<"svg"> & {
  /** Whether the menu is open: the strokes show a cross instead of the two lines. */
  open: boolean;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
      data-state={open ? "open" : "closed"}
      {...props}
    >
      <path
        d="M3 9h18"
        className={`${stroke} origin-[12px_9px] in-data-[state=open]:translate-y-[3px] in-data-[state=open]:rotate-45`}
      />
      {/* The dash shows eleven of the line's eighteen units when closed, and all of it when open. */}
      <path
        d="M3 15h18"
        strokeDasharray={open ? "18 18" : "11 18"}
        className={`${stroke} origin-[12px_15px] in-data-[state=open]:-translate-y-[3px] in-data-[state=open]:-rotate-45`}
      />
    </svg>
  );
}
