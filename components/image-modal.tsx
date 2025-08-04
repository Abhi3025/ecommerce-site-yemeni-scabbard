"use client"

import { useState, useEffect } from "react"
import { X, ZoomIn, ZoomOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface ImageModalProps {
  isOpen: boolean
  onClose: () => void
  imageSrc: string
  imageAlt: string
  productName: string
}

export function ImageModal({ isOpen, onClose, imageSrc, imageAlt, productName }: ImageModalProps) {
  const [isZoomed, setIsZoomed] = useState(false)

  // Handle escape key press
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
      // Prevent body scroll when modal is open
      document.body.style.overflow = "hidden"
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = "unset"
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative z-10 max-w-[95vw] max-h-[95vh] w-full h-full flex items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden max-w-4xl max-h-full">
          {/* Header */}
          <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-black/60 to-transparent p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-white font-semibold text-lg truncate pr-4">{productName}</h3>
              <div className="flex items-center gap-2">
                {/* Zoom Toggle */}
                <Button
                  onClick={() => setIsZoomed(!isZoomed)}
                  size="icon"
                  className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-0 rounded-full h-10 w-10"
                >
                  {isZoomed ? <ZoomOut className="h-5 w-5" /> : <ZoomIn className="h-5 w-5" />}
                </Button>

                {/* Close Button */}
                <Button
                  onClick={onClose}
                  size="icon"
                  className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-0 rounded-full h-10 w-10"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Image Container */}
          <div className="relative overflow-hidden">
            <div
              className={`transition-transform duration-300 ${
                isZoomed ? "scale-150 cursor-zoom-out" : "scale-100 cursor-zoom-in"
              }`}
              onClick={() => setIsZoomed(!isZoomed)}
            >
              <Image
                src={imageSrc || "/placeholder.svg"}
                alt={imageAlt}
                width={800}
                height={600}
                className="w-full h-auto max-h-[80vh] object-contain"
                priority
              />
            </div>
          </div>

          {/* Footer */}
          <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/60 to-transparent p-4">
            <div className="flex items-center justify-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <p className="text-white text-sm font-medium">
                  Click image to {isZoomed ? "zoom out" : "zoom in"} • Press ESC to close
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
