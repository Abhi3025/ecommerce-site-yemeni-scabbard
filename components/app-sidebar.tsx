"use client"

import { ShoppingBag, Flame, Shirt, Home, Search } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { Badge } from "@/components/ui/badge"
import type { CartItem } from "@/lib/types"
import Image from "next/image"

interface AppSidebarProps {
  selectedCategory: "all" | "incense" | "clothing"
  onCategoryChange: (category: "all" | "incense" | "clothing") => void
  cartItems: CartItem[]
  onCartToggle: () => void
}

export function AppSidebar({ selectedCategory, onCategoryChange, cartItems, onCartToggle }: AppSidebarProps) {
  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  const navigationItems = [
    {
      title: "Home",
      icon: Home,
      category: "all" as const,
    },
    {
      title: "Incense",
      icon: Flame,
      category: "incense" as const,
    },
    {
      title: "Cultural Clothing",
      icon: Shirt,
      category: "clothing" as const,
    },
  ]

  return (
    <Sidebar className="bg-white border-r border-green-300 shadow-xl">
      <SidebarHeader className="bg-gradient-to-br from-slate-900 to-black border-b border-slate-800/20 p-6">
        <div className="flex items-center justify-center">
          <Image
            src="/images/yemini-scabbard-logo.png"
            alt="Yemini Scabbard Logo"
            width={100}
            height={100}
            className="object-contain drop-shadow-lg"
          />
        </div>
        <div className="text-center mt-4">
          <h2 className="text-yellow-400 font-bold text-lg">Yemini Scabbard</h2>
          <p className="text-green-200 text-sm">Authentic Heritage</p>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-slate-900 font-semibold">Browse Categories</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    onClick={() => onCategoryChange(item.category)}
                    isActive={selectedCategory === item.category}
                    className="w-full justify-start text-green-950 hover:bg-green-300 hover:text-slate-900 data-[active=true]:bg-green-400 data-[active=true]:text-slate-900"
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator className="bg-green-400" />

        <SidebarGroup>
          <SidebarGroupLabel className="text-slate-900 font-semibold">Shopping</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={onCartToggle}
                  className="w-full justify-start text-green-950 hover:bg-green-300 hover:text-slate-900"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Shopping Cart</span>
                  {cartItemCount > 0 && (
                    <Badge variant="secondary" className="ml-auto bg-yellow-500 text-slate-900">
                      {cartItemCount}
                    </Badge>
                  )}
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator className="bg-green-400" />

        <SidebarGroup>
          <SidebarGroupLabel className="text-slate-900 font-semibold">Search</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton className="w-full justify-start text-green-950 hover:bg-green-300 hover:text-slate-900">
                  <Search className="h-4 w-4" />
                  <span>Search Products</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <div className="text-center text-sm text-green-800">
          <p className="font-medium text-slate-900">Authentic Yemeni Products</p>
          <p className="text-xs">Delivered Across the USA</p>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
