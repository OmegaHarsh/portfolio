import { cacheLife } from "next/cache"
import { cn } from "@/lib/utils"
import { profile, sectionNo } from "@/data/portfolio"
import { CopyEmail } from "./copy-email"
import { CropMarks, SectionMark, grid, sectionY, shell } from "./marks"
import { Pen } from "./pen"
import { Reveal } from "./reveal"

/** A printed form field: typeset label, hand-filled value in ballpoint blue. */
function Field({ k, children, className }: { k: string; children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "grid grid-cols-[4.75rem_1fr] items-baseline gap-3 border-b border-ink/30 px-4 py-3 sm:grid-cols-[7rem_1fr] sm:px-5",
        className
      )}
    >
      <dt className="annot text-ink/70">{k}</dt>
      <dd className="hand min-w-0 text-[1.45rem] leading-tight text-cobalt">{children}</dd>
    </div>
  )
}

const typed = "font-sans text-base text-ink"

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className={cn("relative", sectionY)}>
      <div className={shell}>
        <SectionMark n={sectionNo("contact")} label="Contact" code="TS-08 / OPEN" />

        <div className={cn(grid, "mt-10 gap-y-16 md:mt-14")}>
          <Reveal className="col-span-12 lg:col-span-6">
            <h2
              id="contact-title"
              className="font-display text-[clamp(3rem,7.4vw,7.5rem)] leading-[0.88] font-extrabold tracking-[-0.028em] [font-stretch:75%]"
            >
              Got something worth testing
              <span className="hand ml-1 inline-block rotate-6 text-[1.25em] leading-none font-bold text-signal">?</span>
            </h2>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-ink/80">
              I&apos;m open to QA and SDET roles. Send me a role, a product or a bug you can&apos;t pin down.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="group relative mt-10 inline-block max-w-full pb-1 font-display text-[clamp(1.25rem,2.6vw,2.4rem)] font-semibold tracking-[-0.02em] break-all [font-stretch:85%]"
            >
              <span className="misreg-group">{profile.email}</span>
              <Pen shape="underline" trigger="hover" className="-bottom-2 left-0 h-4 w-full" />
            </a>
          </Reveal>

          <Reveal className="col-span-12 lg:col-span-5 lg:col-start-8" delay={0.1}>
            <div className="relative">
              <CropMarks />
              <article aria-label="Contact details, formatted as an issue ticket" className="border-2 border-ink bg-ivory">
                <header className="annot flex items-center justify-between border-b-2 border-ink px-4 py-3 sm:px-5">
                  <span className="flex items-center gap-2">
                    <span className="bg-ink px-1.5 py-0.5 text-ivory">HIRE-001</span> New issue
                  </span>
                  <span className="flex items-center gap-1.5 text-ink">
                    <span className="size-2 rounded-full bg-signal" /> Open
                  </span>
                </header>
                <dl>
                  <Field k="Title">Need a QA engineer who tests by hand and by code</Field>
                  <Field k="Type">
                    <span className="flex flex-wrap items-baseline justify-between gap-2">
                      Opportunity
                      <span className="annot inline-flex items-baseline gap-2 text-ink/70">
                        Priority{" "}
                        <span className="hand relative px-1 text-[1.45rem] text-signal">
                          High
                          <Pen shape="circle" delay={0.5} className="-top-1 -left-2 h-[calc(100%+8px)] w-[calc(100%+16px)]" />
                        </span>
                      </span>
                    </span>
                  </Field>
                  <Field k="Assignee">{profile.fullName}</Field>
                  <Field k="Steps">
                    <ol className={cn(typed, "space-y-3")}>
                      <li className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <span className="font-mono text-xs text-ink/70">01</span>
                        <a href={`mailto:${profile.email}`} className="link-draw min-w-0 break-all hover:text-signal">
                          Email me
                        </a>
                        <CopyEmail email={profile.email} className="ml-auto" />
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="font-mono text-xs text-ink/70">02</span>
                        <span>
                          Or find me on{" "}
                          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link-draw [background-size:100%_1px] hover:text-signal">
                            LinkedIn
                          </a>{" "}
                          /{" "}
                          <a href={profile.github} target="_blank" rel="noreferrer" className="link-draw [background-size:100%_1px] hover:text-signal">
                            GitHub
                          </a>
                        </span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="font-mono text-xs text-ink/70">03</span>
                        <a href={profile.resume} download className="link-draw [background-size:100%_1px] hover:text-signal">
                          Attach my résumé (PDF)
                        </a>
                      </li>
                    </ol>
                  </Field>
                  <Field k="Expected" className="border-b-0">
                    A reply from me, and a conversation about quality.
                  </Field>
                </dl>
              </article>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

async function getCurrentYear() {
  "use cache"
  cacheLife("max")
  return new Date().getFullYear()
}

export async function Footer() {
  const year = await getCurrentYear()
  return (
    <footer className="border-t-[3px] border-ink">
      <div className={cn(shell, "relative flex items-end justify-between gap-6 pt-10 pb-4")}>
        {/* The reviewer signs off the proof (decorative; the name is in the copyright line). */}
        <p aria-hidden className="hand -rotate-3 text-[clamp(2.5rem,6vw,4.5rem)] leading-none text-cobalt">
          Harsh Shahu
        </p>
        <p aria-hidden className="annot hidden text-ink/65 sm:block">— end of proof —</p>
      </div>
      <div className={cn(shell, grid, "annot gap-y-4 border-t border-ink pt-6 pb-24 text-ink/75 sm:pb-28")}>
        <p className="col-span-12 md:col-span-4">
          © {year} {profile.fullName}
        </p>
        <p className="col-span-12 md:col-span-5">
          Set in Bricolage Grotesque, Instrument Sans, JetBrains Mono &amp; Caveat. Built with Next.js.
        </p>
        <p className="col-span-12 flex items-center justify-between gap-4 md:col-span-3">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-cobalt" /> Build passing
          </span>
          <a href="#top" className="misreg text-ink">
            Back to top ↑
          </a>
        </p>
      </div>
    </footer>
  )
}
