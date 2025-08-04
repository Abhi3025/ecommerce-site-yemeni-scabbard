"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

type Language = "en" | "ar"

interface I18nContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  isRTL: boolean
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

// Translation dictionaries
const translations = {
  en: {
    // Header
    "header.search.placeholder": "Search for authentic treasures...",
    "header.language.en": "EN",
    "header.language.ar": "AR",
    "header.cart": "Shopping Cart",

    // Navigation
    "nav.home": "All Products",
    "nav.incense": "Premium Incense",
    "nav.clothing": "Traditional Clothing",
    "nav.search": "Search Products",

    // Hero Section
    "hero.badge": "Established 2024",
    "hero.trusted": "Globally Trusted",
    "hero.heritage": "HERITAGE",
    "hero.yemeni": "YEMENI",
    "hero.title": "YEMENI HERITAGE",
    "hero.subtitle": "Authentically Crafted",
    "hero.description":
      "Immerse yourself in the timeless beauty of Yemeni craftsmanship. Our collection honors centuries-old traditions, bringing you authentic frankincense, precious oud, and traditional garments created by master artisans who preserve the sacred arts of Yemen.",
    "hero.stats.states": "US States",
    "hero.stats.customers": "Happy Customers",
    "hero.stats.authentic": "Authentic",
    "hero.cta.explore": "Explore Collection",
    "hero.cta.story": "Our Story",

    // Products
    "products.featured": "Featured",
    "products.incense": "Premium Incense",
    "products.clothing": "Traditional Clothing",
    "products.addToCart": "Add to Cart",
    "products.incense.title": "Premium Yemeni Incense Collection",
    "products.clothing.title": "Traditional Cultural Clothing",
    "products.all.title": "Complete Product Collection",
    "products.incense.description": "Sacred aromas and premium incense from the heart of Yemen",
    "products.clothing.description": "Authentic traditional garments and cultural accessories",
    "products.all.description": "Browse our complete range of authentic Yemeni cultural products",
    "products.showing": "Showing",
    "products.product": "product",
    "products.products": "products",
    "products.sortBy": "Sort by:",
    "products.sort.featured": "Featured",
    "products.sort.priceLow": "Price: Low to High",
    "products.sort.priceHigh": "Price: High to Low",

    // Cart
    "cart.title": "Shopping Cart",
    "cart.items": "items",
    "cart.empty": "Your cart is empty",
    "cart.continueShopping": "Continue Shopping",
    "cart.each": "each",
    "cart.subtotal": "Subtotal:",
    "cart.shipping": "Shipping:",
    "cart.free": "Free",
    "cart.total": "Total:",
    "cart.checkout": "Secure Checkout",
    "cart.footer": "Secure payment processing • Free shipping across USA",

    // Checkout
    "checkout.backToShop": "Back to Shop",
    "checkout.shippingDetails": "Shipping Details",
    "checkout.secureCheckout": "Secure Checkout",
    "checkout.previewMode": "Preview Mode",
    "checkout.shipping": "1. Shipping",
    "checkout.payment": "2. Payment",
    "checkout.shippingInfo": "Shipping Information",
    "checkout.firstName": "First Name",
    "checkout.lastName": "Last Name",
    "checkout.email": "Email Address",
    "checkout.phone": "Phone Number",
    "checkout.address": "Street Address",
    "checkout.city": "City",
    "checkout.state": "State",
    "checkout.zipCode": "ZIP Code",
    "checkout.selectState": "Select State",
    "checkout.processing": "Processing...",
    "checkout.continueToPayment": "Continue to Payment",
    "checkout.orderSummary": "Order Summary",
    "checkout.qty": "Qty:",
    "checkout.tax": "Tax:",
    "checkout.trustBadges.preview": "Preview Mode Active",
    "checkout.trustBadges.shipping": "Free Shipping Nationwide",
    "checkout.trustBadges.secure": "Secure Checkout Demo",
    "checkout.emptyCart": "Your cart is empty",
    "checkout.emptyCartDesc": "Add some items to your cart before checking out.",
    "checkout.loading": "Loading checkout...",

    // Payment
    "payment.info": "Payment Information",
    "payment.preview": "Payment form preview",
    "payment.previewDesc": "In production, this would show Stripe payment elements",
    "payment.complete": "Complete Payment (Preview)",
    "payment.processing": "Processing Payment...",
    "payment.security": "Preview Mode Active",
    "payment.securityDesc": "This is a demonstration of the payment flow",
    "payment.successful": "Payment Successful!",
    "payment.redirecting": "Redirecting to confirmation page...",

    // Success Page
    "success.title": "Payment Successful! 🎉",
    "success.description":
      "Thank you for your purchase! Your payment has been processed successfully and your order is being prepared.",
    "success.orderNumber": "Order Number",
    "success.orderStatus": "Order Status",
    "success.continueShopping": "Continue Shopping",
    "success.downloadReceipt": "Download Receipt",
    "success.shippingDetails": "Shipping Details",
    "success.deliveryAddress": "Delivery Address",
    "success.contactInfo": "Contact Information",
    "success.estimatedDelivery": "Estimated Delivery",
    "success.businessDays": "3-5 Business Days",
    "success.freeShipping": "FREE Shipping",
    "success.orderSummary": "Order Summary",
    "success.paymentStatus": "Payment Status",
    "success.itemsOrdered": "Items Ordered",
    "success.quantity": "Quantity:",
    "success.price": "Price:",
    "success.nextSteps": "What Happens Next?",
    "success.confirmationEmail": "Confirmation Email",
    "success.confirmationDesc": "You'll receive an order confirmation email within 5 minutes",
    "success.orderProcessing": "Order Processing",
    "success.processingDesc": "We'll carefully prepare your authentic Yemeni products",
    "success.fastDelivery": "Fast Delivery",
    "success.deliveryDesc": "Free shipping to your door in 3-5 business days",
    "success.needHelp": "Need Help?",
    "success.supportDesc": "Our customer support team is here to help with any questions about your order.",
    "success.emailSupport": "Email Support",
    "success.trackOrder": "Track Your Order",

    // Trust Indicators
    "trust.freeShipping": "Free Shipping",
    "trust.freeShippingDesc": "On orders over $50 across USA",
    "trust.authentic": "Authentic Quality",
    "trust.authenticDesc": "Handcrafted by Yemeni artisans",
    "trust.secure": "Secure Payment",
    "trust.secureDesc": "SSL encrypted transactions",
    "trust.support": "Customer Support",
    "trust.supportDesc": "Yemeni-scabbard@gmail.com",

    // Banner
    "banner.products": "Products",
    "banner.authentic": "Authentic",
    "banner.customers": "Happy Customers",
    "banner.tagline": "Traditional incense, clothing, and handcrafted treasures",

    // Product Names
    "product.oud": "Traditional Yemeni Oud Incense",
    "product.frankincense": "Frankincense Resin",
    "product.sandalwood": "Sandalwood Incense Sticks",
    "product.thobe": "Traditional Yemeni Thobe",
    "product.khanjar": "Yemeni Khanjar Belt",
    "product.headwrap": "Traditional Yemeni Headwrap",

    // Product Descriptions
    "product.oud.desc": "Authentic Yemeni oud incense with rich, woody fragrance",
    "product.frankincense.desc": "Pure frankincense resin from the mountains of Yemen",
    "product.sandalwood.desc": "Premium sandalwood incense sticks, hand-rolled in Yemen",
    "product.thobe.desc": "Elegant traditional Yemeni thobe made from premium cotton",
    "product.khanjar.desc": "Authentic Yemeni ceremonial belt with traditional khanjar",
    "product.headwrap.desc": "Authentic Yemeni headwrap in traditional patterns",
  },
  ar: {
    // Header
    "header.search.placeholder": "ابحث عن الكنوز الأصيلة...",
    "header.language.en": "EN",
    "header.language.ar": "عر",
    "header.cart": "سلة التسوق",

    // Navigation
    "nav.home": "جميع المنتجات",
    "nav.incense": "البخور المميز",
    "nav.clothing": "الملابس التقليدية",
    "nav.search": "البحث عن المنتجات",

    // Hero Section
    "hero.badge": "تأسست 2024",
    "hero.trusted": "موثوق عالمياً",
    "hero.heritage": "التراث",
    "hero.yemeni": "اليمني",
    "hero.title": "التراث اليمني",
    "hero.subtitle": "مصنوع بأصالة",
    "hero.description":
      "انغمس في الجمال الخالد للحرفية اليمنية. تكرم مجموعتنا التقاليد العريقة التي تمتد لقرون، وتقدم لك اللبان الأصيل والعود الثمين والملابس التقليدية التي صنعها حرفيون ماهرون يحافظون على الفنون المقدسة لليمن.",
    "hero.stats.states": "ولاية أمريكية",
    "hero.stats.customers": "عميل سعيد",
    "hero.stats.authentic": "أصيل",
    "hero.cta.explore": "استكشف المجموعة",
    "hero.cta.story": "قصتنا",

    // Products
    "products.featured": "مميز",
    "products.incense": "البخور المميز",
    "products.clothing": "الملابس التقليدية",
    "products.addToCart": "أضف إلى السلة",
    "products.incense.title": "مجموعة البخور اليمني المميز",
    "products.clothing.title": "الملابس الثقافية التقليدية",
    "products.all.title": "مجموعة المنتجات الكاملة",
    "products.incense.description": "العطور المقدسة والبخور المميز من قلب اليمن",
    "products.clothing.description": "الملابس التقليدية الأصيلة والإكسسوارات الثقافية",
    "products.all.description": "تصفح مجموعتنا الكاملة من المنتجات الثقافية اليمنية الأصيلة",
    "products.showing": "عرض",
    "products.product": "منتج",
    "products.products": "منتجات",
    "products.sortBy": "ترتيب حسب:",
    "products.sort.featured": "مميز",
    "products.sort.priceLow": "السعر: من الأقل إلى الأعلى",
    "products.sort.priceHigh": "السعر: من الأعلى إلى الأقل",

    // Cart
    "cart.title": "سلة التسوق",
    "cart.items": "عناصر",
    "cart.empty": "سلة التسوق فارغة",
    "cart.continueShopping": "متابعة التسوق",
    "cart.each": "للواحد",
    "cart.subtotal": "المجموع الفرعي:",
    "cart.shipping": "الشحن:",
    "cart.free": "مجاني",
    "cart.total": "المجموع:",
    "cart.checkout": "الدفع الآمن",
    "cart.footer": "معالجة دفع آمنة • شحن مجاني في جميع أنحاء الولايات المتحدة",

    // Checkout
    "checkout.backToShop": "العودة للمتجر",
    "checkout.shippingDetails": "تفاصيل الشحن",
    "checkout.secureCheckout": "الدفع الآمن",
    "checkout.previewMode": "وضع المعاينة",
    "checkout.shipping": "1. الشحن",
    "checkout.payment": "2. الدفع",
    "checkout.shippingInfo": "معلومات الشحن",
    "checkout.firstName": "الاسم الأول",
    "checkout.lastName": "اسم العائلة",
    "checkout.email": "عنوان البريد الإلكتروني",
    "checkout.phone": "رقم الهاتف",
    "checkout.address": "عنوان الشارع",
    "checkout.city": "المدينة",
    "checkout.state": "الولاية",
    "checkout.zipCode": "الرمز البريدي",
    "checkout.selectState": "اختر الولاية",
    "checkout.processing": "جاري المعالجة...",
    "checkout.continueToPayment": "متابعة للدفع",
    "checkout.orderSummary": "ملخص الطلب",
    "checkout.qty": "الكمية:",
    "checkout.tax": "الضريبة:",
    "checkout.trustBadges.preview": "وضع المعاينة نشط",
    "checkout.trustBadges.shipping": "شحن مجاني على مستوى البلاد",
    "checkout.trustBadges.secure": "عرض الدفع الآمن",
    "checkout.emptyCart": "سلة التسوق فارغة",
    "checkout.emptyCartDesc": "أضف بعض العناصر إلى سلة التسوق قبل الدفع.",
    "checkout.loading": "جاري تحميل الدفع...",

    // Payment
    "payment.info": "معلومات الدفع",
    "payment.preview": "معاينة نموذج الدفع",
    "payment.previewDesc": "في الإنتاج، سيظهر هذا عناصر دفع Stripe",
    "payment.complete": "إكمال الدفع (معاينة)",
    "payment.processing": "جاري معالجة الدفع...",
    "payment.security": "وضع المعاينة نشط",
    "payment.securityDesc": "هذا عرض توضيحي لتدفق الدفع",
    "payment.successful": "تم الدفع بنجاح! 🎉",
    "payment.redirecting": "جاري التوجيه إلى صفحة التأكيد...",

    // Success Page
    "success.title": "تم الدفع بنجاح! 🎉",
    "success.description": "شكراً لك على الشراء! تم معالجة دفعتك بنجاح وجاري تحضير طلبك.",
    "success.orderNumber": "رقم الطلب",
    "success.orderStatus": "حالة الطلب",
    "success.continueShopping": "متابعة التسوق",
    "success.downloadReceipt": "تحميل الإيصال",
    "success.shippingDetails": "تفاصيل الشحن",
    "success.deliveryAddress": "عنوان التسليم",
    "success.contactInfo": "معلومات الاتصال",
    "success.estimatedDelivery": "التسليم المتوقع",
    "success.businessDays": "3-5 أيام عمل",
    "success.freeShipping": "شحن مجاني",
    "success.orderSummary": "ملخص الطلب",
    "success.paymentStatus": "حالة الدفع",
    "success.itemsOrdered": "العناصر المطلوبة",
    "success.quantity": "الكمية:",
    "success.price": "السعر:",
    "success.nextSteps": "ما الذي يحدث بعد ذلك؟",
    "success.confirmationEmail": "بريد التأكيد",
    "success.confirmationDesc": "ستتلقى بريد تأكيد الطلب خلال 5 دقائق",
    "success.orderProcessing": "معالجة الطلب",
    "success.processingDesc": "سنقوم بتحضير منتجاتك اليمنية الأصيلة بعناية",
    "success.fastDelivery": "التسليم السريع",
    "success.deliveryDesc": "شحن مجاني إلى بابك في 3-5 أيام عمل",
    "success.needHelp": "تحتاج مساعدة؟",
    "success.supportDesc": "فريق دعم العملاء لدينا هنا للمساعدة في أي أسئلة حول طلبك.",
    "success.emailSupport": "دعم البريد الإلكتروني",
    "success.trackOrder": "تتبع طلبك",

    // Trust Indicators
    "trust.freeShipping": "شحن مجاني",
    "trust.freeShippingDesc": "على الطلبات التي تزيد عن 50 دولار في جميع أنحاء الولايات المتحدة",
    "trust.authentic": "جودة أصيلة",
    "trust.authenticDesc": "مصنوع يدوياً من قبل الحرفيين اليمنيين",
    "trust.secure": "دفع آمن",
    "trust.secureDesc": "معاملات مشفرة بـ SSL",
    "trust.support": "دعم العملاء",
    "trust.supportDesc": "Yemeni-scabbard@gmail.com",

    // Banner
    "banner.products": "منتجات",
    "banner.authentic": "أصيل",
    "banner.customers": "عميل سعيد",
    "banner.tagline": "البخور التقليدي والملابس والكنوز المصنوعة يدوياً",

    // Product Names
    "product.oud": "بخور العود اليمني التقليدي",
    "product.frankincense": "راتنج اللبان",
    "product.sandalwood": "عيدان بخور خشب الصندل",
    "product.thobe": "الثوب اليمني التقليدي",
    "product.khanjar": "حزام الخنجر اليمني",
    "product.headwrap": "العمامة اليمنية التقليدية",

    // Product Descriptions
    "product.oud.desc": "بخور العود اليمني الأصيل بعطر خشبي غني",
    "product.frankincense.desc": "راتنج اللبان النقي من جبال اليمن",
    "product.sandalwood.desc": "عيدان بخور خشب الصندل المميزة، ملفوفة يدوياً في اليمن",
    "product.thobe.desc": "ثوب يمني تقليدي أنيق مصنوع من القطن المميز",
    "product.khanjar.desc": "حزام احتفالي يمني أصيل مع الخنجر التقليدي",
    "product.headwrap.desc": "عمامة يمنية أصيلة بأنماط تقليدية",
  },
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")
  const [isLoaded, setIsLoaded] = useState(false)

  // Load language from localStorage on mount
  useEffect(() => {
    try {
      const savedLanguage = localStorage.getItem("yemeni-scabbard-language") as Language
      if (savedLanguage && (savedLanguage === "en" || savedLanguage === "ar")) {
        setLanguage(savedLanguage)
      }
    } catch (error) {
      console.error("Error loading language from localStorage:", error)
    } finally {
      setIsLoaded(true)
    }
  }, [])

  // Save language to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem("yemeni-scabbard-language", language)
        // Update document direction
        document.documentElement.dir = language === "ar" ? "rtl" : "ltr"
        document.documentElement.lang = language
      } catch (error) {
        console.error("Error saving language to localStorage:", error)
      }
    }
  }, [language, isLoaded])

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)[typeof language]] || key
  }

  const isRTL = language === "ar"

  return (
    <I18nContext.Provider
      value={{
        language,
        setLanguage,
        t,
        isRTL,
      }}
    >
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (context === undefined) {
    throw new Error("useI18n must be used within an I18nProvider")
  }
  return context
}
