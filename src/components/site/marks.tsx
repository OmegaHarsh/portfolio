import { cn } from "@/lib/utils"

/** Printer's registration mark. */
export function Crosshair({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5", className)} fill="none" stroke="currentColor">
      <circle cx="12" cy="12" r="5.5" strokeWidth="1" />
      <path d="M12 0v24M0 12h24" strokeWidth="1" />
    </svg>
  )
}

/** Crop marks at the four corners of the parent (which must be positioned). */
export function CropMarks({ className, inset = "-0.75rem" }: { className?: string; inset?: string }) {
  const corner = "absolute size-4"
  const line = "absolute bg-current"
  return (
    <span aria-hidden className={cn("pointer-events-none absolute inset-0 text-ink/45", className)} style={{ margin: inset }}>
      <span className={cn(corner, "top-0 left-0")}>
        <span className={cn(line, "top-0 -left-2 h-px w-3")} />
        <span className={cn(line, "-top-2 left-0 h-3 w-px")} />
      </span>
      <span className={cn(corner, "top-0 right-0")}>
        <span className={cn(line, "top-0 -right-2 h-px w-3")} />
        <span className={cn(line, "-top-2 right-0 h-3 w-px")} />
      </span>
      <span className={cn(corner, "bottom-0 left-0")}>
        <span className={cn(line, "bottom-0 -left-2 h-px w-3")} />
        <span className={cn(line, "-bottom-2 left-0 h-3 w-px")} />
      </span>
      <span className={cn(corner, "right-0 bottom-0")}>
        <span className={cn(line, "-right-2 bottom-0 h-px w-3")} />
        <span className={cn(line, "right-0 -bottom-2 h-3 w-px")} />
      </span>
    </span>
  )
}

/**
 * Section header set like a table-of-contents line:
 * §02  Case study · · · · · · · · · · · CS-01 / AI CHATBOT
 */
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
        "annot flex items-baseline gap-3",
        dark ? "text-ivory/70" : "text-ink/70",
        className
      )}
    >
      <span className="hand text-[1.6rem] leading-none text-signal">§{n}</span>
      <span className={dark ? "text-ivory" : "text-ink"}>{label}</span>
      <span
        aria-hidden
        className={cn(
          "h-px flex-1 translate-y-[-0.2em] bg-[length:6px_1px] bg-repeat-x",
          dark
            ? "bg-[linear-gradient(90deg,rgba(243,238,227,0.35)_1px,transparent_1px)]"
            : "bg-[linear-gradient(90deg,rgba(29,28,26,0.35)_1px,transparent_1px)]"
        )}
      />
      <span className="tabular-nums">{code}</span>
    </div>
  )
}

/** Shared page container: generous margins, 12-column grid. */
export const shell = "mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12"
export const grid = "grid grid-cols-12 gap-x-4 md:gap-x-6"
/** Vertical rhythm for every section: one value, so the page reads as one document. */
export const sectionY = "py-14 md:py-20"
