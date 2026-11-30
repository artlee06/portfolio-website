"use client"

import { useState } from "react"
import Image from "next/image"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { Maximize2, X } from "lucide-react"
import { Dialog, DialogClose, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

interface ZoomableImageProps {
  src: string
  alt: string
  width: number
  height: number
  className?: string
}

/**
 * Image that opens in a minimal lightbox on click or tap: dark backdrop, the
 * image, and a plain white close X in the top-right of the dark area (outside
 * the image, so it is always visible). On small screens the image keeps a
 * readable minimum width and scrolls sideways, so dense images such as press
 * clippings stay legible on a phone. Tap the dark area, press Escape, or use
 * the X to close.
 */
export function ZoomableImage({ src, alt, width, height, className }: ZoomableImageProps) {
  const [open, setOpen] = useState(false)

  // Only a click on the backdrop itself closes it, never a click on the image
  const closeOnBackdrop = (e: React.MouseEvent<HTMLElement>) => {
    if (e.target === e.currentTarget) setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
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

      <DialogPortal>
        <DialogOverlay className="bg-black/90" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-50 flex flex-col outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0"
        >
          <DialogTitle className="sr-only">{alt}</DialogTitle>

          <div
            onClick={closeOnBackdrop}
            className="flex shrink-0 justify-end px-3 pb-1 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-5 sm:pt-4"
          >
            <DialogClose
              aria-label="Close"
              className="rounded-md p-2 text-white/90 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </DialogClose>
          </div>

          <div onClick={closeOnBackdrop} className="flex-1 overflow-auto px-3 pb-6 sm:px-6">
            {/* m-auto (not justify-center) so an image wider than the screen starts at the left edge and scrolls, instead of being clipped on both sides */}
            <div onClick={closeOnBackdrop} className="flex min-h-full">
              <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                sizes="(max-width: 1024px) 900px, 1024px"
                className="m-auto h-auto w-full min-w-[900px] max-w-5xl md:min-w-0"
              />
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  )
}
