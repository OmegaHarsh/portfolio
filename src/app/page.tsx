import { Nav } from "@/components/site/nav"
import { Hero } from "@/components/site/hero"
import { About } from "@/components/site/about"
import { CaseStudy } from "@/components/site/case-study"
import { ClaudeCode } from "@/components/site/claude-code"
import { Security } from "@/components/site/security"
import { Experience } from "@/components/site/experience"
import { Skills } from "@/components/site/expertise"
import { Projects } from "@/components/site/projects"
import { Contact, Footer } from "@/components/site/contact"
import { OttoAgent } from "@/components/site/otto-agent"
import { MotionProvider } from "@/components/site/motion-provider"

// Section order follows what a visitor asks, in turn: who is this, what AI work, how, how safely,
// where has he worked, what does he know, what has he built, how do I reach him.
export default function Home() {
  return (
    <MotionProvider>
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
        <Security />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <OttoAgent />
    </MotionProvider>
  )
}
