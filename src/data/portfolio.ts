// All site content lives here. Edit this file to update the portfolio.
// The page shows the short versions (lede, highlights, method names). The long ones stay here on purpose:
// Otto, the chat agent, answers from everything in this file.
// Facts come from the résumé (public/Harsh_Shahu_Resume_QA.pdf) and my own QA work. Keep it that way.
// The chatbot case study is under an NDA: no product, company, client, ticket or customer details.

export const profile = {
  // The live address: canonical URL, sitemap, robots, social card and structured data all come from this.
  url: "https://harshshahu.online",
  name: "Harsh Shahu",
  fullName: "Harsh Anil Shahu",
  role: "Software QA Engineer",
  // What search engines show: the name first, then what I do and where.
  seoTitle: "Harsh Shahu · Software QA Engineer in Pune | AI-Assisted Testing",
  seoDescription:
    "Harsh Shahu: software QA engineer in Pune, India. Testing web apps and AI chatbots with Claude Code, Playwright automation and payment security testing.",
  tagline: "I break software on purpose, so your users never do.",
  summary:
    "QA engineer who tests with Claude Code every day, and tests AI products too: right now, a Claude-powered WhatsApp assistant that real customers talk to.",
  location: "Pune, India",
  coordinates: "18.52° N · 73.86° E",
  email: "connect.harshshahu@gmail.com",
  linkedin: "https://linkedin.com/in/harshop",
  linkedinLabel: "in/harshop",
  github: "https://github.com/OmegaHarsh",
  githubLabel: "OmegaHarsh",
  resume: "/Harsh_Shahu_Resume_QA.pdf",
  available: true,
}

