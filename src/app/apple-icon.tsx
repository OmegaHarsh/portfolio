import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

// Home-screen icon for phones: the HS monogram with a red-pen underline,
// matching favicon.ico and icon.png (iOS rounds the corners itself).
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
          position: "relative",
          background: "#1d1c1a",
          color: "#f3eee3",
          fontFamily: "Display",
          fontSize: 100,
          letterSpacing: -4,
        }}
      >
        HS
        <div style={{ position: "absolute", left: 31, right: 31, bottom: 31, height: 13, background: "#e3361d", borderRadius: 13 }} />
      </div>
    ),
    { ...size, fonts: [{ name: "Display", data: display, weight: 800, style: "normal" }] }
  )
}
