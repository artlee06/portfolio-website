import type { Metadata } from "next"
import type React from "react"

// WIP case study: reachable by direct link only, kept out of search results.
export const metadata: Metadata = {
  title: "AfterLifeSG | Arthur's Portfolio",
  robots: { index: false, follow: false },
}

export default function AfterLifeSGLayout({ children }: { children: React.ReactNode }) {
  return children
}
