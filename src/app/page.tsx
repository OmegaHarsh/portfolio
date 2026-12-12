import { Nav } from "@/components/site/nav"
import { Hero } from "@/components/site/hero"
import { About } from "@/components/site/about"
import { CaseStudy } from "@/components/site/case-study"
import { ClaudeCode } from "@/components/site/claude-code"
import { Expertise } from "@/components/site/expertise"
import { Security } from "@/components/site/security"
import { Toolkit } from "@/components/site/toolkit"
import { Experience } from "@/components/site/experience"
import { Projects } from "@/components/site/projects"
import { Contact, Footer } from "@/components/site/contact"

export default function Home() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-ink focus:px-3 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>
      <Nav />
      <main className="flex-1">
        <Hero />
        <About />
        <CaseStudy />
        <ClaudeCode />
        <Expertise />
        <Security />
        <Toolkit />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
