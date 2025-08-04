"use client"

import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Minus, Plus, Trash2, CreditCard } from "lucide-react"
import Image from "next/image"
import type { CartItem } from "@/lib/types"
import { useI18n } from "@/lib/i18n-context"

interface CartProps {
  isOpen: boolean
  onClose: () => void
  items: CartItem[]
  onUpdateQuantity: (productId: string, quantity: number) => void
}

export function Cart({ isOpen, onClose, items, onUpdateQuantity }: CartProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const { t } = useI18n()

  const handleCheckout = () => {
    // Navigate to checkout page
    window.location.href = "/checkout"
  }

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg bg-white border-l border-green-400">
        <SheetHeader>
          <SheetTitle className="text-slate-900 flex items-center gap-2">
            {t("cart.title")}
            <Badge variant="secondary" className="bg-slate-900 text-white">
              {items.reduce((total, item) => total + item.quantity, 0)} {t("cart.items")}
            </Badge>
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col h-full">
          <div className="flex-1 overflow-y-auto py-4 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-green-800 mb-4">{t("cart.empty")}</p>
                <Button
                  onClick={onClose}
                  variant="outline"
                  className="border-slate-900 text-green-800 bg-transparent hover:bg-slate-900 hover:text-white"
                >
                  {t("cart.continueShopping")}
                </Button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 border border-green-400 rounded-lg bg-green-200">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    width={80}
                    height={80}
                    className="rounded-md object-cover"
                  />
                  <div className="flex-1 space-y-2">
                    <h4 className="font-medium text-slate-900 line-clamp-2">{item.name}</h4>
                    {item.size && (
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-green-800">Size:</span>
                        <Badge className="bg-[#1a3d2e] text-white text-xs px-2 py-1">{item.size}</Badge>
                      </div>
                    )}
                    <p className="text-sm text-green-800">
                      ${item.price} {t("cart.each")}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-8 w-8 border-green-500 bg-transparent text-green-800 hover:bg-slate-900 hover:text-white"
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center font-medium text-slate-900">{item.quantity}</span>
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-8 w-8 border-green-500 bg-transparent text-green-800 hover:bg-slate-900 hover:text-white"
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-red-600 hover:bg-red-100"
                        onClick={() => onUpdateQuantity(item.id, 0)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                    <p className="font-semibold text-slate-900">
                      {t("cart.subtotal")}: ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t border-green-400 pt-4 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-green-800">{t("cart.subtotal")}</span>
                  <span className="text-slate-900">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-green-800">{t("cart.shipping")}</span>
                  <span className="text-slate-900">{t("cart.free")}</span>
                </div>
                <Separator className="bg-green-300" />
                <div className="flex justify-between font-semibold text-lg">
                  <span className="text-slate-900">{t("cart.total")}</span>
                  <span className="text-slate-900">${total.toFixed(2)}</span>
                </div>
              </div>

              <Button
                onClick={handleCheckout}
                className="w-full bg-slate-900 hover:bg-black text-white font-semibold"
                size="lg"
              >
                <CreditCard className="h-4 w-4 mr-2" />
                {t("cart.checkout")}
              </Button>

              <p className="text-xs text-center text-green-800">{t("cart.footer")}</p>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
