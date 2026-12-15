import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

// Home-screen icon for phones: the HS monogram on the brand ink.
export const size = { width: 180, height: 180 }
export const contentType = "image/png"

const display = await readFile(join(process.cwd(), "src/app/_og/bricolage-condensed-800.ttf"))

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#20212A",
          color: "#F4F0E6",
          fontFamily: "Display",
          fontSize: 96,
          letterSpacing: -3,
        }}
      >
        HS
        <div style={{ display: "flex", width: 18, height: 18, background: "#315CFF", marginLeft: 6, marginTop: 42 }} />
      </div>
    ),
    { ...size, fonts: [{ name: "Display", data: display, weight: 800, style: "normal" }] }
  )
}
