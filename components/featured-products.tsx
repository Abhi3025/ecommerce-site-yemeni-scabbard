"use client"

import type React from "react"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Eye, ChevronDown } from "lucide-react"
import Image from "next/image"
import type { Product } from "@/app/page"
import { useState } from "react"
import { ImageModal } from "./image-modal"

interface FeaturedProductsProps {
  products: Product[]
  onAddToCart: (product: Product, selectedSize?: string) => void
}

export function FeaturedProducts({ products, onAddToCart }: FeaturedProductsProps) {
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

  // Separate products by category
  const incenseProducts = products.filter((product) => product.category === "incense").slice(0, 3)
  const clothingProducts = products.filter((product) => product.category === "clothing").slice(0, 5) // Updated to show 5 clothing products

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

  const ProductCard = ({ product }: { product: Product }) => (
    <Card
      key={product.id}
      className="group relative bg-white/80 backdrop-blur-sm border-0 rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 shadow-lg hover:shadow-2xl w-full"
      onMouseEnter={() => setHoveredProduct(product.id)}
      onMouseLeave={() => setHoveredProduct(null)}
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
            {product.name}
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
            : "Add to Cart"}
        </Button>
      </CardFooter>

      {/* Subtle Hover Glow */}
      <div
        className={`absolute inset-0 rounded-2xl transition-all duration-300 pointer-events-none ${
          hoveredProduct === product.id ? "shadow-xl shadow-[#1a3d2e]/10" : ""
        }`}
      ></div>
    </Card>
  )

  return (
    <>
      <section className="relative py-20 px-6 overflow-hidden" id="all-products-section">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" viewBox="0 0 200 200">
              <defs>
                <pattern id="traditional-pattern" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M25,5 L45,25 L25,45 L5,25 Z" fill="currentColor" className="text-[#1a3d2e]" />
                  <circle
                    cx="25"
                    cy="25"
                    r="8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-[#2d5a47]"
                  />
                </pattern>
              </defs>
              <rect width="200" height="200" fill="url(#traditional-pattern)" />
            </svg>
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto space-y-16">
          {/* Traditional Clothing Section */}
          <div className="space-y-8">
            <div className="text-center" id="clothing-section">
              <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 border border-[#1a3d2e]/20 mb-8 shadow-sm">
                <span className="text-2xl">👘</span>
                <span className="text-[#1a3d2e] font-semibold text-lg">Traditional Clothing</span>
                <Badge className="ml-2 bg-[#1a3d2e] text-white text-xs border-0">5 Products</Badge>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
              {clothingProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          {/* Premium Incense Section */}
          <div className="space-y-8">
            <div className="text-center" id="incense-section">
              <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 border border-[#1a3d2e]/20 mb-8 shadow-sm">
                <span className="text-2xl">🔥</span>
                <span className="text-[#1a3d2e] font-semibold text-lg">Premium Incense</span>
                <Badge className="ml-2 bg-[#1a3d2e] text-white text-xs border-0">3 Products</Badge>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {incenseProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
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
