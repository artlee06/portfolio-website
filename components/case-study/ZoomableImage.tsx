"use client"

import Image from "next/image"
import { Maximize2 } from "lucide-react"
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

interface ZoomableImageProps {
  src: string
  alt: string
  width: number
  height: number
  className?: string
}

/**
 * Image that opens larger in a dialog on click or tap. In the dialog the image
 * keeps a readable minimum width on small screens and scrolls sideways, so
 * dense images such as press clippings stay legible on a phone.
 */
export function ZoomableImage({ src, alt, width, height, className }: ZoomableImageProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`Enlarge image: ${alt}`}
          className={cn(
            "group relative block w-full cursor-zoom-in overflow-hidden rounded-lg border border-gray-200 bg-white text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e2e2e] focus-visible:ring-offset-2",
            className,
          )}
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="(max-width: 768px) 100vw, 896px"
            className="h-auto w-full"
          />
          <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-[#2e2e2e]/85 px-3 py-1.5 text-xs font-medium text-white shadow-sm">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            Click to enlarge
          </span>
        </button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[92vh] w-[96vw] max-w-5xl overflow-auto border-0 bg-white p-0 sm:rounded-lg [&>button]:z-10 [&>button]:rounded-full [&>button]:bg-white [&>button]:p-2 [&>button]:opacity-100 [&>button]:shadow-md"
      >
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 1024px) 900px, 1024px"
          className="h-auto w-full min-w-[900px] md:min-w-0"
        />
      </DialogContent>
    </Dialog>
  )
}
