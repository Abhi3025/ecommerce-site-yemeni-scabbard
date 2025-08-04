"use client"

import type React from "react"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Eye, ArrowUpDown, TrendingUp, Star, ChevronDown } from "lucide-react"
import Image from "next/image"
import type { Product } from "@/app/page"
import { useI18n } from "@/lib/i18n-context"
import { useState } from "react"
import { ImageModal } from "./image-modal"

interface ProductGridProps {
  products: Product[]
  selectedCategory: "all" | "incense" | "clothing"
  onAddToCart: (product: Product, selectedSize?: string) => void
  searchQuery?: string
}

type SortOption = "featured" | "price-low" | "price-high"

export function ProductGrid({ products, selectedCategory, onAddToCart, searchQuery }: ProductGridProps) {
  const { t } = useI18n()
  const [sortBy, setSortBy] = useState<SortOption>("featured")
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null)
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({})
  const [imageModal, setImageModal] = useState<{
    isOpen: boolean
    imageSrc: string
    imageAlt: string
    productName: string
  }>({
    isOpen: false,
    imageSrc: "",
    imageAlt: "",
    productName: "",
  })

  const getCategoryTitle = () => {
    if (searchQuery && searchQuery.trim()) {
      return `Search Results for "${searchQuery}"`
    }

    switch (selectedCategory) {
      case "incense":
        return t("products.incense.title")
      case "clothing":
        return t("products.clothing.title")
      default:
        return t("products.all.title")
    }
  }

  const getCategoryDescription = () => {
    if (searchQuery && searchQuery.trim()) {
      return `Found ${products.length} ${products.length === 1 ? "product" : "products"} matching your search`
    }

    switch (selectedCategory) {
      case "incense":
        return t("products.incense.description")
      case "clothing":
        return t("products.clothing.description")
      default:
        return ""
    }
  }

  // Enhanced sorting function with multiple criteria
  const getSortedProducts = () => {
    const sortedProducts = [...products]

    switch (sortBy) {
      case "price-low":
        return sortedProducts.sort((a, b) => a.price - b.price)
      case "price-high":
        return sortedProducts.sort((a, b) => b.price - a.price)
      case "featured":
      default:
        return sortedProducts.sort((a, b) => {
          // First sort by category (clothing first) - only for featured
          if (a.category === "clothing" && b.category !== "clothing") return -1
          if (a.category !== "clothing" && b.category === "clothing") return 1
          // Then by featured status
          if (a.featured && !b.featured) return -1
          if (!a.featured && b.featured) return 1
          // Finally by price as tiebreaker
          return a.price - b.price
        })
    }
  }

  const sortedProducts = getSortedProducts()

  // Get sort option display info
  const getSortOptionInfo = (option: SortOption) => {
    switch (option) {
      case "featured":
        return { label: "Featured", icon: Star, description: "Our recommended products" }
      case "price-low":
        return { label: "Price: Low to High", icon: TrendingUp, description: "Lowest price first" }
      case "price-high":
        return { label: "Price: High to Low", icon: TrendingUp, description: "Highest price first" }
      default:
        return { label: "Featured", icon: Star, description: "Our recommended products" }
    }
  }

  const currentSortInfo = getSortOptionInfo(sortBy)

  // Add function to highlight search terms
  const highlightSearchTerm = (text: string, searchTerm: string) => {
    if (!searchTerm.trim()) return text

    const regex = new RegExp(`(${searchTerm})`, "gi")
    const parts = text.split(regex)

    return parts.map((part, index) =>
      regex.test(part) ? (
        <mark key={index} className="bg-yellow-200 text-[#1a3d2e] px-1 rounded">
          {part}
        </mark>
      ) : (
        part
      ),
    )
  }

  const handleSortChange = (newSortBy: SortOption) => {
    setSortBy(newSortBy)
    // Force a small delay to ensure state updates properly
    setTimeout(() => {
      // This will trigger a re-render with the new sort order
    }, 0)
  }

  const handleSizeSelect = (productId: string, size: string) => {
    setSelectedSizes((prev) => ({
      ...prev,
      [productId]: size,
    }))
  }

  const handleAddToCart = (product: Product, event: React.MouseEvent) => {
    event.preventDefault()
    event.stopPropagation()

    const selectedSize = selectedSizes[product.id]

    // For clothing items, require size selection - just return early if no size selected
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      return
    }

    onAddToCart(product, selectedSize)
  }

  const handleImageView = (product: Product, event: React.MouseEvent) => {
    event.preventDefault()
    event.stopPropagation()

    setImageModal({
      isOpen: true,
      imageSrc: product.image || "/placeholder.svg",
      imageAlt: product.name,
      productName: product.name,
    })
  }

  const closeImageModal = () => {
    setImageModal({
      isOpen: false,
      imageSrc: "",
      imageAlt: "",
      productName: "",
    })
  }

  return (
    <>
      <section className="w-full space-y-8">
        {/* Category Header */}
        <div className="text-center space-y-4 pt-4" id="complete-product-collection">
          <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 border border-[#1a3d2e]/20 mb-8 shadow-sm">
            <span className="text-2xl">🛍️</span>
            <span className="text-[#1a3d2e] font-semibold text-lg">{getCategoryTitle()}</span>
            <Badge className="ml-2 bg-[#1a3d2e] text-white text-xs border-0">{products.length} Products</Badge>
          </div>
          {getCategoryDescription() && (
            <p
              className={`max-w-2xl mx-auto text-lg ${selectedCategory === "all" ? "text-green-200" : "text-[#2d5a47]"}`}
            >
              {getCategoryDescription()}
            </p>
          )}
        </div>

        {/* Products Grid */}
        {products.length === 0 ? (
          <div className="text-center py-16">
            <div
              className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 ${
                selectedCategory === "all"
                  ? "bg-gradient-to-r from-green-200 to-emerald-200"
                  : "bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47]"
              }`}
            >
              <span className={`text-3xl ${selectedCategory === "all" ? "text-[#1a3d2e]" : "text-white"}`}>🔍</span>
            </div>
            <h3
              className={`text-xl font-bold mb-2 ${selectedCategory === "all" ? "text-green-100" : "text-[#1a3d2e]"}`}
            >
              No Products Found
            </h3>
            <p className={`text-lg ${selectedCategory === "all" ? "text-green-200" : "text-[#2d5a47]"}`}>
              Try browsing a different category or check back soon for new arrivals.
            </p>
          </div>
        ) : (
          <>
            {/* Enhanced Product Count and Sort Section */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div className="flex flex-col gap-2">
                <p className={`font-medium ${selectedCategory === "all" ? "text-green-200" : "text-[#2d5a47]"}`}>
                  {t("products.showing")} {products.length}{" "}
                  {products.length === 1 ? t("products.product") : t("products.products")}
                </p>
              </div>

              {/* Enhanced Sort Dropdown */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <currentSortInfo.icon
                    className={`h-4 w-4 ${selectedCategory === "all" ? "text-green-200" : "text-[#2d5a47]"}`}
                  />
                  <span
                    className={`text-sm font-medium ${selectedCategory === "all" ? "text-green-200" : "text-[#2d5a47]"}`}
                  >
                    Sort by:
                  </span>
                </div>

                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => handleSortChange(e.target.value as SortOption)}
                    className={`appearance-none border-2 rounded-xl px-4 py-2 pr-10 font-medium focus:outline-none cursor-pointer transition-all duration-300 hover:scale-105 focus:scale-105 ${
                      selectedCategory === "all"
                        ? "bg-green-100/20 border-green-300 text-green-100 focus:border-green-200 hover:bg-green-100/30"
                        : "bg-white border-[#1a3d2e]/30 text-[#1a3d2e] focus:border-[#1a3d2e] hover:border-[#1a3d2e]/60 hover:bg-green-50"
                    }`}
                  >
                    <option value="featured">⭐ Featured</option>
                    <option value="price-low">💰 Price: Low to High</option>
                    <option value="price-high">💎 Price: High to Low</option>
                  </select>

                  {/* Custom dropdown arrow */}
                  <div
                    className={`absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none ${
                      selectedCategory === "all" ? "text-green-200" : "text-[#2d5a47]"
                    }`}
                  >
                    <ArrowUpDown className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 px-2 sm:px-4 lg:px-8">
              {sortedProducts.map((product, index) => (
                <Card
                  key={product.id}
                  className="group relative bg-white/80 backdrop-blur-sm border-0 rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 shadow-lg hover:shadow-2xl w-full"
                  onMouseEnter={() => setHoveredProduct(product.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  {/* Image Header - Only the image itself is isolated */}
                  <CardHeader className="p-0 relative">
                    <div className="relative overflow-hidden rounded-t-2xl">
                      {/* Image with isolation to prevent glitching */}
                      <div
                        className="relative"
                        style={{
                          isolation: "isolate",
                          transform: "translateZ(0)",
                          backfaceVisibility: "hidden",
                        }}
                      >
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          width={400}
                          height={280}
                          className="w-full h-48 sm:h-56 lg:h-80 xl:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                          style={{
                            willChange: "transform",
                            objectPosition: "center 20%", // Shift focus to upper portion of image
                          }}
                        />
                      </div>

                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                      {/* Action Buttons */}
                      <div className="absolute top-2 sm:top-3 right-2 sm:right-3 flex gap-1 sm:gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                        <Button
                          size="icon"
                          onClick={(e) => handleImageView(product, e)}
                          className="bg-white/90 backdrop-blur-sm hover:bg-white text-[#1a3d2e] border-0 rounded-full shadow-md h-7 w-7 sm:h-8 sm:w-8 hover:scale-110 transition-transform"
                        >
                          <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>

                  {/* Content Section */}
                  <CardContent className="p-2 sm:p-4 space-y-1 sm:space-y-3">
                    <div>
                      <CardTitle className="text-xs sm:text-lg font-semibold text-[#1a3d2e] leading-tight mb-1 sm:mb-2 line-clamp-2">
                        {searchQuery ? highlightSearchTerm(product.name, searchQuery) : product.name}
                      </CardTitle>
                    </div>

                    {/* Size Selection Dropdown */}
                    {product.sizes && product.sizes.length > 0 && (
                      <div className="space-y-2">
                        <div className="relative">
                          <select
                            value={selectedSizes[product.id] || ""}
                            onChange={(e) => handleSizeSelect(product.id, e.target.value)}
                            className="w-full appearance-none bg-white border-2 border-[#1a3d2e]/30 rounded-lg px-2 py-1 sm:px-3 sm:py-2 pr-6 sm:pr-8 text-xs sm:text-sm font-medium text-[#1a3d2e] focus:outline-none focus:border-[#1a3d2e] hover:border-[#1a3d2e]/60 transition-all duration-200"
                          >
                            <option value="">Select Size</option>
                            {product.sizes.map((size) => (
                              <option key={size} value={size}>
                                {size}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-1 sm:right-2 top-1/2 transform -translate-y-1/2 h-3 w-3 sm:h-4 sm:w-4 text-[#2d5a47] pointer-events-none" />
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-1 sm:pt-2">
                      <span className="text-sm sm:text-2xl font-bold text-[#1a3d2e]">${product.price}</span>
                      {(sortBy === "price-low" || sortBy === "price-high") && (
                        <div className="text-xs sm:text-xs text-[#2d5a47] font-medium hidden sm:block">
                          {sortBy === "price-low" ? "💰 Best Value" : "💎 Premium"}
                        </div>
                      )}
                    </div>
                  </CardContent>

                  {/* Footer Section */}
                  <CardFooter className="p-3 sm:p-4 pt-0">
                    <Button
                      onClick={(e) => handleAddToCart(product, e)}
                      disabled={product.sizes && product.sizes.length > 0 && !selectedSizes[product.id]}
                      className={`w-full font-medium py-2 sm:py-2.5 border-0 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 text-sm sm:text-base touch-manipulation ${
                        product.sizes && product.sizes.length > 0 && !selectedSizes[product.id]
                          ? "bg-gray-400 text-gray-600 cursor-not-allowed hover:bg-gray-400"
                          : "bg-[#1a3d2e] hover:bg-[#2d5a47] text-white"
                      }`}
                    >
                      <ShoppingCart className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 sm:mr-2" />
                      {product.sizes && product.sizes.length > 0 && !selectedSizes[product.id]
                        ? "Select Size First"
                        : t("products.addToCart")}
                    </Button>
                  </CardFooter>

                  {/* Subtle Hover Glow */}
                  <div
                    className={`absolute inset-0 rounded-2xl transition-all duration-300 pointer-events-none ${
                      hoveredProduct === product.id ? "shadow-xl shadow-[#1a3d2e]/10" : ""
                    }`}
                  ></div>
                </Card>
              ))}
            </div>
          </>
        )}
      </section>

      {/* Image Modal */}
      <ImageModal
        isOpen={imageModal.isOpen}
        onClose={closeImageModal}
        imageSrc={imageModal.imageSrc}
        imageAlt={imageModal.imageAlt}
        productName={imageModal.productName}
      />
    </>
  )
}
