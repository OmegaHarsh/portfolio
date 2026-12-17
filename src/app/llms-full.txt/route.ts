import { llmsFullTxt } from "@/lib/llms"

// /llms-full.txt: every public detail from the portfolio in one Markdown file, for AI assistants.
export function GET() {
  return new Response(llmsFullTxt(), { headers: { "content-type": "text/markdown; charset=utf-8" } })
}
