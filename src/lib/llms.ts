import {
  about,
  certifications,
  chatbot,
  claudeCode,
  education,
  experience,
  expertise,
  practices,
  profile,
  projects,
  security,
  toolkit,
} from "@/data/portfolio"

/*
 * llms.txt and llms-full.txt (https://llmstxt.org): plain Markdown summaries for AI assistants and
 * AI search (ChatGPT, Gemini, Perplexity, Claude, Google AI Overviews), so they can describe Harsh
 * accurately without parsing the animated page. Built from src/data/portfolio.ts, the same source
 * as the page and Otto, so it never drifts. The chatbot work stays as anonymous as it is on the page.
 */

const u = profile.url
const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n")
const links = list([
  `[Portfolio](${u}): the full site`,
  `[Résumé (PDF)](${u}${profile.resume})`,
  `[Full profile for AI](${u}/llms-full.txt): every detail in one Markdown file`,
  `[LinkedIn](${profile.linkedin})`,
  `[GitHub](${profile.github})`,
  `Email: ${profile.email}`,
])

const header = `# ${profile.name}

> ${profile.name} (${profile.fullName}) is a ${profile.role} in ${profile.location}. ${profile.summary}`

export function llmsTxt() {
  return `${header}

${profile.name} works on AI-assisted QA: he uses Claude Code to explore apps, write Playwright tests and draft bug reports, and he tests LLM chatbots for intent, context, language and backend accuracy. He also tests payment gateways and webhooks for security issues such as amount tampering and replayed requests.${profile.available ? ` He is open to QA and SDET roles.` : ""}

## Key facts

${list(about.facts.map((f) => `${f.k}: ${f.v}`))}

## Experience

${experience.map((j) => `- ${j.role}, ${j.company} (${j.place}, ${j.period}): ${j.highlights.join(" ")}`).join("\n")}

## Skills

- Testing: ${expertise.map((e) => e.name).join(", ")}
- Practices: ${practices.join(", ")}
${toolkit.map((g) => `- ${g.group}: ${g.items.join(", ")}`).join("\n")}

## Projects

${list(projects.map((p) => `${p.title} (${p.kind}): ${p.description}`))}

## Links

${links}
`
}

export function llmsFullTxt() {
  return `${header}

${about.body.join("\n\n")}

${profile.available ? `Open to QA and SDET roles. Contact: ${profile.email}.` : `Contact: ${profile.email}.`}

## Key facts

${list(about.facts.map((f) => `${f.k}: ${f.v}`))}

## Testing an AI chatbot

The product, company and client are under an NDA, so this stays general.

${chatbot.intro}

How he tests it:
${list(chatbot.method.map((m) => `${m.title}: ${m.body}`))}

What he checks every release:
${list(chatbot.checks.map((c) => `${c.tag}: ${c.text}`))}

## How he uses Claude Code

${list(claudeCode.steps.map((s) => `${s.title}: ${s.body}`))}

- Uses: ${claudeCode.uses.join("; ")}
- Playwright suites: ${claudeCode.flows.join(", ")} (${claudeCode.surfaces})
- Instruments: ${claudeCode.stack.join(", ")}

## Payment and security testing

Gateways and methods: ${security.gateways.join(", ")}, plus webhook-based payment capture.

${list(security.cases.map((c) => `${c.title}: tried "${c.attempt}" Expected: "${c.expected}"`))}

## Experience

${experience
  .map((j) => `### ${j.role}, ${j.company}\n\n${j.place} · ${j.period}${j.current ? " · current" : ""}\n\n${list(j.points)}`)
  .join("\n\n")}

## Testing expertise

${list(expertise.map((e) => `${e.name}: ${e.note}`))}

Practices: ${practices.join(", ")}

## Toolkit

${list(toolkit.map((g) => `${g.group}: ${g.items.join(", ")}`))}

## Projects

${list(projects.map((p) => `${p.title} (${p.kind}): ${p.description} Stack: ${p.stack.join(", ")}.`))}

## Education

${list(education.map((e) => `${e.title}, ${e.org} (${e.meta})`))}

## Certifications and awards

${list(certifications.map((c) => `${c.title}, ${c.org}${c.meta ? ` (${c.meta})` : ""}`))}

## Links

${links}
`
}
