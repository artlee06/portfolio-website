import type { Metadata } from "next"
import type React from "react"

// WIP case study: reachable by direct link only, kept out of search results.
export const metadata: Metadata = {
  title: "Retrace | Arthur's Portfolio",
  robots: { index: false, follow: false },
}

export default function RetraceLayout({ children }: { children: React.ReactNode }) {
  return children
}
