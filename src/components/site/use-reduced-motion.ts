"use client"

import { useSyncExternalStore } from "react"

const QUERY = "(prefers-reduced-motion: reduce)"

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY)
  mq.addEventListener("change", onChange)
  return () => mq.removeEventListener("change", onChange)
}

/**
 * Hydration-safe reduced-motion flag.
 * Motion's own hook already knows the answer on the client's first render, which then differs from the
 * server HTML and makes React throw the hero away and rebuild it. This one reports `false` while hydrating
 * (matching the server) and the real preference straight after. <MotionProvider> covers the gap by telling
 * Motion to skip movement for these users anyway.
 */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false
  )
}
