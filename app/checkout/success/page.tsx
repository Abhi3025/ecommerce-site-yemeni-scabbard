"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Package, Truck, Mail, Download, ArrowRight, Home, Clock } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { getOrderByOrderNumber } from "@/lib/mock-data"
import type { DatabaseOrder } from "@/lib/types"
import { useI18n } from "@/lib/i18n-context"

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams()
  const orderNumber = searchParams.get("orderNumber")
  const paymentIntentId = searchParams.get("paymentIntentId")
  const [isVisible, setIsVisible] = useState(false)
  const [order, setOrder] = useState<DatabaseOrder | null>(null)
  const [loading, setLoading] = useState(true)

  const { t } = useI18n()

  useEffect(() => {
    setIsVisible(true)

    if (orderNumber) {
      fetchOrderDetails(orderNumber)
    } else {
      setLoading(false)
    }
  }, [orderNumber])

  const fetchOrderDetails = async (orderNum: string) => {
    try {
      const orderData = await getOrderByOrderNumber(orderNum)
      if (orderData) {
        setOrder(orderData)
      }
    } catch (error) {
      console.error("Error fetching order details:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a3d2e] mx-auto mb-4"></div>
          <p className="text-[#2d5a47]">Loading order details...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#1a3d2e] via-[#2d5a47] to-[#1a3d2e] text-white py-6 shadow-xl">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-center">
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
                <div className="text-yellow-300 text-xs">Order Confirmation</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {/* Success Message */}
          <Card className="border-2 border-green-500 shadow-2xl mb-8">
            <CardContent className="p-8 text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                <CheckCircle className="h-10 w-10 text-white" />
              </div>

              <h1 className="text-3xl lg:text-4xl font-bold text-[#1a3d2e] mb-4 font-serif">{t("success.title")} 🎉</h1>

              <p className="text-lg text-[#2d5a47] mb-6 max-w-2xl mx-auto">{t("success.description")}</p>

              <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-6 border-2 border-[#1a3d2e]/20 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-sm text-[#2d5a47] mb-2">{t("success.orderNumber")}</div>
                    <div className="text-xl font-bold text-[#1a3d2e] font-mono tracking-wider">
                      #{order?.orderNumber || orderNumber || "YS-123456"}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-[#2d5a47] mb-2">{t("success.orderStatus")}</div>
                    <Badge className="bg-green-200 text-[#1a3d2e] text-sm px-3 py-1">
                      <Clock className="h-3 w-3 mr-1" />
                      {order?.status || "CONFIRMED"}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/">
                  <Button className="bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] hover:from-[#2d5a47] hover:to-[#1a3d2e] text-white font-bold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                    <Home className="h-4 w-4 mr-2" />
                    {t("success.continueShopping")}
                  </Button>
                </Link>

                <Button
                  variant="outline"
                  className="border-2 border-[#1a3d2e] text-[#1a3d2e] hover:bg-[#1a3d2e] hover:text-white font-bold px-8 py-3 rounded-xl transition-all duration-300 bg-transparent"
                >
                  <Download className="h-4 w-4 mr-2" />
                  {t("success.downloadReceipt")}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Order Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Shipping Information */}
            <Card className="border-2 border-[#1a3d2e]/20 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-green-100 to-emerald-100 border-b border-[#1a3d2e]/20">
                <CardTitle className="flex items-center gap-3 text-[#1a3d2e]">
                  <div className="w-10 h-10 bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] rounded-full flex items-center justify-center">
                    <Truck className="h-5 w-5 text-white" />
                  </div>
                  {t("success.shippingDetails")}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-3">
                  <div>
                    <div className="text-sm text-[#2d5a47]">Delivery Address</div>
                    <div className="font-semibold text-[#1a3d2e]">
                      {order ? `${order.customer.firstName} ${order.customer.lastName}` : "John Doe"}
                    </div>
                    <div className="text-[#2d5a47]">{order?.address.address || "123 Main Street, Apt 4B"}</div>
                    <div className="text-[#2d5a47]">
                      {order
                        ? `${order.address.city}, ${order.address.state} ${order.address.zipCode}`
                        : "New York, NY 10001"}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#1a3d2e]/20">
                    <div className="text-sm text-[#2d5a47]">Contact Information</div>
                    <div className="font-semibold text-[#1a3d2e]">{order?.customer.email || "customer@email.com"}</div>
                    {order?.customer.phone && <div className="text-[#2d5a47]">{order.customer.phone}</div>}
                  </div>

                  <div className="pt-3 border-t border-[#1a3d2e]/20">
                    <div className="text-sm text-[#2d5a47]">Estimated Delivery</div>
                    <div className="font-semibold text-[#1a3d2e]">3-5 Business Days</div>
                    <Badge className="mt-2 bg-green-200 text-[#1a3d2e]">
                      <Truck className="h-3 w-3 mr-1" />
                      FREE Shipping
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card className="border-2 border-[#1a3d2e]/20 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-green-100 to-emerald-100 border-b border-[#1a3d2e]/20">
                <CardTitle className="flex items-center gap-3 text-[#1a3d2e]">
                  <div className="w-10 h-10 bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] rounded-full flex items-center justify-center">
                    <Package className="h-5 w-5 text-white" />
                  </div>
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex justify-between text-[#2d5a47]">
                    <span>Subtotal ({order?.orderItems.length || 3} items):</span>
                    <span>${order ? Number(order.subtotal).toFixed(2) : "139.97"}</span>
                  </div>
                  <div className="flex justify-between text-[#2d5a47]">
                    <span>Shipping:</span>
                    <span className="text-green-600 font-semibold">FREE</span>
                  </div>
                  <div className="flex justify-between text-[#2d5a47]">
                    <span>Tax:</span>
                    <span>${order ? Number(order.tax).toFixed(2) : "11.20"}</span>
                  </div>
                  <Separator className="bg-[#1a3d2e]/20" />
                  <div className="flex justify-between text-xl font-bold text-[#1a3d2e]">
                    <span>Total Paid:</span>
                    <span>${order ? Number(order.total).toFixed(2) : "151.17"}</span>
                  </div>

                  <div className="pt-3 border-t border-[#1a3d2e]/20">
                    <div className="text-sm text-[#2d5a47]">Payment Status</div>
                    <Badge className="mt-1 bg-green-200 text-[#1a3d2e]">✅ {order?.paymentStatus || "SUCCEEDED"}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Items */}
          {order?.orderItems && order.orderItems.length > 0 && (
            <Card className="border-2 border-[#1a3d2e]/20 shadow-xl mb-8">
              <CardHeader className="bg-gradient-to-r from-green-100 to-emerald-100 border-b border-[#1a3d2e]/20">
                <CardTitle className="text-[#1a3d2e]">Items Ordered</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {order.orderItems.map((item) => (
                    <div key={item.id} className="flex gap-4 p-4 bg-green-50 rounded-xl border border-[#1a3d2e]/20">
                      <Image
                        src={item.product.image || "/placeholder.svg"}
                        alt={item.product.name}
                        width={80}
                        height={80}
                        className="rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-[#1a3d2e] mb-2">{item.product.name}</h4>
                        <div className="flex items-center justify-between">
                          <div className="text-[#2d5a47] text-sm">
                            <div>Quantity: {item.quantity}</div>
                            <div>Price: ${Number(item.price).toFixed(2)} each</div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-[#1a3d2e]">${Number(item.total).toFixed(2)}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Next Steps */}
          <Card className="border-2 border-[#1a3d2e]/20 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-green-100 to-emerald-100 border-b border-[#1a3d2e]/20">
              <CardTitle className="text-[#1a3d2e]">What Happens Next?</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] rounded-full flex items-center justify-center mx-auto">
                    <Mail className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-bold text-[#1a3d2e]">Confirmation Email</h3>
                  <p className="text-[#2d5a47] text-sm">You'll receive an order confirmation email within 5 minutes</p>
                </div>

                <div className="text-center space-y-3">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] rounded-full flex items-center justify-center mx-auto">
                    <Package className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-bold text-[#1a3d2e]">Order Processing</h3>
                  <p className="text-[#2d5a47] text-sm">We'll carefully prepare your authentic Yemeni products</p>
                </div>

                <div className="text-center space-y-3">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] rounded-full flex items-center justify-center mx-auto">
                    <Truck className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-bold text-[#1a3d2e]">Fast Delivery</h3>
                  <p className="text-[#2d5a47] text-sm">Free shipping to your door in 3-5 business days</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Customer Support */}
          <div className="text-center mt-8 p-6 bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl border-2 border-[#1a3d2e]/20">
            <h3 className="font-bold text-[#1a3d2e] mb-2">Need Help?</h3>
            <p className="text-[#2d5a47] mb-4">
              Our customer support team is here to help with any questions about your order.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="outline"
                className="border-[#1a3d2e] text-[#1a3d2e] hover:bg-[#1a3d2e] hover:text-white bg-transparent"
              >
                <Mail className="h-4 w-4 mr-2" />
                Email Support
              </Button>
              <Button
                variant="outline"
                className="border-[#1a3d2e] text-[#1a3d2e] hover:bg-[#1a3d2e] hover:text-white bg-transparent"
              >
                Track Your Order
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
