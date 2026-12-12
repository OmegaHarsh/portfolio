"use client"

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { nav, profile } from "@/data/portfolio"
import { ease } from "./reveal"
import { shell } from "./marks"

const links = nav.filter((l) => l.id !== "contact")

function useActiveSection() {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const els = ["top", ...nav.map((l) => l.id)].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id === "top" ? null : e.target.id)
      },
      { rootMargin: "-45% 0px -50% 0px" }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return active
}

export function Nav() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection()
  const reduce = useReducedMotion()
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12))

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.documentElement.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.documentElement.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
          scrolled ? "border-ink/15 bg-ivory/95 backdrop-blur-sm" : "border-transparent bg-transparent"
        )}
      >
        <nav aria-label="Primary" className={cn(shell, "flex h-16 items-center justify-between gap-6")}>
          <a href="#top" className="group flex items-baseline gap-2">
            <span className="size-2.5 self-center bg-cobalt transition-transform duration-500 group-hover:rotate-45" />
            <span className="font-display text-[1.05rem] font-bold tracking-tight [font-stretch:85%]">
              {profile.name}
            </span>
            <span className="annot hidden text-ink/60 sm:inline">/ QA</span>
          </a>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {links.map((l, i) => {
              const isActive = active === l.id
              return (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative flex items-baseline gap-1.5 px-2.5 py-2 text-[0.84rem] transition-colors",
                      isActive ? "text-ink" : "text-ink/65 hover:text-ink"
                    )}
                  >
                    <span className="font-mono text-[0.65rem] text-ink/45 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {l.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-2.5 -bottom-px h-[2px] bg-cobalt"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="group hidden items-center gap-2 bg-ink px-4 py-2.5 text-[0.84rem] font-medium text-ivory transition-colors hover:bg-cobalt sm:inline-flex"
            >
              Get in touch
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="annot flex h-10 items-center gap-2 border border-ink px-3 text-ink lg:hidden"
            >
              Menu
              <span aria-hidden className="flex flex-col gap-[3px]">
                <span className="block h-px w-4 bg-ink" />
                <span className="block h-px w-4 bg-ink" />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[60] flex flex-col bg-ink text-ivory"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease }}
          >
            <div className={cn(shell, "flex h-16 items-center justify-between")}>
              <span className="annot text-ivory/60">Index</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="annot flex h-10 items-center border border-ivory/40 px-3"
                autoFocus
              >
                Close ✕
              </button>
            </div>
            <ul className={cn(shell, "flex flex-1 flex-col justify-center gap-1 pb-16")}>
              {nav.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease }}
                >
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 border-b border-ivory/15 py-2.5"
                  >
                    <span className="font-mono text-xs text-ivory/50 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-4xl font-semibold tracking-tight [font-stretch:80%] transition-colors group-hover:text-mist sm:text-5xl">
                      {l.label}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
