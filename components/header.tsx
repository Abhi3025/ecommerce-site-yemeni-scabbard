"use client"

import type React from "react"

import { ShoppingCart, Search, Menu, Flame, Shirt, Grid3X3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { useState, useEffect } from "react"
import Image from "next/image"
import { useI18n } from "@/lib/i18n-context"

interface HeaderProps {
  cartItemCount: number
  onCartToggle: () => void
  selectedCategory: "all" | "incense" | "clothing"
  onCategoryChange: (category: "all" | "incense" | "clothing") => void
  onSearch: (query: string) => void
  searchQuery: string
  onLogoClick?: () => void
}

export function Header({
  cartItemCount,
  onCartToggle,
  selectedCategory,
  onCategoryChange,
  onSearch,
  searchQuery,
  onLogoClick,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const { language, setLanguage, t, isRTL } = useI18n()

  const [searchQueryLocal, setSearchQueryLocal] = useState("")

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value
    setSearchQueryLocal(query)
    onSearch(query)
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(searchQueryLocal)
  }

  const handleLogoClick = () => {
    // Clear search when going home
    setSearchQueryLocal("")
    onSearch("")

    // Call parent's logo click handler if provided
    if (onLogoClick) {
      onLogoClick()
    }

    // Scroll to top smoothly
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      // Calculate offset to account for fixed header (approximately 160px)
      const headerOffset = 180
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
  }

  const categories = [
    {
      id: "clothing" as const,
      name: t("nav.clothing"),
      shortName: "Clothing",
      icon: Shirt,
      count: 4,
      sectionId: "clothing-section",
    },
    {
      id: "incense" as const,
      name: t("nav.incense"),
      shortName: "Incense",
      icon: Flame,
      count: 3,
      sectionId: "incense-section",
    },
    {
      id: "all" as const,
      name: t("nav.home"),
      shortName: "All Products",
      icon: Grid3X3,
      count: 7,
      sectionId: "complete-product-collection",
    },
  ]

  return (
    <>
      {/* Traditional Header */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-gradient-to-r from-[#1a3d2e]/95 via-[#2d5a47]/95 to-[#1a3d2e]/95 backdrop-blur-xl border-b-2 border-[#1a3d2e] shadow-2xl"
            : "bg-gradient-to-r from-[#1a3d2e]/80 via-[#2d5a47]/80 to-[#1a3d2e]/80 backdrop-blur-sm"
        }`}
      >
        {/* Decorative Top Border */}
        <div className="h-1 bg-gradient-to-r from-yellow-400 via-[#1a3d2e] to-yellow-400"></div>

        <div className="flex items-center justify-between p-2 sm:p-4 max-w-7xl mx-auto gap-1 sm:gap-4">
          {/* Left - Logo */}
          <div className="flex items-center gap-1 sm:gap-4 flex-shrink-0">
            <SidebarTrigger className="text-green-200 hover:bg-[#1a3d2e]/50 p-1 sm:p-2 rounded-xl transition-all lg:hidden backdrop-blur-xl border border-[#1a3d2e]">
              <Menu className="h-3 w-3 sm:h-5 sm:w-5" />
            </SidebarTrigger>

            <button
              onClick={handleLogoClick}
              className="flex items-center gap-1 sm:gap-4 group cursor-pointer hover:scale-105 transition-all duration-300 flex-shrink-0"
              aria-label="Go to homepage"
            >
              <div className="relative">
                <div className="absolute -inset-1 sm:-inset-2 bg-gradient-to-r from-yellow-400/30 to-[#1a3d2e]/30 rounded-xl blur-sm group-hover:blur-md transition-all"></div>
                <div className="absolute -inset-0.5 sm:-inset-1 border-2 border-yellow-400 rounded-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <Image
                  src="/images/new-logo.jpg"
                  alt="Yemini Scabbard Logo"
                  width={40}
                  height={40}
                  className="relative rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300 bg-green-100/20 p-0.5 sm:p-1 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12"
                />
              </div>
              {/* Desktop text only - completely hidden on mobile */}
              <div className="hidden sm:block">
                <div className="text-green-100 font-bold text-sm sm:text-lg leading-tight font-serif group-hover:text-white transition-colors">
                  YEMENI SCABBARD
                </div>
                <div className="text-yellow-300 font-medium text-xs tracking-wide group-hover:text-yellow-200 transition-colors">
                  Authentic Heritage
                </div>
              </div>
            </button>
          </div>

          {/* Center - Mobile Search Bar */}
          <div className="flex-1 max-w-xs sm:max-w-xl mx-1 sm:mx-8">
            <form onSubmit={handleSearchSubmit} className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-[#1a3d2e]/20 to-[#2d5a47]/20 rounded-full blur-lg group-hover:blur-xl transition-all"></div>
              <div className="relative bg-green-100/20 backdrop-blur-xl rounded-full border-2 border-[#1a3d2e]/50 group-hover:border-[#1a3d2e] transition-all">
                <Input
                  placeholder="Search..."
                  value={searchQueryLocal}
                  onChange={handleSearchChange}
                  className="w-full pl-6 sm:pl-12 pr-8 sm:pr-16 py-1.5 sm:py-3 bg-transparent border-0 text-green-100 placeholder:text-green-200/70 font-medium rounded-full focus:ring-2 focus:ring-[#1a3d2e] text-xs sm:text-base"
                />
                <Search className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 h-3 w-3 sm:h-5 sm:w-5 text-green-200" />
                <Button
                  type="submit"
                  size="icon"
                  className="absolute right-1 sm:right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] hover:from-[#2d5a47] hover:to-[#1a3d2e] text-green-50 rounded-full h-5 w-5 sm:h-8 sm:w-8 shadow-lg hover:scale-110 transition-all border border-[#1a3d2e]"
                >
                  <Search className="h-2 w-2 sm:h-4 sm:w-4" />
                </Button>
              </div>
            </form>
          </div>

          {/* Right - Actions */}
          <div className="flex items-center gap-1 sm:gap-3 flex-shrink-0">
            {/* Language Toggle - Hidden on mobile */}
            <div className="hidden md:flex items-center bg-green-100/20 backdrop-blur-xl rounded-full px-3 sm:px-4 py-1.5 sm:py-2 border-2 border-[#1a3d2e]/50">
              <span
                className={`font-bold text-xs sm:text-sm cursor-pointer hover:text-green-200 transition-colors px-1 sm:px-2 ${
                  language === "en" ? "text-green-100" : "text-green-200"
                }`}
                onClick={() => setLanguage("en")}
              >
                {t("header.language.en")}
              </span>
              <div className="w-px h-3 sm:h-4 bg-green-300"></div>
              <span
                className={`font-medium text-xs sm:text-sm cursor-pointer hover:text-green-100 transition-colors px-1 sm:px-2 ${
                  language === "ar" ? "text-green-100" : "text-green-200"
                }`}
                onClick={() => setLanguage("ar")}
              >
                {t("header.language.ar")}
              </span>
            </div>

            {/* Cart */}
            <Button
              variant="ghost"
              size="icon"
              className="text-green-100 hover:bg-[#1a3d2e]/50 hover:scale-110 relative rounded-xl transition-all backdrop-blur-xl border border-[#1a3d2e]/50 h-6 w-6 sm:h-10 sm:w-10"
              onClick={onCartToggle}
            >
              <ShoppingCart className="h-3 w-3 sm:h-5 sm:w-5" />
              {cartItemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 h-4 w-4 sm:h-6 sm:w-6 flex items-center justify-center p-0 bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] text-green-50 text-xs border border-green-300">
                  {cartItemCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        {/* Category Navigation Bar - Only for scrolling to sections */}
        <div className="border-t border-[#1a3d2e]/30 bg-gradient-to-r from-green-100/90 to-emerald-100/90 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-1 sm:px-4 py-1.5 sm:py-3">
            <div className="flex items-center justify-center gap-0.5 sm:gap-2 overflow-x-auto scrollbar-hide">
              {categories.map((category) => {
                const Icon = category.icon

                return (
                  <button
                    key={category.id}
                    onClick={() => scrollToSection(category.sectionId)}
                    className="flex items-center gap-1 sm:gap-2 px-2 sm:px-6 py-1.5 sm:py-3 rounded-full font-medium text-xs transition-all duration-300 whitespace-nowrap border-2 hover:scale-105 min-w-fit bg-white/50 text-[#1a3d2e] border-[#1a3d2e]/30 hover:border-[#1a3d2e] hover:bg-green-200/50"
                  >
                    <Icon className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span className="font-semibold text-xs sm:text-sm">
                      <span className="sm:hidden">{category.shortName}</span>
                      <span className="hidden sm:inline">{category.name}</span>
                    </span>
                    <Badge className="ml-0.5 text-xs bg-[#1a3d2e] text-green-50">{category.count}</Badge>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
