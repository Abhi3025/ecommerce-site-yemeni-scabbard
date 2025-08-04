"use client"

import { useState } from "react"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { Header } from "@/components/header"
import { FeaturedProducts } from "@/components/featured-products"
import { ProductGrid } from "@/components/product-grid"
import { Cart } from "@/components/cart"
import { HeroBanner } from "@/components/hero-banner"
import { useCart } from "@/lib/cart-context"
import { useI18n } from "@/lib/i18n-context"

export type Product = {
  id: string
  name: string
  price: number
  image: string
  category: "incense" | "clothing"
  description: string
  featured?: boolean
  sizes?: string[]
}

const products: Product[] = [
  {
    id: "1",
    name: "product.oud",
    price: 24.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "incense",
    description: "product.oud.desc",
    featured: true,
  },
  {
    id: "2",
    name: "product.frankincense",
    price: 18.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "incense",
    description: "product.frankincense.desc",
    featured: true,
  },
  {
    id: "5",
    name: "product.sandalwood",
    price: 15.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "incense",
    description: "product.sandalwood.desc",
    featured: true,
  },
  {
    id: "3",
    name: "Blue Thobe",
    price: 39.99,
    image: "/images/blue-kurta-1.png",
    category: "clothing",
    description: "Classic blue thobe with traditional button details and comfortable fit",
    featured: true,
    sizes: ["54", "56", "58", "60", "62", "64"],
  },
  {
    id: "4",
    name: "Gray Thobe",
    price: 39.99,
    image: "/images/gray-kurta.png",
    category: "clothing",
    description: "Elegant gray thobe perfect for casual and formal occasions",
    featured: true,
    sizes: ["54", "56", "58", "60", "62", "64"],
  },
  {
    id: "6",
    name: "Navy Thobe",
    price: 39.99,
    image: "/images/blue-kurta-2.png",
    category: "clothing",
    description: "Premium navy blue thobe with refined styling and quality fabric",
    featured: true,
    sizes: ["54", "56", "58", "60", "62", "64"],
  },
  {
    id: "7",
    name: "Tan Thobe",
    price: 39.99,
    image: "/images/tan-kurta.png",
    category: "clothing",
    description: "Warm tan colored thobe with traditional craftsmanship",
    featured: true,
    sizes: ["54", "56", "58", "60", "62", "64"],
  },
  {
    id: "8",
    name: "White Thobe Pants",
    price: 39.99,
    image: "/images/white-thobe-pants.png",
    category: "clothing",
    description: "Traditional white thobe pants with comfortable fit and authentic styling",
    featured: true,
    sizes: ["18r", "18k", "20r", "20k", "22r", "22k", "24r", "24k"],
  },
]

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | "incense" | "clothing">("all")
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { cartItems, addToCart, updateQuantity, getCartItemCount } = useCart()
  const { t } = useI18n()

  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    // Reset category to "all" when searching
    if (query.trim()) {
      setSelectedCategory("all")

      // Scroll to search results section
      setTimeout(() => {
        const searchResultsSection = document.getElementById("search-results-section")
        if (searchResultsSection) {
          const headerOffset = 180 // Account for fixed header
          const elementPosition = searchResultsSection.getBoundingClientRect().top
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          })
        }
      }, 100) // Small delay to ensure DOM updates
    }
  }

  const handleLogoClick = () => {
    // Reset search and category when going home
    setSearchQuery("")
    setSelectedCategory("all")
  }

  // Add search filtering logic
  const getFilteredProducts = () => {
    let filtered =
      selectedCategory === "all" ? products : products.filter((product) => product.category === selectedCategory)

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = products.filter((product) => {
        const translatedName = t(product.name).toLowerCase()
        const translatedDesc = t(product.description).toLowerCase()
        return (
          translatedName.includes(query) ||
          translatedDesc.includes(query) ||
          product.category.toLowerCase().includes(query)
        )
      })
    }

    return filtered
  }

  const filteredProducts = getFilteredProducts()

  const handleAddToCart = (product: Product, selectedSize?: string) => {
    // Create a unique ID that includes size for clothing items
    const uniqueId = product.sizes && selectedSize ? `${product.id}-${selectedSize}` : product.id

    addToCart({
      id: uniqueId,
      name: t(product.name),
      price: product.price,
      quantity: 1,
      image: product.image,
      size: selectedSize,
    })
  }

  // Get products from each category for the featured section
  const incenseProducts = products.filter((product) => product.category === "incense").slice(0, 3)
  const clothingProducts = products.filter((product) => product.category === "clothing").slice(0, 5) // Updated to show 5 clothing products
  const featuredProducts = [...incenseProducts, ...clothingProducts]

  return (
    <SidebarProvider defaultOpen={false}>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <AppSidebar
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          cartItems={cartItems}
          onCartToggle={() => setIsCartOpen(!isCartOpen)}
        />
        <div className="flex-1 flex flex-col">
          <Header
            cartItemCount={getCartItemCount()}
            onCartToggle={() => setIsCartOpen(!isCartOpen)}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onSearch={handleSearch}
            searchQuery={searchQuery}
            onLogoClick={handleLogoClick}
          />

          {/* Main Content - Starting with Products */}
          <main className="flex-1 pt-32 sm:pt-36 lg:pt-40">
            {/* Hero Banner with Slideshow */}
            {!searchQuery.trim() && selectedCategory === "all" && <HeroBanner />}

            {/* Featured Products Section - Hide during search */}
            {!searchQuery.trim() && selectedCategory === "all" && (
              <FeaturedProducts products={featuredProducts} onAddToCart={handleAddToCart} />
            )}

            {/* Search Results or All Products Section */}
            <div
              className={`px-6 py-12 ${
                selectedCategory === "all" && !searchQuery.trim()
                  ? "bg-gradient-to-br from-[#1a3d2e] via-[#2d5a47] to-[#1a3d2e]"
                  : ""
              }`}
              id="search-results-section"
            >
              {searchQuery.trim() && (
                <div className="mb-8 text-center">
                  <button
                    onClick={() => {
                      setSearchQuery("")
                      setSelectedCategory("all")
                    }}
                    className="text-[#2d5a47] hover:text-[#1a3d2e] font-medium underline"
                  >
                    ← Clear search and show all products
                  </button>
                </div>
              )}

              <ProductGrid
                products={filteredProducts}
                selectedCategory={selectedCategory}
                onAddToCart={handleAddToCart}
                searchQuery={searchQuery}
              />
            </div>

            {/* Trust Indicators */}
            <div className="bg-gradient-to-r from-green-100 to-emerald-100 py-8 sm:py-16 mt-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-4 gap-2 sm:gap-8 text-center">
                  <div className="space-y-1 sm:space-y-3">
                    <div className="w-8 h-8 sm:w-16 sm:h-16 bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] rounded-full flex items-center justify-center mx-auto">
                      <span className="text-sm sm:text-2xl text-white">🚚</span>
                    </div>
                    <h3 className="font-bold text-[#1a3d2e] text-xs sm:text-base">{t("trust.freeShipping")}</h3>
                    <p className="text-[#2d5a47] text-xs sm:text-sm hidden sm:block">On all orders nationwide</p>
                  </div>
                  <div className="space-y-1 sm:space-y-3">
                    <div className="w-8 h-8 sm:w-16 sm:h-16 bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] rounded-full flex items-center justify-center mx-auto">
                      <span className="text-sm sm:text-2xl text-white">✨</span>
                    </div>
                    <h3 className="font-bold text-[#1a3d2e] text-xs sm:text-base">{t("trust.authentic")}</h3>
                    <p className="text-[#2d5a47] text-xs sm:text-sm hidden sm:block">Handcrafted by skilled artisans</p>
                  </div>
                  <div className="space-y-1 sm:space-y-3">
                    <div className="w-8 h-8 sm:w-16 sm:h-16 bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] rounded-full flex items-center justify-center mx-auto">
                      <span className="text-sm sm:text-2xl text-white">🔒</span>
                    </div>
                    <h3 className="font-bold text-[#1a3d2e] text-xs sm:text-base">{t("trust.secure")}</h3>
                    <p className="text-[#2d5a47] text-xs sm:text-sm hidden sm:block">{t("trust.secureDesc")}</p>
                  </div>
                  <div className="space-y-1 sm:space-y-3">
                    <div className="w-8 h-8 sm:w-16 sm:h-16 bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] rounded-full flex items-center justify-center mx-auto">
                      <span className="text-sm sm:text-2xl text-white">💬</span>
                    </div>
                    <h3 className="font-bold text-[#1a3d2e] text-xs sm:text-base">{t("trust.support")}</h3>
                    <p className="text-[#2d5a47] text-xs sm:text-sm hidden sm:block">{t("trust.supportDesc")}</p>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
        <Cart
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onUpdateQuantity={updateQuantity}
        />
      </div>
    </SidebarProvider>
  )
}
