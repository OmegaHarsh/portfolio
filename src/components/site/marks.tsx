import { cn } from "@/lib/utils"

/** Printer's registration mark: the site's recurring ornament. */
export function Crosshair({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5", className)} fill="none" stroke="currentColor">
      <circle cx="12" cy="12" r="5.5" strokeWidth="1" />
      <path d="M12 0v24M0 12h24" strokeWidth="1" />
    </svg>
  )
}

/** Consistent section marker: § number, rule, label and a test-suite style code. */
export function SectionMark({
  n,
  label,
  code,
  dark = false,
  className,
}: {
  n: string
  label: string
  code: string
  dark?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        "annot flex items-center gap-3 border-t pt-3",
        dark ? "border-ivory/25 text-ivory/70" : "border-ink text-ink/70",
        className
      )}
    >
      <span className={dark ? "text-ivory" : "text-ink"}>§{n}</span>
      <span>{label}</span>
      <span className="ml-auto tabular-nums">{code}</span>
    </div>
  )
}

/** Shared page container: generous margins, 12-column grid. */
export const shell = "mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12"
export const grid = "grid grid-cols-12 gap-x-4 md:gap-x-6"
