"use client"

import { AnimatePresence, motion } from "motion/react"
import { useReducedMotion } from "./use-reduced-motion"
import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { profile } from "@/data/portfolio"
import { ease } from "./reveal"

type Msg = { role: "user" | "model"; text: string; resume?: boolean }

// The server's model writes this token when someone asks for the résumé; we turn it into a real download.
const RESUME_TOKEN = "[[RESUME]]"
const ASKS_FOR_RESUME = /\b(r[eé]sum[eé]s?|cv|curriculum vitae)\b/i
const RESUME_FILE = profile.resume.split("/").pop() || "resume.pdf"

/** Hide the token (and a half-received token at the end of a streaming reply). */
function clean(text: string) {
  return text
    .split(RESUME_TOKEN)
    .join("")
    .replace(/\[\[?[A-Z]*\]?$/, "")
    .replace(/\s+([.,:;!?])/g, "$1")
    .replace(/[:,;]\s*$/, ".")
    .trimEnd()
}

function downloadResume() {
  const a = document.createElement("a")
  a.href = profile.resume
  a.download = RESUME_FILE
  document.body.appendChild(a)
  a.click()
  a.remove()
}

// The first-visit nudge: once per browser session, after the page has settled, then it fades by itself.
const HINT_KEY = "otto-hint-seen"
const HINT_DELAY_MS = 2600
const HINT_SHOW_MS = 7000

/** Opens Otto from anywhere on the page, optionally asking a question straight away. */
const OPEN_EVENT = "otto:open"

export function AskOtto({ question, children = "ask Otto" }: { question?: string; children?: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: question }))}
      className="link-draw cursor-pointer text-ink [font:inherit] [letter-spacing:inherit] [text-transform:inherit]"
    >
      {children}
    </button>
  )
}

const SUGGESTIONS = [
  "What does Harsh test?",
  "How does he use Claude Code?",
  "Is he open to new roles?",
  "Can I get his résumé?",
]

/**
 * Otto: a small chat agent that answers questions about Harsh, backed by /api/agent (Gemini, server-side).
 * The name is a palindrome: it reads the same both ways, like a test that passes every time.
 */
