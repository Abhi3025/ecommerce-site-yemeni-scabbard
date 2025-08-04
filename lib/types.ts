export interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  image?: string
  size?: string
}

export interface ShippingDetails {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface OrderData {
  items: CartItem[]
  shippingDetails: ShippingDetails
  subtotal: number
  tax: number
  shipping: number
  total: number
  paymentIntentId: string
}

export interface PaymentResult {
  success: boolean
  error?: string
  paymentIntentId?: string
  orderId?: string
  orderNumber?: string
}

export interface DatabaseOrder {
  id: string
  orderNumber: string
  status: string
  subtotal: number
  tax: number
  shipping: number
  total: number
  paymentStatus: string
  createdAt: Date
  customer: {
    firstName: string
    lastName: string
    email: string
    phone: string | null
  }
  address: {
    address: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  orderItems: {
    id: string
    quantity: number
    price: number
    total: number
    size?: string
    product: {
      name: string
      image: string | null
    }
  }[]
}
