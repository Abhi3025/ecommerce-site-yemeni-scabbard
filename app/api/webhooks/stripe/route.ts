import { headers } from "next/headers"
import { type NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import { updateOrderPaymentStatus } from "@/lib/mock-data"

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(req: NextRequest) {
  const body = await req.text()
  const signature = headers().get("stripe-signature")!

  let event

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
  } catch (err) {
    console.error("Webhook signature verification failed:", err)
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
  }

  try {
    switch (event.type) {
      case "payment_intent.succeeded":
        const paymentIntent = event.data.object
        console.log("Payment succeeded:", paymentIntent.id)

        // Update order status in database
        await updateOrderPaymentStatus(paymentIntent.id, "SUCCEEDED", paymentIntent.payment_method_types?.[0] || "card")
        break

      case "payment_intent.payment_failed":
        const failedPayment = event.data.object
        console.log("Payment failed:", failedPayment.id)

        // Update order status in database
        await updateOrderPaymentStatus(failedPayment.id, "FAILED")
        break

      case "payment_intent.canceled":
        const canceledPayment = event.data.object
        console.log("Payment canceled:", canceledPayment.id)

        // Update order status in database
        await updateOrderPaymentStatus(canceledPayment.id, "CANCELLED")
        break

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error("Error processing webhook:", error)
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 })
  }
}