// Every section, in page order. The § number of each section is its position here (About = 01).
export const nav = [
  { id: "about", label: "About" },
  { id: "chatbot", label: "AI chatbot" },
  { id: "claude-code", label: "Claude Code" },
  { id: "security", label: "Payments" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
]

/** "02" for the second section, etc. Keeps § marks and nav numbers in step. */
export const sectionNo = (id: string) => String(nav.findIndex((l) => l.id === id) + 1).padStart(2, "0")

export const about = {
  // What the page shows. `body` below is the long version, kept for Otto.
  lede: "At Abmiro Solutions I test with Claude Code every day. My main test subject is an LLM: a WhatsApp assistant that real customers talk to.",
  statement: [
    { text: "I test software " },
    { text: "with AI", accent: true },
    { text: ", and I test software that " },
    { text: "is AI", accent: true },
    { text: "." },
  ],
  body: [
    "At Abmiro Solutions I work with Claude Code every day. It explores apps, drafts Playwright tests, drives the browser and writes up evidence. I decide what is a bug and what is ready to ship.",
    "My biggest test subject right now is an LLM: a Claude-powered WhatsApp assistant that real customers talk to. Testing it means checking language, context and judgement, not just buttons. Before this I did manual QA at SmartKargo with TestRail, Postman and JIRA.",
  ],
  facts: [
    // `show`: on the page. The rest is for Otto.
    { k: "Currently", v: "Product Quality & Support Analyst, Abmiro Solutions", show: true },
    { k: "Previously", v: "Manual QA Intern, SmartKargo", show: true },
    { k: "Based in", v: "Pune, Maharashtra, India", show: true },
    { k: "Education", v: "B.E. Computer Science, 2025", show: true },
    { k: "Focus", v: "AI-assisted QA · LLM chatbot testing" },
    { k: "Code", v: "Java, C++" },
    { k: "Speaks", v: "English, Hindi, Marathi" },
  ],
}

export const expertise = [
  {
    name: "Conversational AI",
    note: "LLM chatbots: intent, multi-turn context, confirmations, multilingual input and what the bot must never say.",
  },
  {
    name: "Functional",
    note: "Every feature checked case by case against what it is supposed to do.",
  },
  {
    name: "Regression",
    note: "Re-running existing flows after each change, so a fix never breaks what already worked.",
  },
  {
    name: "Smoke & Sanity",
    note: "Fast checks that a build is stable enough to test, and that a fix really fixed it.",
  },
  {
    name: "Exploratory",
    note: "Unscripted sessions to find the bugs nobody wrote a test case for.",
  },
  {
    name: "End-to-End",
    note: "Whole user journeys, from signup to checkout, across admin panel and customer web app.",
  },
  {
    name: "Negative",
    note: "Wrong inputs, broken states and hostile requests, to make sure the app fails safely.",
  },
  {
    name: "API",
    note: "REST endpoints in Postman: request and response data, and status codes.",
  },
  {
    name: "Issue Replication",
    note: "Reproducing live issues, then writing bug reports with repro steps and evidence.",
  },
]

export const practices = ["Test case design", "Bug reporting", "STLC", "SDLC", "Agile / Scrum"]

export const claudeCode = {
  steps: [
    {
      title: "Explore",
      body: "Maps the app or bot, so I test the riskiest paths first.",
    },
    {
      title: "Generate",
      body: "Drafts Playwright tests and test chats. I refine them.",
    },
    {
      title: "Drive",
      body: "Runs long sessions in real browsers, WhatsApp Web included.",
    },
    {
      title: "Evidence",
      body: "Keeps screenshots, network calls and logs. I check every result.",
    },
  ],
  uses: [
    "Exploring apps and bot architecture",
    "Writing Playwright tests",
    "Driving WhatsApp Web test chats",
    "Reading and filing Jira tickets",
    "Drafting bug and retest reports",
    "Retesting fixes against the original report",
  ],
  flows: ["Signup", "Login", "Product search", "Cart", "Address management", "Checkout"],
  surfaces: "Admin panel + customer web app",
  stack: [
    "Claude Code",
    "Claude in Chrome",
    "Jira connector (MCP)",
    "Playwright",
    "GitHub Copilot",
    "Selenium WebDriver",
    "JUnit · Vitest",
    "Jenkins · GitHub Actions",
  ],
}

// Case study: covered by an NDA, so it stays general. It describes how I test,
// never the product's features, its behaviour or any results.
export const chatbot = {
  intro:
    "A WhatsApp AI assistant that real customers talk to. Every reply has to be right, not just sound right.",
  method: [
    {
      title: "Converse",
      body: "Real messages, written the way customers write.",
    },
    {
      title: "Verify",
      body: "Every claimed action checked against the backend.",
    },
    {
      title: "Report",
      body: "Jira tickets with exact messages and evidence.",
    },
    {
      title: "Retest",
      body: "Fixes retested with the original wording.",
    },
  ],
  checks: [
    { tag: "Intent", text: "Does it understand what the customer actually meant?" },
    { tag: "Confirmation", text: "Is every change confirmed before it is saved?" },
    { tag: "Truth", text: "When it says “Done”, did anything really change?" },
    { tag: "Load", text: "Does it hold up when customers type fast?" },
    { tag: "Privacy", text: "Does anything internal ever reach the customer?" },
  ],
}

export const security = {
  gateways: ["Razorpay", "Stripe", "UPI", "Bank transfer", "Cash"],
  cases: [
    {
      title: "Amount tampering",
      attempt: "Edit the amount between client and server.",
      expected: "Rejected. The server never trusts the client's amount.",
    },
    {
      title: "Invalid webhook signature",
      attempt: "Send a webhook with a forged or missing signature.",
      expected: "Rejected. Order unchanged.",
    },
    {
      title: "Replayed request",
      attempt: "Resend a webhook that was valid once.",
      expected: "Ignored. Captured exactly once.",
    },
  ],
}

export const toolkit = [
  {
    group: "AI-assisted QA",
    items: ["Claude Code", "Claude in Chrome", "Jira connector (MCP)", "GitHub Copilot", "LLM chatbot testing"],
  },
  {
    group: "Automation",
    items: ["Playwright", "Selenium WebDriver", "JUnit", "Vitest", "Jenkins", "GitHub Actions"],
  },
  {
    group: "API & Payments",
    items: ["REST APIs", "Postman", "Webhooks", "Razorpay", "Stripe", "UPI"],
  },
  {
    group: "Test management",
    items: ["JIRA", "TestRail", "Git", "GitHub", "MS Excel"],
  },
]

export const experience = [
  {
    role: "Product Quality & Support Analyst",
    company: "Abmiro Solutions",
    place: "Pune",
    period: "Sep 2026 – Present",
    year: "2026",
    current: true,
    // On the page. `points` is the full list, kept for Otto and matching the résumé.
    highlights: [
      "Test a Claude-powered WhatsApp assistant, checking every reply against the backend.",
      "Use Claude Code daily to drive test sessions, write Playwright tests and draft bug reports.",
      "Test payment gateways and webhooks, including tampering and replay attacks.",
    ],
    points: [
      "Test a Claude-powered WhatsApp assistant used by real customers, checking every reply against the backend rather than trusting what the bot says.",
      "Stress-test it with rapid message bursts and difficult input, and track each issue in Jira from report to retest.",
      "Use Claude Code daily, with Claude in Chrome and a Jira connector, to drive test sessions, write Playwright tests, and draft bug and retest reports with evidence.",
      "Automated key e-commerce flows in Playwright across the admin panel and customer web app: signup, login, product search, cart, address management and checkout.",
      "Test payment gateway integrations (Razorpay, Stripe, UPI, bank transfer, cash) and webhook-based payment capture, including amount tampering, invalid webhook signatures and replayed requests.",
      "Replicate live issues and run regression, sanity and smoke testing; write bug reports with repro steps and evidence for the Customer Success team.",
    ],
  },
  {
    role: "Manual QA Intern",
    company: "SmartKargo",
    place: "Remote",
    period: "Nov 2025 – Jun 2026",
    year: "2025",
    current: false,
    highlights: [
      "Functional and regression testing of cargo modules, with test cases in TestRail.",
      "API testing in Postman; defects tracked in JIRA through Agile sprints.",
    ],
    points: [
      "Tested cargo management modules (functional and regression); designed and executed test cases in TestRail.",
      "Ran API tests in Postman, validating request and response data and status codes.",
      "Logged and tracked defects in JIRA and worked with developers to verify fixes within Agile sprints.",
    ],
  },
  {
    role: "Java Intern",
    company: "The Kiran Academy",
    place: "Pune",
    period: "Jun 2024 – Jul 2024",
    year: "2024",
    current: false,
    highlights: ["Built a Student Registration System in Java with JDBC and MySQL."],
    points: ["Built a Student Registration System in Java with JDBC/MySQL database integration and backend logic."],
  },
]

export type ProjectArt = "rivals" | "records" | "route"

export const projects: {
  title: string
  kind: string
  description: string
  stack: string[]
  art: ProjectArt
  // Optional: a live demo and/or source link. Rendered only when present.
  links?: { label: string; href: string }[]
}[] = [
  {
    title: "Goal Rivals",
    kind: "Personal product",
    description:
      "Friends compete on personal goals and approve each other's progress. Built with AI-assisted development, tested with Vitest and Playwright in CI.",
    stack: ["Next.js", "TypeScript", "Supabase", "Vercel", "Vitest", "Playwright", "GitHub Actions"],
    art: "rivals",
  },
  {
    title: "Employee Registration System",
    kind: "REST API",
    description: "A REST API application for employee records, built with Spring Boot, Hibernate and MySQL.",
    stack: ["Spring Boot", "Hibernate", "MySQL"],
    art: "records",
  },
  {
    title: "Bus Tracking System",
    kind: "Web app",
    description: "A real-time GPS bus tracking web app with map integration.",
    stack: ["Flask", "MySQL", "Maps"],
    art: "route",
  },
]

export const education = [
  { title: "B.E. in Computer Science", org: "Mauli Group of Institutions, Shegaon", meta: "2025 · 80%" },
  { title: "Diploma in Computer Science", org: "Maharashtra State Board", meta: "2022 · 84%" },
]

export const certifications = [
  { title: "Java Full Stack Developer Certification", org: "Symbiosis / Capgemini", meta: "Sep–Dec 2024" },
  { title: "Python Full Stack Developer Course", org: "EduSkills Foundation", meta: "Jan–Mar 2025" },
  { title: "Android Developer Virtual Internship", org: "Google", meta: "" },
  { title: "3rd Place, College Hackathon", org: "100+ participants", meta: "2024" },
]

// The hero "test lab" is a simulation. Rows are generic kinds of checks I run on AI chat; the run itself is illustrative.
export const labAreas = ["Intent", "Context", "Yes / No", "Language", "Load", "Privacy", "Billing", "Backend"]
