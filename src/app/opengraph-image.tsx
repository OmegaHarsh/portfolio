import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { profile } from "@/data/portfolio"

// The preview card shown when the site is shared (LinkedIn, WhatsApp, X) and in some search results.
export const alt = `${profile.name}, ${profile.role} in Pune`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const ivory = "#F4F0E6"
const ink = "#20212A"
const cobalt = "#315CFF"
const signal = "#FF573D"

const fontDir = join(process.cwd(), "src/app/_og")
const display = await readFile(join(fontDir, "bricolage-condensed-800.ttf"))
const mono = await readFile(join(fontDir, "jetbrains-mono-500.ttf"))

export default async function Image() {
  const label = { fontFamily: "Mono", fontSize: 22, letterSpacing: 2, color: ink }
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: ivory,
          padding: "56px 64px",
          color: ink,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: `2px solid ${ink}`,
            paddingBottom: 18,
            ...label,
          }}
        >
          <span>TC-000 · PORTFOLIO</span>
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 14, height: 14, background: signal }} />
            OPEN TO QA &amp; SDET ROLES
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "center" }}>
          <div style={{ display: "flex", fontFamily: "Display", fontSize: 196, lineHeight: 0.82, letterSpacing: -6 }}>
            HARSH
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: 28,
              fontFamily: "Display",
              fontSize: 196,
              lineHeight: 0.82,
              letterSpacing: -6,
            }}
          >
            <svg width="96" height="96" viewBox="0 0 40 40">
              <circle cx="20" cy="20" r="18" fill="none" stroke={cobalt} strokeWidth="3" />
              <path d="M12 20.5l5.5 5.5L28.5 14" fill="none" stroke={cobalt} strokeWidth="3.5" />
            </svg>
            SHAHU
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", ...label }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <span style={{ fontSize: 30, letterSpacing: 0 }}>{profile.role} · Pune, India</span>
            <span style={{ color: cobalt }}>AI-ASSISTED QA · CLAUDE CODE · PLAYWRIGHT</span>
          </div>
          <span style={{ opacity: 0.6 }}>{profile.url.replace("https://", "")}</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Display", data: display, weight: 800, style: "normal" },
        { name: "Mono", data: mono, weight: 500, style: "normal" },
      ],
    }
  )
}
