"use server"

import { redirect } from "next/navigation"
import { stripe, formatAmountForStripe } from "@/lib/stripe"
import type { CartItem, ShippingDetails } from "@/lib/types"
import {
  createOrUpdateCustomer,
  createOrUpdateAddress,
  createOrder,
  updateOrderPaymentStatus,
  getOrderByOrderNumber,
} from "@/lib/mock-data"

export async function createPaymentIntent(items: CartItem[], shippingDetails: ShippingDetails) {
  try {
    // Calculate totals
    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0)
    const tax = subtotal * 0.08 // 8% tax
    const shipping = 0 // Free shipping
    const total = subtotal + tax + shipping

    // Create or retrieve Stripe customer
    const stripeCustomer = await stripe.customers.create({
      email: shippingDetails.email,
      name: `${shippingDetails.firstName} ${shippingDetails.lastName}`,
      phone: shippingDetails.phone,
      address: {
        line1: shippingDetails.address,
        city: shippingDetails.city,
        state: shippingDetails.state,
        postal_code: shippingDetails.zipCode,
        country: "US",
      },
    })

    // Create payment intent with real Stripe
    const paymentIntent = await stripe.paymentIntents.create({
      amount: formatAmountForStripe(total),
      currency: "usd",
      customer: stripeCustomer.id,
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        customerName: `${shippingDetails.firstName} ${shippingDetails.lastName}`,
        customerEmail: shippingDetails.email,
        itemCount: items.length.toString(),
        subtotal: subtotal.toFixed(2),
        tax: tax.toFixed(2),
        shipping: shipping.toFixed(2),
        total: total.toFixed(2),
      },
      description: `Yemeni Scabbard Order - ${items.length} items`,
      receipt_email: shippingDetails.email,
    })

    // Create or update customer in mock database
    const dbCustomer = await createOrUpdateCustomer(shippingDetails, stripeCustomer.id)

    // Create or update address in mock database
    const dbAddress = await createOrUpdateAddress(dbCustomer.id, shippingDetails)

    // Create order in mock database
    const order = await createOrder(
      dbCustomer.id,
      dbAddress.id,
      items,
      { subtotal, tax, shipping, total },
      paymentIntent.id,
    )

    console.log("Order created:", order.orderNumber)
    console.log("Payment Intent created:", paymentIntent.id)

    return {
      success: true,
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
      orderNumber: order.orderNumber,
    }
  } catch (error) {
    console.error("Error creating payment intent:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to create payment intent",
    }
  }
}

export async function confirmPayment(paymentIntentId: string) {
  try {
    // Retrieve the payment intent from Stripe
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId)

    if (paymentIntent.status === "succeeded") {
      // Update order status in mock database
      const order = await updateOrderPaymentStatus(paymentIntentId, "SUCCEEDED", paymentIntent.payment_method_types[0])

      console.log("Payment succeeded:", {
        paymentIntentId,
        orderNumber: order.orderNumber,
        amount: paymentIntent.amount_received / 100,
      })

      return {
        success: true,
        orderId: order.id,
        orderNumber: order.orderNumber,
        paymentIntentId,
      }
    } else {
      await updateOrderPaymentStatus(paymentIntentId, "FAILED")

      return {
        success: false,
        error: `Payment status: ${paymentIntent.status}`,
      }
    }
  } catch (error) {
    console.error("Error confirming payment:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to confirm payment",
    }
  }
}

export async function handleSuccessfulPayment(paymentIntentId: string) {
  try {
    const result = await confirmPayment(paymentIntentId)

    if (result.success) {
      redirect(`/checkout/success?orderNumber=${result.orderNumber}&paymentIntentId=${paymentIntentId}`)
    } else {
      redirect(`/checkout/error?error=${encodeURIComponent(result.error || "Payment failed")}`)
    }
  } catch (error) {
    console.error("Error handling successful payment:", error)
    redirect(`/checkout/error?error=${encodeURIComponent("Payment processing failed")}`)
  }
}

export async function getOrderDetails(orderNumber: string) {
  try {
    const order = await getOrderByOrderNumber(orderNumber)
    return {
      success: true,
      order,
    }
  } catch (error) {
    console.error("Error fetching order details:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to fetch order details",
    }
  }
}
