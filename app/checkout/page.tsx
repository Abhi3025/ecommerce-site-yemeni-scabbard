"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Truck, CreditCard, AlertCircle, Edit3, MapPin, Mail, Phone, User } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Image from "next/image"
import Link from "next/link"
import { createPaymentIntent } from "@/actions/payment-actions"
import { StripeCheckoutForm } from "@/components/stripe-checkout-form"
import { useCart } from "@/lib/cart-context"
import type { ShippingDetails } from "@/lib/types"
import { useI18n } from "@/lib/i18n-context"

export default function CheckoutPage() {
  const { cartItems, isLoaded } = useCart()
  const [step, setStep] = useState<"shipping" | "payment">("shipping")
  const [clientSecret, setClientSecret] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string>("")
  const [shippingDetails, setShippingDetails] = useState<ShippingDetails>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "United States",
  })

  const { t, isRTL } = useI18n()

  // Wait for cart to load before checking if it's empty
  useEffect(() => {
    if (isLoaded && cartItems.length === 0) {
      // Add a small delay to prevent flash
      const timer = setTimeout(() => {
        window.location.href = "/"
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [cartItems, isLoaded])

  // Show loading while cart is being loaded
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a3d2e] mx-auto mb-4"></div>
          <p className="text-[#2d5a47]">Loading checkout...</p>
        </div>
      </div>
    )
  }

  // Show empty cart message if cart is empty after loading
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#1a3d2e] mb-4">Your cart is empty</h1>
          <p className="text-[#2d5a47] mb-6">Add some items to your cart before checking out.</p>
          <Link href="/">
            <Button className="bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] text-white">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    )
  }

  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  const shipping = 0 // Free shipping
  const tax = subtotal * 0.08 // 8% tax
  const total = subtotal + shipping + tax

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setShippingDetails((prev) => ({ ...prev, [name]: value }))
  }

  const handleShippingSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      const result = await createPaymentIntent(cartItems, shippingDetails)

      if (result.success && result.clientSecret) {
        setClientSecret(result.clientSecret)
        setStep("payment")
      } else {
        setError(result.error || "Failed to initialize payment")
      }
    } catch (err) {
      console.error("Error creating payment intent:", err)
      setError("An unexpected error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const handleEditShipping = () => {
    setStep("shipping")
    setClientSecret("")
    setError("")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#1a3d2e] via-[#2d5a47] to-[#1a3d2e] text-white py-6 shadow-xl">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2 text-green-200 hover:text-white transition-colors">
                <ArrowLeft className="h-5 w-5" />
                <span className="font-medium">{t("checkout.backToShop")}</span>
              </Link>
              <div className="w-px h-6 bg-green-300"></div>
              <div className="flex items-center gap-3">
                <Image
                  src="/images/new-logo.jpg"
                  alt="Yemeni Scabbard Logo"
                  width={40}
                  height={40}
                  className="rounded-lg"
                />
                <div>
                  <div className="font-bold text-lg">YEMENI SCABBARD</div>
                  <div className="text-yellow-300 text-xs">
                    {step === "shipping" ? t("checkout.shippingDetails") : t("checkout.secureCheckout")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Progress Indicator */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center gap-4">
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-full ${
                step === "shipping" ? "bg-[#1a3d2e] text-white" : "bg-green-200 text-[#1a3d2e]"
              }`}
            >
              <Truck className="h-4 w-4" />
              <span className="font-medium">Shipping</span>
            </div>
            <div className="w-8 h-px bg-[#1a3d2e]/30"></div>
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-full ${
                step === "payment" ? "bg-[#1a3d2e] text-white" : "bg-gray-200 text-gray-500"
              }`}
            >
              <CreditCard className="h-4 w-4" />
              <span className="font-medium">Payment</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {error && (
              <Alert className="border-red-500 bg-red-50">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">{error}</AlertDescription>
              </Alert>
            )}

            {/* Shipping Details Summary - Show on Payment Step */}
            {step === "payment" && (
              <Card className="border-2 border-[#1a3d2e]/20 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-green-100 to-emerald-100 border-b border-[#1a3d2e]/20">
                  <CardTitle className="flex items-center justify-between text-[#1a3d2e]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] rounded-full flex items-center justify-center">
                        <MapPin className="h-5 w-5 text-white" />
                      </div>
                      Shipping Details
                    </div>
                    <Button
                      onClick={handleEditShipping}
                      variant="outline"
                      size="sm"
                      className="border-[#1a3d2e] text-[#1a3d2e] hover:bg-[#1a3d2e] hover:text-white bg-transparent"
                    >
                      <Edit3 className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Personal Information */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-[#1a3d2e] flex items-center gap-2">
                        <User className="h-4 w-4" />
                        Personal Information
                      </h4>
                      <div className="space-y-2 pl-6">
                        <div>
                          <span className="text-sm text-[#2d5a47]">Name:</span>
                          <div className="font-medium text-[#1a3d2e]">
                            {shippingDetails.firstName} {shippingDetails.lastName}
                          </div>
                        </div>
                        <div>
                          <span className="text-sm text-[#2d5a47] flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            Email:
                          </span>
                          <div className="font-medium text-[#1a3d2e]">{shippingDetails.email}</div>
                        </div>
                        <div>
                          <span className="text-sm text-[#2d5a47] flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            Phone:
                          </span>
                          <div className="font-medium text-[#1a3d2e]">{shippingDetails.phone}</div>
                        </div>
                      </div>
                    </div>

                    {/* Shipping Address */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-[#1a3d2e] flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        Shipping Address
                      </h4>
                      <div className="space-y-2 pl-6">
                        <div className="font-medium text-[#1a3d2e]">{shippingDetails.address}</div>
                        <div className="text-[#2d5a47]">
                          {shippingDetails.city}, {shippingDetails.state} {shippingDetails.zipCode}
                        </div>
                        <div className="text-[#2d5a47]">{shippingDetails.country}</div>
                      </div>
                    </div>
                  </div>

                  {/* Delivery Information */}
                  <div className="mt-6 pt-4 border-t border-[#1a3d2e]/20">
                    <div className="bg-green-50 rounded-lg p-4 border border-[#1a3d2e]/20">
                      <div className="flex items-center gap-2 text-[#1a3d2e] mb-2">
                        <Truck className="h-4 w-4" />
                        <span className="font-semibold">Delivery Information</span>
                      </div>
                      <div className="text-sm text-[#2d5a47]">
                        <div>• Free shipping nationwide</div>
                        <div>• Estimated delivery: 3-5 business days</div>
                        <div>• Tracking information will be sent to your email</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {step === "shipping" ? (
              /* Shipping Form */
              <Card className="border-2 border-[#1a3d2e]/20 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-green-100 to-emerald-100 border-b border-[#1a3d2e]/20">
                  <CardTitle className="flex items-center gap-3 text-[#1a3d2e]">
                    <div className="w-10 h-10 bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] rounded-full flex items-center justify-center">
                      <Truck className="h-5 w-5 text-white" />
                    </div>
                    {t("checkout.shippingInfo")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <form onSubmit={handleShippingSubmit} className="space-y-6">
                    <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                      <div className="space-y-2">
                        <Label htmlFor="firstName" className="text-[#1a3d2e] font-medium">
                          {t("checkout.firstName")} *
                        </Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          value={shippingDetails.firstName}
                          onChange={handleInputChange}
                          required
                          className="border-2 border-[#1a3d2e]/30 focus:border-[#1a3d2e] rounded-xl"
                          placeholder="Enter your first name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName" className="text-[#1a3d2e] font-medium">
                          {t("checkout.lastName")} *
                        </Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          value={shippingDetails.lastName}
                          onChange={handleInputChange}
                          required
                          className="border-2 border-[#1a3d2e]/30 focus:border-[#1a3d2e] rounded-xl"
                          placeholder="Enter your last name"
                        />
                      </div>
                    </div>

                    <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-[#1a3d2e] font-medium">
                          {t("checkout.email")} *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={shippingDetails.email}
                          onChange={handleInputChange}
                          required
                          className="border-2 border-[#1a3d2e]/30 focus:border-[#1a3d2e] rounded-xl"
                          placeholder="Enter your email address"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-[#1a3d2e] font-medium">
                          {t("checkout.phone")} *
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={shippingDetails.phone}
                          onChange={handleInputChange}
                          required
                          className="border-2 border-[#1a3d2e]/30 focus:border-[#1a3d2e] rounded-xl"
                          placeholder="Enter your phone number"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address" className="text-[#1a3d2e] font-medium">
                        {t("checkout.address")} *
                      </Label>
                      <Input
                        id="address"
                        name="address"
                        value={shippingDetails.address}
                        onChange={handleInputChange}
                        required
                        className="border-2 border-[#1a3d2e]/30 focus:border-[#1a3d2e] rounded-xl"
                        placeholder="Enter your street address"
                      />
                    </div>

                    <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                      <div className="space-y-2">
                        <Label htmlFor="city" className="text-[#1a3d2e] font-medium">
                          {t("checkout.city")} *
                        </Label>
                        <Input
                          id="city"
                          name="city"
                          value={shippingDetails.city}
                          onChange={handleInputChange}
                          required
                          className="border-2 border-[#1a3d2e]/30 focus:border-[#1a3d2e] rounded-xl"
                          placeholder="Enter your city"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="state" className="text-[#1a3d2e] font-medium">
                          {t("checkout.state")} *
                        </Label>
                        <select
                          id="state"
                          name="state"
                          value={shippingDetails.state}
                          onChange={handleInputChange}
                          required
                          className="w-full px-3 py-2 border-2 border-[#1a3d2e]/30 focus:border-[#1a3d2e] rounded-xl bg-white text-[#1a3d2e]"
                        >
                          <option value="">{t("checkout.selectState")}</option>
                          <option value="AL">Alabama</option>
                          <option value="AK">Alaska</option>
                          <option value="AZ">Arizona</option>
                          <option value="AR">Arkansas</option>
                          <option value="CA">California</option>
                          <option value="CO">Colorado</option>
                          <option value="CT">Connecticut</option>
                          <option value="DE">Delaware</option>
                          <option value="DC">District of Columbia</option>
                          <option value="FL">Florida</option>
                          <option value="GA">Georgia</option>
                          <option value="HI">Hawaii</option>
                          <option value="ID">Idaho</option>
                          <option value="IL">Illinois</option>
                          <option value="IN">Indiana</option>
                          <option value="IA">Iowa</option>
                          <option value="KS">Kansas</option>
                          <option value="KY">Kentucky</option>
                          <option value="LA">Louisiana</option>
                          <option value="ME">Maine</option>
                          <option value="MD">Maryland</option>
                          <option value="MA">Massachusetts</option>
                          <option value="MI">Michigan</option>
                          <option value="MN">Minnesota</option>
                          <option value="MS">Mississippi</option>
                          <option value="MO">Missouri</option>
                          <option value="MT">Montana</option>
                          <option value="NE">Nebraska</option>
                          <option value="NV">Nevada</option>
                          <option value="NH">New Hampshire</option>
                          <option value="NJ">New Jersey</option>
                          <option value="NM">New Mexico</option>
                          <option value="NY">New York</option>
                          <option value="NC">North Carolina</option>
                          <option value="ND">North Dakota</option>
                          <option value="OH">Ohio</option>
                          <option value="OK">Oklahoma</option>
                          <option value="OR">Oregon</option>
                          <option value="PA">Pennsylvania</option>
                          <option value="RI">Rhode Island</option>
                          <option value="SC">South Carolina</option>
                          <option value="SD">South Dakota</option>
                          <option value="TN">Tennessee</option>
                          <option value="TX">Texas</option>
                          <option value="UT">Utah</option>
                          <option value="VT">Vermont</option>
                          <option value="VA">Virginia</option>
                          <option value="WA">Washington</option>
                          <option value="WV">West Virginia</option>
                          <option value="WI">Wisconsin</option>
                          <option value="WY">Wyoming</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="zipCode" className="text-[#1a3d2e] font-medium">
                          {t("checkout.zipCode")} *
                        </Label>
                        <Input
                          id="zipCode"
                          name="zipCode"
                          value={shippingDetails.zipCode}
                          onChange={handleInputChange}
                          required
                          className="border-2 border-[#1a3d2e]/30 focus:border-[#1a3d2e] rounded-xl"
                          placeholder="Enter your ZIP code"
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] hover:from-[#2d5a47] hover:to-[#1a3d2e] text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      {isLoading ? (
                        <div className="flex items-center gap-3">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          {t("checkout.processing")}
                        </div>
                      ) : (
                        t("checkout.continueToPayment")
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            ) : (
              /* Payment Form */
              clientSecret && <StripeCheckoutForm clientSecret={clientSecret} total={total} />
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="border-2 border-[#1a3d2e]/20 shadow-xl sticky top-6">
              <CardHeader className="bg-gradient-to-r from-green-100 to-emerald-100 border-b border-[#1a3d2e]/20">
                <CardTitle className="text-[#1a3d2e]">{t("checkout.orderSummary")}</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {/* Cart Items */}
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-4 p-4 bg-green-50 rounded-xl border border-[#1a3d2e]/20">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        width={60}
                        height={60}
                        className="rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-[#1a3d2e] text-sm line-clamp-2">{item.name}</h4>
                        {item.size && (
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-[#2d5a47]">Size:</span>
                            <Badge className="bg-[#1a3d2e] text-white text-xs px-2 py-1">{item.size}</Badge>
                          </div>
                        )}
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-[#2d5a47] text-sm">Qty: {item.quantity}</span>
                          <span className="font-bold text-[#1a3d2e]">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator className="bg-[#1a3d2e]/20" />

                {/* Order Totals */}
                <div className="space-y-3">
                  <div className="flex justify-between text-[#2d5a47]">
                    <span>Subtotal:</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#2d5a47]">
                    <span>Shipping:</span>
                    <span className="text-green-600 font-semibold">Free</span>
                  </div>
                  <div className="flex justify-between text-[#2d5a47]">
                    <span>Tax:</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <Separator className="bg-[#1a3d2e]/20" />
                  <div className="flex justify-between text-xl font-bold text-[#1a3d2e]">
                    <span>{t("cart.total")}:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl p-4 border border-[#1a3d2e]/20">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-[#1a3d2e] text-sm">
                      <Truck className="h-4 w-4" />
                      <span>Free Shipping Nationwide</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
