"use client"

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react"
import { useReducedMotion } from "./use-reduced-motion"
import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { nav, profile, sectionNo } from "@/data/portfolio"
import { ease } from "./reveal"
import { shell } from "./marks"
import { Pen } from "./pen"

// About sits directly under the hero and Contact has its own button, so the bar lists the sections between them.
const links = nav.filter((l) => l.id !== "about" && l.id !== "contact")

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
  const { scrollY, scrollYProgress } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection()
  const reduce = useReducedMotion()
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12))

  // Modal menu: Escape closes, Tab stays inside, focus returns to the Menu button afterwards.
  useEffect(() => {
    if (!open) {
      if (wasOpen.current) toggleRef.current?.focus({ preventScroll: true })
      wasOpen.current = false
      return
    }
    wasOpen.current = true
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setOpen(false)
      if (e.key !== "Tab" || !menuRef.current) return
      const items = menuRef.current.querySelectorAll<HTMLElement>("a[href], button")
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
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
          "fixed inset-x-0 top-0 z-50 border-b text-ink transition-[background-color,border-color] duration-300",
          scrolled ? "border-ink bg-ivory" : "border-transparent bg-transparent"
        )}
      >
        {/* Reading progress: a red-pen rule along the bottom of the bar */}
        <motion.span
          aria-hidden
          className="absolute inset-x-0 -bottom-[2px] h-[2px] origin-left bg-signal"
          style={{ scaleX: scrollYProgress }}
        />
        <nav aria-label="Primary" className={cn(shell, "flex h-16 items-center justify-between gap-6")}>
          <a href="#top" className="group flex items-baseline gap-2">
            <span className="size-2.5 self-center rounded-full bg-signal transition-transform duration-500 group-hover:scale-125" />
            <span className="misreg font-display text-[1.05rem] font-bold tracking-tight [font-stretch:85%]">
              {profile.name}
            </span>
            <span className="hand hidden text-lg text-signal sm:inline">/ QA</span>
          </a>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {links.map((l) => {
              const isActive = active === l.id
              return (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative flex items-baseline gap-1.5 px-2.5 py-2 text-[0.84rem] transition-colors",
                      isActive ? "text-ink" : "text-ink/70 hover:text-ink"
                    )}
                  >
                    <span className={cn("font-mono text-[0.65rem] tabular-nums transition-colors", isActive ? "text-signal" : "text-ink/65")}>
                      {sectionNo(l.id)}
                    </span>
                    <span className="relative">
                      {l.label}
                      {/* The reviewer underlines where you are; it travels between items. */}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="pointer-events-none absolute inset-x-0 -bottom-[7px] h-[7px]"
                          transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        >
                          <Pen shape="underline" trigger="static" className="inset-0 size-full" />
                        </motion.span>
                      )}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="group hidden items-center gap-2 bg-ink px-4 py-2.5 text-[0.84rem] font-medium text-ivory transition-[box-shadow,transform] duration-300 hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[4px_4px_0_0_var(--signal)] sm:inline-flex"
            >
              Get in touch
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </a>
            <button
              ref={toggleRef}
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
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="blueline fixed inset-0 z-[60] flex flex-col bg-ivory text-ink"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease }}
          >
            <div className={cn(shell, "flex h-16 items-center justify-between")}>
              <span className="hand text-2xl text-signal">Index</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="annot flex h-10 items-center border border-ink px-3"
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
                    className="group relative flex items-baseline gap-4 border-b border-ink/20 py-2.5"
                  >
                    <span className="font-mono text-xs text-ink/65 tabular-nums">
                      {sectionNo(l.id)}
                    </span>
                    <span className="relative font-display text-4xl font-semibold tracking-tight [font-stretch:80%] sm:text-5xl">
                      {l.label}
                      <Pen shape="underline" trigger="hover" className="-bottom-[0.2em] left-0 h-[0.35em] w-full" />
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
