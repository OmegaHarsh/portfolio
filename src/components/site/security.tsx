"use client"

import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"
import { security } from "@/data/portfolio"
import { SectionMark, grid, shell } from "./marks"
import { Reveal } from "./reveal"

function Stamp() {
  const reduce = useReducedMotion()
  return (
    <motion.span
      aria-hidden
      className="annot pointer-events-none absolute top-5 right-4 border-2 border-signal px-2 py-1 font-bold text-signal sm:right-6"
      initial={reduce ? { rotate: -7 } : { opacity: 0, scale: 1.6, rotate: -14 }}
      whileInView={{ opacity: 1, scale: 1, rotate: -7 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.35, delay: 0.35, ease: [0.5, 0, 0.75, 0] }}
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
      className="relative bg-ink py-24 text-ivory selection:bg-signal md:py-36"
    >
      <div className={shell}>
        <SectionMark n="05" label="Security testing" code="TS-05 / PAYMENTS" dark />

        <div className={cn(grid, "mt-10 gap-y-14 md:mt-14")}>
          <div className="col-span-12 lg:col-span-5">
            <Reveal className="lg:sticky lg:top-28">
              <h2
                id="security-title"
                className="font-display text-[clamp(2.6rem,5.6vw,5.5rem)] leading-[0.9] font-bold tracking-[-0.035em] [font-stretch:76%]"
              >
                Payments are where bugs cost <span className="text-signal">money</span>.
              </h2>
              <p className="mt-7 max-w-md leading-relaxed text-ivory/75 md:text-lg">
                I test payment gateway integrations and webhook-based payment capture, including the cases an attacker
                would try. In these tests, the attack has to fail.
              </p>

              <div className="mt-10">
                <p className="annot border-b border-ivory/25 pb-3 text-ivory/60">Gateways &amp; methods tested</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {security.gateways.map((g) => (
                    <li
                      key={g}
                      className="border border-ivory/30 px-3 py-1.5 text-sm transition-colors hover:border-ivory hover:bg-ivory hover:text-ink"
                    >
                      {g}
                    </li>
                  ))}
                  <li className="border border-dashed border-ivory/30 px-3 py-1.5 text-sm text-ivory/70">
                    + webhook capture
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>

          <ol className="col-span-12 space-y-5 lg:col-span-6 lg:col-start-7">
            {security.cases.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 0.08}>
                <article className="group relative overflow-hidden border border-ivory/25 p-5 pt-5 transition-colors duration-300 hover:border-ivory/60 sm:p-7">
                  <span
                    aria-hidden
                    className="absolute inset-y-0 left-0 w-1 origin-top scale-y-[0.25] bg-signal transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
                  />
                  <p className="annot text-ivory/55">
                    SEC-{String(i + 1).padStart(2, "0")} · Attack case
                  </p>
                  <Stamp />
                  <h3 className="mt-4 pr-24 font-display text-3xl leading-none font-semibold tracking-[-0.025em] [font-stretch:82%] sm:text-4xl">
                    {c.title}
                  </h3>
                  <dl className="mt-6 grid gap-4 border-t border-ivory/15 pt-5 sm:grid-cols-2 sm:gap-6">
                    <div>
                      <dt className="annot text-signal">Attempt</dt>
                      <dd className="mt-1.5 leading-relaxed text-ivory/85">{c.attempt}</dd>
                    </div>
                    <div>
                      <dt className="annot text-mist">Expected</dt>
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
