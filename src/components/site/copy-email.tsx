"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export function CopyEmail({ email, className }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(t)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "annot inline-flex h-8 min-w-[5.5rem] items-center justify-center gap-1.5 border px-2.5 transition-colors duration-200",
        copied
          ? "border-cobalt bg-cobalt text-ivory"
          : "border-ink text-ink hover:bg-ink hover:text-ivory",
        className
      )}
    >
      <span aria-live="polite">{copied ? "Copied ✓" : "Copy"}</span>
    </button>
  )
}