export function OttoAgent() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const abortRef = useRef<AbortController | null>(null)
  const [hint, setHint] = useState(false)

  useEffect(() => {
    let seen = false
    try {
      seen = sessionStorage.getItem(HINT_KEY) === "1"
    } catch {}
    if (seen) return
    let hide: ReturnType<typeof setTimeout> | undefined
    const show = setTimeout(() => {
      setHint(true)
      try {
        sessionStorage.setItem(HINT_KEY, "1")
      } catch {}
      hide = setTimeout(() => setHint(false), HINT_SHOW_MS)
    }, HINT_DELAY_MS)
    return () => {
      clearTimeout(show)
      clearTimeout(hide)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages, busy])

  useEffect(() => () => abortRef.current?.abort(), [])

  // Other sections can open Otto (see AskOtto). The latest ask() is kept in a ref so the listener stays stable.
  const askRef = useRef<(q: string) => void>(() => {})
  useEffect(() => {
    const onOpen = (e: Event) => {
      setHint(false)
      setOpen(true)
      const q = (e as CustomEvent<string | undefined>).detail
      if (q) askRef.current(q)
    }
    window.addEventListener(OPEN_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_EVENT, onOpen)
  }, [])

  async function ask(question: string) {
    const q = question.trim()
    if (!q || busy) return
    setError(null)
    setInput("")
    const history: Msg[] = [...messages, { role: "user", text: q }]
    setMessages([...history, { role: "model", text: "" }])
    setBusy(true)

    const ctrl = new AbortController()
    abortRef.current = ctrl
    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: ctrl.signal,
      })
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error || "Otto couldn't answer just now.")
      }
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let text = ""
      for (;;) {
        const { value, done } = await reader.read()
        if (done) break
        text += decoder.decode(value, { stream: true })
        setMessages([...history, { role: "model", text }])
      }
      if (!clean(text)) throw new Error("Otto came back empty. Try asking another way.")
      // Résumé requests: offer the file in the reply and start the download once.
      if (text.includes(RESUME_TOKEN) || ASKS_FOR_RESUME.test(q)) {
        setMessages([...history, { role: "model", text, resume: true }])
        downloadResume()
      }
    } catch (err) {
      if ((err as Error).name === "AbortError") return
      setMessages(history)
      setError((err as Error).message)
    } finally {
      setBusy(false)
      inputRef.current?.focus()
    }
  }

  useEffect(() => {
    askRef.current = ask
  })

  return (
    <>
      {/* The tab in the margin */}
      <motion.button
        ref={toggleRef}
        type="button"
        onClick={() => {
          setHint(false)
          setOpen((o) => !o)
        }}
        aria-expanded={open}
        aria-controls="otto-agent"
        className="group fixed right-3 bottom-3 z-[55] flex items-center gap-2 border-2 border-ink bg-ivory px-3 py-1.5 shadow-[3px_3px_0_0_var(--signal)] sm:px-4 sm:py-2.5 sm:shadow-[4px_4px_0_0_var(--signal)] transition-transform duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0, rotate: hint && !reduce ? [0, -4, 3, -1.5, 0] : 0 }}
        transition={{ default: { duration: 0.45, delay: 1.2, ease }, rotate: { duration: 0.8, delay: 0.5, ease: "easeInOut" } }}
      >
        {/* One soft red ring, twice, while the hint is up. */}
        {hint && !reduce && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute -inset-1.5 border-2 border-signal"
            initial={{ opacity: 0.7, scale: 1 }}
            animate={{ opacity: 0, scale: 1.18 }}
            transition={{ duration: 1.4, repeat: 1, repeatDelay: 0.6, delay: 0.5, ease: "easeOut" }}
          />
        )}
        <span aria-hidden className="size-2 rounded-full bg-signal" />
        <span className="hand text-xl leading-none text-ink sm:text-2xl">{open ? "Close Otto" : "Ask Otto"}</span>
        <span aria-hidden className="hand text-lg text-ink transition-transform group-hover:rotate-12 sm:text-xl">
          ✎
        </span>
      </motion.button>

      {/* The margin note pointing at the tab: decorative, the tab itself carries the label. */}
      <AnimatePresence>
        {hint && !open && (
          <motion.div
            aria-hidden
            className="pointer-events-none fixed right-5 bottom-14 z-[55] flex flex-col items-end sm:right-10 sm:bottom-[5.6rem]"
            initial={{ opacity: 0, y: reduce ? 0 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            transition={{ duration: 0.4, ease }}
          >
            <span className="hand mr-6 -rotate-3 border border-ink/15 bg-ivory px-2.5 pt-0.5 pb-1 text-xl leading-none text-signal shadow-[2px_2px_0_0_rgb(29_28_26/0.12)] sm:text-2xl">
              psst… ask me about Harsh
            </span>
            <svg width="56" height="44" viewBox="0 0 56 44" fill="none" className="-mt-0.5 mr-1 text-signal">
              {/* paper halo under the stroke, so the arrow reads over any content */}
              <motion.path
                d="M6 3 C 10 18, 24 32, 46 38 M36 40 L46 38 L40 30"
                stroke="var(--ivory)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: reduce ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
              />
              <motion.path
                d="M6 3 C 10 18, 24 32, 46 38 M36 40 L46 38 L40 30"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: reduce ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
              />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            id="otto-agent"
            role="dialog"
            aria-label="Ask Otto, an AI assistant that answers questions about Harsh"
            className="fixed inset-x-3 bottom-16 z-[55] flex max-h-[min(34rem,calc(100dvh-7rem))] flex-col border-2 border-ink bg-ivory shadow-[8px_8px_0_0_var(--ink)] sm:right-6 sm:bottom-24 sm:left-auto sm:w-[25rem]"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, rotate: 1.5 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, rotate: 1 }}
            transition={{ duration: 0.35, ease }}
          >
            <header className="flex items-start justify-between gap-3 border-b-2 border-ink px-4 py-3">
              <div>
                <p className="annot flex items-center gap-2">
                  <span className="bg-ink px-1.5 py-0.5 text-ivory">Otto</span> AI assistant
                </p>
                <p className="hand mt-1 text-lg leading-none text-signal">reads the same both ways</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  toggleRef.current?.focus()
                }}
                className="annot border border-ink px-2 py-1 hover:bg-ink hover:text-ivory"
              >
                Close ✕
              </button>
            </header>

            <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite" aria-busy={busy}>
              <div className="border-l-2 border-signal pl-3 text-[0.95rem] leading-relaxed">
                Hi, I&apos;m Otto. Ask me about Harsh&apos;s testing work, experience or résumé.
              </div>

              {messages.map((m, i) =>
                m.role === "user" ? (
                  <p key={i} className="flex gap-2 font-mono text-[0.85rem] leading-relaxed">
                    <span aria-hidden className="text-ink/45">Q.</span>
                    <span>
                      <span className="sr-only">You asked: </span>
                      {m.text}
                    </span>
                  </p>
                ) : (
                  <div key={i} className="border-l-2 border-signal pl-3 text-[0.95rem] leading-relaxed whitespace-pre-wrap">
                    <span className="sr-only">Otto: </span>
                    {clean(m.text)}
                    {m.resume && (
                      <a
                        href={profile.resume}
                        download={RESUME_FILE}
                        className="mt-3 flex w-fit items-center gap-2 border-2 border-ink bg-ivory px-3 py-2 text-sm font-medium whitespace-normal shadow-[3px_3px_0_0_var(--signal)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                      >
                        <span aria-hidden>↓</span> Download résumé <span className="annot text-ink/50">PDF</span>
                      </a>
                    )}
                    {busy && i === messages.length - 1 && (
                      <span aria-hidden className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] animate-pulse bg-signal" />
                    )}
                  </div>
                )
              )}

              {!messages.length && (
                <ul className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((s) => (
                    <li key={s}>
                      <button
                        type="button"
                        onClick={() => ask(s)}
                        className="border border-ink/40 px-2.5 py-1.5 text-left text-sm transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
                      >
                        {s}
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {error && (
                <p role="alert" className="annot text-signal">
                  {error}
                </p>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                ask(input)
              }}
              className="flex items-center gap-2 border-t-2 border-ink p-3"
            >
              <label htmlFor="margin-input" className="sr-only">
                Ask Otto a question about Harsh
              </label>
              <input
                ref={inputRef}
                id="margin-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={600}
                placeholder="Ask about Harsh…"
                autoComplete="off"
                className="min-w-0 flex-1 border-b border-ink/40 bg-transparent py-1.5 text-[0.95rem] outline-none placeholder:text-ink/40 focus:border-ink"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                className={cn(
                  "shrink-0 bg-ink px-3.5 py-2 text-sm font-medium text-ivory transition-opacity",
                  (busy || !input.trim()) && "opacity-40"
                )}
              >
                {busy ? "…" : "Ask"}
              </button>
            </form>
            <p className="annot border-t border-ink/15 px-4 py-2 text-[0.6rem] text-ink/70">
              AI answers from Harsh&apos;s portfolio. It can make mistakes.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
