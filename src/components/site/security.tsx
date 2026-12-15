"use client"

import { motion } from "motion/react"
import { useReducedMotion } from "./use-reduced-motion"
import { cn } from "@/lib/utils"
import { security, sectionNo } from "@/data/portfolio"
import { SectionMark, grid, sectionY, shell } from "./marks"
import { Reveal } from "./reveal"

/** A red rubber stamp that lands when the report scrolls into view. */
function Stamp() {
  const reduce = useReducedMotion()
  return (
    <motion.span
      aria-hidden
      className="annot pointer-events-none inline-block shrink-0 border-[3px] border-double border-signal px-2.5 py-1 text-[0.8rem] font-bold text-signal"
      initial={reduce ? { rotate: -6 } : { opacity: 0, scale: 1.7, rotate: -16 }}
      whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.25, delay: 0.15, ease: [0.5, 0, 0.75, 0] }}
    >
      Must fail
    </motion.span>
  )
}

export function Security() {
  return (
    <section
      id="security"
      aria-labelledby="security-title"
      // the only dark spread: ivory type on ink, with a brighter red pen for contrast on dark
      className={cn("relative overflow-x-clip bg-ink text-ivory [--signal:#ff5a3c]", sectionY)}
    >
      <div className={shell}>
        <SectionMark n={sectionNo("security")} label="Payment security" code="TS-04 / PAYMENTS" dark />

        <div className={cn(grid, "mt-10 gap-y-14 md:mt-14")}>
          <div className="col-span-12 lg:col-span-5">
            <Reveal className="lg:sticky lg:top-28">
              <h2
                id="security-title"
                className="font-display text-[clamp(2.6rem,5.6vw,5.5rem)] leading-[0.9] font-bold tracking-[-0.035em] [font-stretch:76%]"
              >
                Payments are where bugs cost{" "}
                <span className="text-signal">money</span>.
              </h2>
              <p className="mt-7 max-w-md leading-relaxed text-ivory/80 md:text-lg">
                Gateways and webhook payment capture, including what an attacker would try. The attack has to fail.
              </p>

              <div className="mt-10">
                <p className="annot border-b border-ivory/25 pb-3 text-ivory/70">Gateways &amp; methods tested</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {security.gateways.map((g) => (
                    <li
                      key={g}
                      className="border border-ivory/30 px-3 py-1.5 text-sm transition-colors hover:border-ivory hover:bg-ivory hover:text-ink"
                    >
                      {g}
                    </li>
                  ))}
                  <li className="border border-dashed border-ivory/30 px-3 py-1.5 text-sm text-ivory/80">
                    + webhook capture
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Incident reports: typed, ruled, stamped. Hovering one strikes the attack through. */}
          <ol className="col-span-12 border-t-2 border-ivory lg:col-span-6 lg:col-start-7">
            {security.cases.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 0.08}>
                <article className="group relative border-b border-ivory/20 py-6">
                  <div className="flex flex-wrap-reverse items-start justify-between gap-x-4 gap-y-3">
                    <div className="min-w-0">
                      <p className="annot text-ivory/70">
                        SEC-{String(i + 1).padStart(2, "0")} · Attack case
                      </p>
                      <h3 className="mt-3 font-display text-3xl leading-none font-semibold tracking-[-0.025em] [font-stretch:82%] sm:text-4xl">
                        {c.title}
                      </h3>
                    </div>
                    <Stamp />
                  </div>
                  <dl className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-8">
                    <div>
                      <dt className="annot text-signal">Attempt</dt>
                      <dd className="mt-1.5 leading-relaxed text-ivory/85 decoration-signal decoration-2 transition-[color] duration-300 group-hover:text-ivory/70 group-hover:line-through">
                        {c.attempt}
                      </dd>
                    </div>
                    <div>
                      <dt className="annot text-ivory/70">Expected</dt>
                      <dd className="mt-1.5 leading-relaxed text-ivory/85">{c.expected}</dd>
                    </div>
                  </dl>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
