"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Shirt, Flame } from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"
import { useI18n } from "@/lib/i18n-context"

interface SlideData {
  id: number
  image: string
  title: string
  subtitle: string
  description: string
  buttonText: string
  buttonAction: () => void
  category: "clothing" | "incense"
  icon: React.ElementType
}

export function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const { t, isRTL } = useI18n()

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const headerOffset = 180
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
  }

  const slides: SlideData[] = [
    {
      id: 1,
      image: "/images/traditional-scarves.jpg",
      title: "Traditional Clothing",
      subtitle: "Authentic Cultural Wear",
      description:
        "Discover our collection of vibrant traditional scarves, thobes, and cultural accessories handcrafted by skilled artisans.",
      buttonText: "Shop Traditional Clothing",
      buttonAction: () => scrollToSection("clothing-section"),
      category: "clothing",
      icon: Shirt,
    },
    {
      id: 2,
      image: "/images/incense-burner-smoke.jpg",
      title: "Premium Incense",
      subtitle: "Sacred Aromas & Fragrances",
      description:
        "Experience the mystical world of authentic incense, featuring premium oud, frankincense, and traditional burning accessories.",
      buttonText: "Explore Premium Incense",
      buttonAction: () => scrollToSection("incense-section"),
      category: "incense",
      icon: Flame,
    },
  ]

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(timer)
  }, [slides.length])

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const currentSlideData = slides[currentSlide]
  const Icon = currentSlideData.icon

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Full Screen Slideshow Background */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          >
            <Image
              src={slide.image || "/placeholder.svg"}
              alt={slide.title}
              fill
              className="object-cover"
              style={{
                objectPosition: "center center",
              }}
              priority={index === 0}
            />

            {/* Dark Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40 sm:bg-gradient-to-r sm:from-black/70 sm:via-black/50 sm:to-black/30" />

            {/* Additional Gradient for Better Text Contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 sm:bg-gradient-to-t sm:from-black/60 sm:via-transparent sm:to-black/20" />
          </div>
        ))}
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-12 w-full">
          <div className="max-w-xl sm:max-w-2xl">
            {/* Compact Mobile Content */}
            <div
              className={`space-y-3 sm:space-y-6 transition-all duration-1000 delay-300 ${
                isVisible ? "translate-x-0 opacity-100" : `${isRTL ? "translate-x-20" : "-translate-x-20"} opacity-0`
              }`}
            >
              {/* Compact Category Badge */}
              <Badge
                className={`px-2 py-1 sm:px-4 sm:py-2 text-xs font-medium backdrop-blur-sm border ${
                  currentSlideData.category === "incense"
                    ? "bg-orange-500/80 text-white border-orange-400/50"
                    : "bg-purple-500/80 text-white border-purple-400/50"
                }`}
              >
                <Icon className="w-3 h-3 mr-1 sm:w-4 sm:h-4 sm:mr-2" />
                {currentSlideData.category === "incense" ? "Fragrance" : "Apparel"}
              </Badge>

              {/* Compact Title */}
              <h1 className="text-xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight font-serif">
                {currentSlideData.title}
              </h1>

              {/* Compact Description */}
              <p className="text-sm sm:text-lg text-white/90 leading-relaxed max-w-sm sm:max-w-xl line-clamp-3 sm:line-clamp-none">
                {currentSlideData.description}
              </p>

              {/* Compact CTA Button */}
              <Button
                onClick={currentSlideData.buttonAction}
                size="sm"
                className="bg-white text-black hover:bg-white/90 px-4 py-2 sm:px-8 sm:py-3 text-sm sm:text-lg font-semibold transition-all duration-300 rounded-lg w-full sm:w-auto"
              >
                Shop Now
              </Button>

              {/* Compact Slide Indicators */}
              <div className="flex items-center gap-1.5 sm:gap-2 pt-2 justify-center sm:justify-start">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-300 ${
                      index === currentSlide ? "bg-white" : "bg-white/40 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Progress Bar */}
      <div className="absolute bottom-2 sm:bottom-4 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex gap-0.5 sm:gap-1">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-0.5 w-6 sm:h-1 sm:w-8 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-white" : "bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
