"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

/** Muted, looping, autoplaying WebM, for screen recordings and motion explainers. */
export function MotionVideo({ src, className = "" }: { src: string; className?: string }) {
  return (
    <video
      src={src}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      className={cn("w-full h-auto mx-auto block", className)}
    />
  )
}

/** Click-to-play WebM with controls and sound, for trailers and demos. */
export function PlayerVideo({
  src,
  className = "",
  aspect,
}: {
  src: string
  className?: string
  aspect?: string
}) {
  return (
    <video
      src={src}
      controls
      playsInline
      preload="metadata"
      className={cn("w-full h-auto mx-auto block bg-black", className)}
      style={aspect ? { aspectRatio: aspect } : undefined}
    />
  )
}

/**
 * Browser chrome with a URL bar and a "Try the live site" link.
 * Pass `src` for a looping screen recording, or `iframeSrc` for a live embed
 * (only works when the site allows framing). The iframe ignores the pointer until
 * clicked so it doesn't trap page scrolling.
 */
export function BrowserFrame({
  src,
  iframeSrc,
  url,
  aspect,
  title = "Live site",
}: {
  src?: string
  iframeSrc?: string
  url: string
  aspect: string
  title?: string
}) {
  const [interactive, setInteractive] = useState(false)
  const display = url.replace(/^https?:\/\//, "")
  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center gap-3 border-b border-gray-200 bg-gray-50 px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
        </div>
        <div className="min-w-0 flex-1 truncate rounded-md bg-white border border-gray-200 px-3 py-1 text-xs text-gray-500">
          {display}
        </div>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-xs font-medium text-gray-900 underline underline-offset-2 hover:text-gray-600"
        >
          Try the live site ↗
        </a>
      </div>
      {iframeSrc ? (
        <div
          className="relative w-full"
          style={{ aspectRatio: aspect }}
          onMouseLeave={() => setInteractive(false)}
        >
          <iframe
            src={iframeSrc}
            title={title}
            loading="lazy"
            className={cn("absolute inset-0 h-full w-full border-0", !interactive && "pointer-events-none")}
          />
          {!interactive && (
            <button
              type="button"
              onClick={() => setInteractive(true)}
              aria-label={`Click to interact with ${title}`}
              className="absolute inset-0 flex cursor-pointer items-end justify-center bg-transparent pb-4"
            >
              <span className="rounded-full bg-black/70 px-3 py-1 text-xs text-white">Click to interact</span>
            </button>
          )}
        </div>
      ) : (
        <video
          src={src}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="block w-full h-auto"
          style={{ aspectRatio: aspect }}
        />
      )}
    </div>
  )
}

/** Clearly labelled stand-in for media that hasn't arrived yet. Remove once real media is in. */
export function MediaPlaceholder({
  label,
  aspect = "16 / 9",
  className = "",
}: {
  label: string
  aspect?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex w-full items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-100 p-6 text-center text-sm text-gray-500",
        className,
      )}
      style={{ aspectRatio: aspect }}
    >
      <span>
        <strong className="block text-gray-600">PLACEHOLDER</strong>
        {label}
      </span>
    </div>
  )
}
