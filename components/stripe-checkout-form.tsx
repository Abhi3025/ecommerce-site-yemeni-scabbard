"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { loadStripe } from "@stripe/stripe-js"
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Shield, CreditCard, AlertCircle, CheckCircle } from "lucide-react"
import { useI18n } from "@/lib/i18n-context"

// Initialize Stripe
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

interface StripeCheckoutFormProps {
  clientSecret: string
  total: number
}

function CheckoutForm({ total }: { total: number }) {
  const stripe = useStripe()
  const elements = useElements()
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<string>("")
  const [isComplete, setIsComplete] = useState(false)
  const { t } = useI18n()

  useEffect(() => {
    if (!stripe) {
      return
    }

    const clientSecret = new URLSearchParams(window.location.search).get("payment_intent_client_secret")

    if (!clientSecret) {
      return
    }

    stripe.retrievePaymentIntent(clientSecret).then(({ paymentIntent }) => {
      switch (paymentIntent?.status) {
        case "succeeded":
          setMessage("Payment succeeded!")
          break
        case "processing":
          setMessage("Your payment is processing.")
          break
        case "requires_payment_method":
          setMessage("Your payment was not successful, please try again.")
          break
        default:
          setMessage("Something went wrong.")
          break
      }
    })
  }, [stripe])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!stripe || !elements) {
      return
    }

    setIsLoading(true)

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/checkout/success`,
      },
    })

    if (error) {
      if (error.type === "card_error" || error.type === "validation_error") {
        setMessage(error.message || "An error occurred")
      } else {
        setMessage("An unexpected error occurred.")
      }
    }

    setIsLoading(false)
  }

  const paymentElementOptions = {
    layout: "tabs" as const,
  }

  if (isComplete) {
    return (
      <Card className="border-2 border-green-500 shadow-xl">
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-8 w-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-[#1a3d2e] mb-2">Payment Successful!</h3>
          <p className="text-[#2d5a47]">Redirecting to confirmation page...</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card className="border-2 border-[#1a3d2e]/20 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-green-100 to-emerald-100 border-b border-[#1a3d2e]/20">
          <CardTitle className="flex items-center gap-3 text-[#1a3d2e]">
            <div className="w-10 h-10 bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] rounded-full flex items-center justify-center">
              <CreditCard className="h-5 w-5 text-white" />
            </div>
            {t("payment.info")}
            <div className="ml-auto flex items-center gap-2 text-sm">
              <Shield className="h-4 w-4" />
              <span>Secure Payment</span>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <PaymentElement options={paymentElementOptions} className="mb-6" />
        </CardContent>
      </Card>

      {message && (
        <Alert
          className={`${message.includes("succeeded") ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"}`}
        >
          <AlertCircle className={`h-4 w-4 ${message.includes("succeeded") ? "text-green-600" : "text-red-600"}`} />
          <AlertDescription className={message.includes("succeeded") ? "text-green-800" : "text-red-800"}>
            {message}
          </AlertDescription>
        </Alert>
      )}

      <Button
        type="submit"
        disabled={isLoading || !stripe || !elements}
        className="w-full bg-gradient-to-r from-[#1a3d2e] via-[#2d5a47] to-[#1a3d2e] hover:from-[#2d5a47] hover:via-[#1a3d2e] hover:to-[#2d5a47] text-white font-bold py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border-2 border-[#1a3d2e]"
      >
        {isLoading ? (
          <div className="flex items-center gap-3">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            Processing Payment...
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Shield className="h-5 w-5" />
            Pay ${total.toFixed(2)}
          </div>
        )}
      </Button>

      <div className="bg-green-100 border-2 border-[#1a3d2e]/20 rounded-xl p-4">
        <div className="flex items-center gap-3 text-[#1a3d2e]">
          <Shield className="h-5 w-5" />
          <div className="text-sm">
            <div className="font-semibold">Secure Payment Processing</div>
            <div className="text-[#2d5a47]">Your payment information is encrypted and secure</div>
          </div>
        </div>
      </div>
    </form>
  )
}

export function StripeCheckoutForm({ clientSecret, total }: StripeCheckoutFormProps) {
  const options = {
    clientSecret,
    appearance: {
      theme: "stripe" as const,
      variables: {
        colorPrimary: "#1a3d2e",
        colorBackground: "#ffffff",
        colorText: "#1a3d2e",
        colorDanger: "#df1b41",
        fontFamily: "Inter, system-ui, sans-serif",
        spacingUnit: "4px",
        borderRadius: "8px",
      },
    },
  }

  return (
    <Elements options={options} stripe={stripePromise}>
      <CheckoutForm total={total} />
    </Elements>
  )
}
