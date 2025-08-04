"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingBag, ArrowRight, Users, Star, Sparkles, Crown, Globe } from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"
import { useI18n } from "@/lib/i18n-context"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const { t, isRTL } = useI18n()

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 overflow-hidden">
      {/* Traditional Arabic Pattern Background */}
      <div className="absolute inset-0">
        {/* Large Geometric Pattern */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" viewBox="0 0 400 400">
            <defs>
              <pattern id="arabic-star" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                {/* 8-pointed Islamic Star */}
                <path
                  d="M50,10 L60,30 L80,30 L65,45 L70,65 L50,55 L30,65 L35,45 L20,30 L40,30 Z"
                  fill="currentColor"
                  className="text-[#1a3d2e]"
                />
                {/* Interlacing Pattern */}
                <path
                  d="M25,25 Q50,15 75,25 Q85,50 75,75 Q50,85 25,75 Q15,50 25,25 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-[#2d5a47]"
                />
              </pattern>
            </defs>
            <rect width="400" height="400" fill="url(#arabic-star)" />
          </svg>
        </div>

        {/* Ornamental Corners */}
        <div className="absolute top-0 left-0 w-64 h-64">
          <svg viewBox="0 0 200 200" className="w-full h-full opacity-8">
            <path d="M0,0 Q50,25 100,0 Q125,50 100,100 Q50,125 0,100 Q-25,50 0,0 Z" fill="url(#cornerGradient)" />
            <defs>
              <linearGradient id="cornerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1a3d2e" />
                <stop offset="100%" stopColor="#2d5a47" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="absolute top-0 right-0 w-64 h-64 transform rotate-90">
          <svg viewBox="0 0 200 200" className="w-full h-full opacity-8">
            <path d="M0,0 Q50,25 100,0 Q125,50 100,100 Q50,125 0,100 Q-25,50 0,0 Z" fill="url(#cornerGradient2)" />
            <defs>
              <linearGradient id="cornerGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1a3d2e" />
                <stop offset="100%" stopColor="#2d5a47" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Floating Arabesque Elements */}
        <div className="absolute top-1/4 right-1/4 w-32 h-32 opacity-15 animate-pulse">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path
              d="M50,10 C70,10 90,30 90,50 C90,70 70,90 50,90 C30,90 10,70 10,50 C10,30 30,10 50,10 Z M50,25 C60,25 75,35 75,50 C75,65 60,75 50,75 C40,75 25,65 25,50 C25,35 40,25 50,25 Z"
              fill="currentColor"
              className="text-[#2d5a47]"
            />
          </svg>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20">
        {/* Main Hero Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[80vh]">
          {/* Left Content - 7 columns */}
          <div
            className={`lg:col-span-7 space-y-10 transition-all duration-1000 delay-300 ${
              isVisible ? "translate-x-0 opacity-100" : `${isRTL ? "translate-x-20" : "-translate-x-20"} opacity-0`
            }`}
          >
            {/* Traditional Badge */}
            <div className="flex items-center gap-6">
              <Badge className="bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] text-green-50 px-6 py-3 text-sm font-medium border border-[#1a3d2e] shadow-lg">
                <Sparkles className="w-4 h-4 mr-2" />
                {t("hero.badge")}
              </Badge>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-yellow-600 fill-current"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  />
                ))}
                <span className="text-[#1a3d2e] text-sm ml-2 font-medium">{t("hero.trusted")}</span>
              </div>
            </div>

            {/* Arabic Calligraphy Style Typography */}
            <div className="space-y-8">
              <div className="relative">
                <h1 className="text-6xl lg:text-7xl font-bold text-[#1a3d2e] leading-none tracking-wide font-serif">
                  {t("hero.heritage")}
                </h1>
                <h1 className="text-6xl lg:text-7xl font-bold text-[#2d5a47] leading-none tracking-wide font-serif mt-2">
                  {t("hero.yemeni")}
                </h1>
                <div className="absolute -top-4 -right-4 w-12 h-12 border-4 border-yellow-600 rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-yellow-600 rounded-full"></div>
                </div>
              </div>

              <h2 className="text-4xl lg:text-5xl font-bold text-[#1a3d2e] leading-tight font-serif">
                <span className="relative">
                  {t("hero.title")}
                  <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] rounded-full"></div>
                </span>
                <br />
                <span className="text-[#2d5a47] italic">{t("hero.subtitle")}</span>
              </h2>

              <p className="text-lg text-[#1a3d2e] leading-relaxed max-w-2xl font-medium">{t("hero.description")}</p>
            </div>

            {/* Clickable "Explore Our Products" section */}
            <div className="space-y-4">
              <button
                onClick={() => {
                  const incenseSection = document.getElementById("incense-section")
                  if (incenseSection) {
                    const headerOffset = 180 // Account for fixed header
                    const elementPosition = incenseSection.getBoundingClientRect().top
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset

                    window.scrollTo({
                      top: offsetPosition,
                      behavior: "smooth",
                    })
                  }
                }}
                className="text-left group cursor-pointer hover:scale-105 transition-all duration-300"
              >
                <h1 className="text-4xl lg:text-6xl font-bold font-serif leading-tight group-hover:text-yellow-300 transition-colors duration-300">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-200 group-hover:from-yellow-300 group-hover:to-yellow-100">
                    Explore Our Products
                  </span>
                </h1>
                <p className="text-xl lg:text-2xl text-green-100 leading-relaxed group-hover:text-white transition-colors duration-300 mt-2">
                  Discover authentic Yemeni heritage through our curated collection
                </p>
                <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-sm text-yellow-300">Click to explore Premium Incense</span>
                  <svg
                    className="w-4 h-4 text-yellow-300 animate-bounce"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
              </button>
            </div>

            {/* Traditional Stats with Arabic Numerals */}
            <div className="grid grid-cols-3 gap-6 py-8">
              <div className="group cursor-pointer">
                <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 border-2 border-[#1a3d2e]/30 hover:border-[#1a3d2e] transition-all duration-300 hover:scale-105 shadow-lg">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                      <Globe className="w-8 h-8 text-green-50" />
                    </div>
                    <div className="text-3xl font-bold text-[#1a3d2e] font-serif">50+</div>
                    <div className="text-[#2d5a47] text-sm font-medium">{t("hero.stats.states")}</div>
                  </div>
                </div>
              </div>

              <div className="group cursor-pointer">
                <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 border-2 border-[#1a3d2e]/30 hover:border-[#1a3d2e] transition-all duration-300 hover:scale-105 shadow-lg">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-[#2d5a47] to-[#1a3d2e] rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                      <Users className="w-8 h-8 text-green-50" />
                    </div>
                    <div className="text-3xl font-bold text-[#1a3d2e] font-serif">5000+</div>
                    <div className="text-[#2d5a47] text-sm font-medium">{t("hero.stats.customers")}</div>
                  </div>
                </div>
              </div>

              <div className="group cursor-pointer">
                <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 border-2 border-[#1a3d2e]/30 hover:border-[#1a3d2e] transition-all duration-300 hover:scale-105 shadow-lg">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                      <Crown className="w-8 h-8 text-green-50" />
                    </div>
                    <div className="text-3xl font-bold text-[#1a3d2e] font-serif">100%</div>
                    <div className="text-[#2d5a47] text-sm font-medium">{t("hero.stats.authentic")}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Traditional CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="group relative bg-gradient-to-r from-[#1a3d2e] via-[#2d5a47] to-[#1a3d2e] hover:from-[#2d5a47] hover:via-[#1a3d2e] hover:to-[#2d5a47] text-green-50 px-8 py-6 text-lg font-bold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border-2 border-[#1a3d2e] rounded-xl"
              >
                <ShoppingBag className="mr-3 h-6 w-6" />
                {t("hero.cta.explore")}
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 rounded-full border-2 border-green-50"></div>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="group bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-[#1a3d2e] text-[#1a3d2e] hover:bg-gradient-to-r hover:from-[#1a3d2e] hover:to-[#2d5a47] hover:text-green-50 px-8 py-6 text-lg font-bold transition-all duration-300 transform hover:scale-105 rounded-xl shadow-lg"
              >
                <span className="mr-3">{t("hero.cta.story")}</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>

          {/* Right Content - 5 columns */}
          <div
            className={`lg:col-span-5 flex flex-col items-center space-y-8 transition-all duration-1000 delay-500 ${isVisible ? "translate-x-0 opacity-100" : "translate-x-20 opacity-0"}`}
          >
            {/* Traditional Product Showcase */}
            <div className="relative group">
              {/* Ornamental Frame */}
              <div className="absolute -inset-8 rounded-full border-4 border-[#1a3d2e]/30 opacity-30"></div>
              <div className="absolute -inset-4 rounded-full border-2 border-[#2d5a47]/50 opacity-50"></div>

              {/* Main Product Image with Traditional Frame */}
              <div className="relative bg-gradient-to-br from-green-100 via-emerald-100 to-teal-100 rounded-3xl p-8 border-4 border-[#1a3d2e]/40 shadow-2xl">
                {/* Corner Decorations */}
                <div className="absolute top-2 left-2 w-8 h-8 border-l-4 border-t-4 border-[#1a3d2e] rounded-tl-lg"></div>
                <div className="absolute top-2 right-2 w-8 h-8 border-r-4 border-t-4 border-[#1a3d2e] rounded-tr-lg"></div>
                <div className="absolute bottom-2 left-2 w-8 h-8 border-l-4 border-b-4 border-[#1a3d2e] rounded-bl-lg"></div>
                <div className="absolute bottom-2 right-2 w-8 h-8 border-r-4 border-b-4 border-[#1a3d2e] rounded-br-lg"></div>

                <Image
                  src="/images/incense-burner.png"
                  alt="Premium Yemeni Incense Burner"
                  width={350}
                  height={350}
                  className="object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500 shadow-xl"
                />

                {/* Traditional Badge */}
                <div className="absolute bottom-4 left-4 right-4">
                  <Badge className="w-full justify-center bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] text-green-50 backdrop-blur-sm border-2 border-[#1a3d2e] py-3 rounded-xl">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Premium Handcrafted
                  </Badge>
                </div>

                {/* Decorative Elements */}
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-2 h-2 bg-yellow-600 rounded-full"
                      style={{
                        left: `${25 + i * 20}%`,
                        top: `${15 + i * 15}%`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Traditional Feature Cards */}
            <div className="grid grid-cols-2 gap-4 w-full max-w-md">
              <div className="bg-gradient-to-br from-green-200 to-emerald-200 rounded-2xl p-4 border-2 border-[#1a3d2e]/40 hover:scale-105 transition-all duration-300 cursor-pointer shadow-lg">
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] rounded-xl mx-auto mb-2 flex items-center justify-center shadow-md">
                    <span className="text-green-50 font-bold text-lg">🔥</span>
                  </div>
                  <div className="text-[#1a3d2e] font-bold text-sm">Premium Incense</div>
                  <div className="text-[#2d5a47] text-xs">Premium Incense</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-200 to-emerald-200 rounded-2xl p-4 border-2 border-[#1a3d2e]/40 hover:scale-105 transition-all duration-300 cursor-pointer shadow-lg">
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#2d5a47] to-[#1a3d2e] rounded-xl mx-auto mb-2 flex items-center justify-center shadow-md">
                    <span className="text-green-50 font-bold text-lg">👘</span>
                  </div>
                  <div className="text-[#1a3d2e] font-bold text-sm">Traditional Wear</div>
                  <div className="text-[#2d5a47] text-xs">Traditional Wear</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Traditional Collection Preview */}
        <div
          className={`mt-24 transition-all duration-1000 delay-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
        >
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-[#1a3d2e] mb-4 font-serif">
              Curated{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47]">
                Collections
              </span>
            </h3>
            <p className="text-[#1a3d2e] max-w-2xl mx-auto text-lg font-medium">
              Each piece tells a story of Yemeni craftsmanship passed down through generations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Sacred Incense",
                desc: "Frankincense & Oud",
                color: "from-[#1a3d2e] to-[#2d5a47]",
                icon: "🕯️",
                arabicTitle: "Sacred Incense",
              },
              {
                title: "Traditional Clothing",
                desc: "Robes & Accessories",
                color: "from-[#2d5a47] to-[#1a3d2e]",
                icon: "👘",
                arabicTitle: "Traditional Wear",
              },
              {
                title: "Artisan Crafts",
                desc: "Handmade Treasures",
                color: "from-[#1a3d2e] to-[#2d5a47]",
                icon: "🎨",
                arabicTitle: "Artisan Crafts",
              },
            ].map((item, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl p-8 border-2 border-[#1a3d2e]/30 hover:border-[#1a3d2e] transition-all duration-300 hover:scale-105 hover:-translate-y-2 shadow-xl">
                  <div
                    className={`w-20 h-20 bg-gradient-to-r ${item.color} rounded-2xl flex items-center justify-center mb-6 mx-auto text-3xl shadow-lg border-2 border-green-200`}
                  >
                    {item.icon}
                  </div>
                  <h4 className="text-xl font-bold text-[#1a3d2e] mb-2 text-center font-serif">{item.title}</h4>
                  <h5 className="text-lg font-semibold text-[#2d5a47] mb-3 text-center">{item.arabicTitle}</h5>
                  <p className="text-[#2d5a47] text-center mb-4 font-medium">{item.desc}</p>
                  <div className="text-center">
                    <span className="text-[#1a3d2e] text-sm font-bold group-hover:text-[#2d5a47] transition-colors">
                      Explore Collection →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
