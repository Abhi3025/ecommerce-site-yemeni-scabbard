import type { CartItem, ShippingDetails } from "./types"

// Mock database operations for v0 preview
export async function createOrUpdateCustomer(shippingDetails: ShippingDetails, stripeCustomerId?: string) {
  return {
    id: "mock-customer-id",
    email: shippingDetails.email,
    firstName: shippingDetails.firstName,
    lastName: shippingDetails.lastName,
    phone: shippingDetails.phone,
    stripeCustomerId: stripeCustomerId || "mock-stripe-id",
  }
}

export async function createOrUpdateAddress(customerId: string, shippingDetails: ShippingDetails) {
  return {
    id: "mock-address-id",
    customerId,
    address: shippingDetails.address,
    city: shippingDetails.city,
    state: shippingDetails.state,
    zipCode: shippingDetails.zipCode,
    country: shippingDetails.country,
  }
}

export async function createOrder(
  customerId: string,
  addressId: string,
  items: CartItem[],
  totals: {
    subtotal: number
    tax: number
    shipping: number
    total: number
  },
  stripePaymentIntentId: string,
) {
  const orderNumber = `YS-${Date.now().toString().slice(-6)}`

  return {
    id: "mock-order-id",
    orderNumber,
    customerId,
    addressId,
    subtotal: totals.subtotal,
    tax: totals.tax,
    shipping: totals.shipping,
    total: totals.total,
    stripePaymentIntentId,
    status: "PENDING",
    paymentStatus: "PROCESSING",
    customer: {
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      phone: "(555) 123-4567",
    },
    address: {
      address: "123 Main Street",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "United States",
    },
    orderItems: items.map((item, index) => ({
      id: `mock-item-${index}`,
      quantity: item.quantity,
      price: item.price,
      total: item.price * item.quantity,
      product: {
        name: item.name,
        image: item.image,
      },
    })),
  }
}

export async function updateOrderPaymentStatus(
  stripePaymentIntentId: string,
  paymentStatus: "SUCCEEDED" | "FAILED" | "CANCELLED",
  paymentMethod?: string,
) {
  return {
    id: "mock-order-id",
    orderNumber: `YS-${Date.now().toString().slice(-6)}`,
    paymentStatus,
    status: paymentStatus === "SUCCEEDED" ? "CONFIRMED" : "CANCELLED",
    customer: {
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      phone: "(555) 123-4567",
    },
    address: {
      address: "123 Main Street",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "United States",
    },
    orderItems: [],
  }
}

export async function getOrderByPaymentIntent(stripePaymentIntentId: string) {
  return null
}

export async function getOrderByOrderNumber(orderNumber: string) {
  return {
    id: "mock-order-id",
    orderNumber,
    status: "CONFIRMED",
    subtotal: 139.97,
    tax: 11.2,
    shipping: 0,
    total: 151.17,
    paymentStatus: "SUCCEEDED",
    createdAt: new Date(),
    customer: {
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      phone: "(555) 123-4567",
    },
    address: {
      address: "123 Main Street",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "United States",
    },
    orderItems: [
      {
        id: "item-1",
        quantity: 2,
        price: 24.99,
        total: 49.98,
        product: {
          name: "Traditional Yemeni Oud Incense",
          image: "/placeholder.svg?height=80&width=80",
        },
      },
      {
        id: "item-2",
        quantity: 1,
        price: 89.99,
        total: 89.99,
        product: {
          name: "Traditional Yemeni Thobe",
          image: "/placeholder.svg?height=80&width=80",
        },
      },
    ],
  }
}
