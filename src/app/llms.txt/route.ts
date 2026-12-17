import { llmsTxt } from "@/lib/llms"

// /llms.txt: a short Markdown summary for AI assistants and AI search. Static, rebuilt on each deploy.
export function GET() {
  return new Response(llmsTxt(), { headers: { "content-type": "text/markdown; charset=utf-8" } })
}
