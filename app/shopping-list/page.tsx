"use client"

import { useState } from "react"
import { GrocerCard, GrocerCardContent, GrocerCardHeader, GrocerCardTitle } from "@/components/grocer-iq/grocer-card"
import { GrocerButton } from "@/components/grocer-iq/grocer-button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Minus, Share2, ShoppingCart, Target } from "lucide-react"
import Image from "next/image"

interface ShoppingItem {
  id: string
  name: string
  image: string
  quantity: number
  store: string
  price: number
}

interface ShoppingList {
  id: string
  name: string
  items: ShoppingItem[]
}

interface StoreTotal {
  store: string
  total: number
  savings?: number
}

export default function ShoppingListPage() {
  const [lists] = useState<ShoppingList[]>([
    {
      id: "1",
      name: "Weekly Groceries",
      items: [
        {
          id: "1",
          name: "Organic Bananas",
          image: "/organic-bananas.png",
          quantity: 2,
          store: "Whole Foods",
          price: 3.49,
        },
        {
          id: "2",
          name: "Greek Yogurt Vanilla",
          image: "/greek-yogurt-vanilla.png",
          quantity: 1,
          store: "Kroger",
          price: 5.99,
        },
        { id: "3", name: "Organic Eggs", image: "/organic-eggs.png", quantity: 1, store: "Safeway", price: 4.29 },
        {
          id: "4",
          name: "Whole Wheat Bread",
          image: "/whole-wheat-bread-loaf.png",
          quantity: 1,
          store: "Target",
          price: 2.79,
        },
      ],
    },
    {
      id: "2",
      name: "Party Supplies",
      items: [
        {
          id: "5",
          name: "Potato Chips",
          image: "/potato-chips-bag.png",
          quantity: 3,
          store: "Walmart",
          price: 3.99,
        },
        {
          id: "6",
          name: "Soda 12-pack",
          image: "/soda-12-pack-cans.png",
          quantity: 2,
          store: "Costco",
          price: 4.99,
        },
      ],
    },
  ])

  const [activeList, setActiveList] = useState("1")
  const [quantities, setQuantities] = useState<Record<string, number>>({})

  const currentList = lists.find((list) => list.id === activeList)

  const updateQuantity = (itemId: string, change: number) => {
    const item = currentList?.items.find((i) => i.id === itemId)
    if (!item) return

    const currentQty = quantities[itemId] ?? item.quantity
    const newQty = Math.max(0, currentQty + change)
    setQuantities((prev) => ({ ...prev, [itemId]: newQty }))
  }

  const getItemQuantity = (itemId: string) => {
    const item = currentList?.items.find((i) => i.id === itemId)
    return quantities[itemId] ?? item?.quantity ?? 0
  }

  // Calculate store totals for cost analysis
  const calculateStoreTotals = (): StoreTotal[] => {
    if (!currentList) return []

    const storeMap = new Map<string, number>()

    currentList.items.forEach((item) => {
      const qty = getItemQuantity(item.id)
      const itemTotal = item.price * qty

      // Add to each store (simulating price comparison)
      const stores = ["Walmart", "Target", "Kroger", "Safeway", "Whole Foods"]
      stores.forEach((store) => {
        const priceVariation = store === item.store ? 1 : 0.85 + Math.random() * 0.3
        const storePrice = item.price * priceVariation
        storeMap.set(store, (storeMap.get(store) || 0) + storePrice * qty)
      })
    })

    const totals = Array.from(storeMap.entries()).map(([store, total]) => ({
      store,
      total: Math.round(total * 100) / 100,
    }))

    totals.sort((a, b) => a.total - b.total)

    // Add savings calculation
    const highest = totals[totals.length - 1]?.total || 0
    return totals.map((item, index) => ({
      ...item,
      savings: index === 0 ? 0 : Math.round((highest - item.total) * 100) / 100,
    }))
  }

  const storeTotals = calculateStoreTotals()
  const bestDeal = storeTotals[0]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">My Shopping Lists</h1>
              <p className="text-muted-foreground">Manage your grocery lists and find the best deals</p>
            </div>
            <div className="flex gap-3">
              <GrocerButton variant="ghost" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share List
              </GrocerButton>
              <GrocerButton variant="secondary" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Item
              </GrocerButton>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* List Tabs */}
            <Tabs value={activeList} onValueChange={setActiveList} className="mb-6">
              <TabsList className="grid w-full grid-cols-2">
                {lists.map((list) => (
                  <TabsTrigger key={list.id} value={list.id} className="flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4" />
                    {list.name}
                    <Badge variant="secondary" className="ml-1">
                      {list.items.length}
                    </Badge>
                  </TabsTrigger>
                ))}
              </TabsList>

              {lists.map((list) => (
                <TabsContent key={list.id} value={list.id}>
                  <GrocerCard>
                    <GrocerCardHeader>
                      <GrocerCardTitle className="flex items-center justify-between">
                        {list.name}
                        <Badge variant="outline">
                          {list.items.reduce((sum, item) => sum + getItemQuantity(item.id), 0)} items
                        </Badge>
                      </GrocerCardTitle>
                    </GrocerCardHeader>
                    <GrocerCardContent className="space-y-4">
                      {list.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-4 p-4 border rounded-xl hover:bg-muted/50 transition-colors"
                        >
                          <Image
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            width={60}
                            height={60}
                            className="rounded-lg object-cover"
                          />

                          <div className="flex-1">
                            <h3 className="font-medium text-foreground">{item.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              ${item.price} at {item.store}
                            </p>
                          </div>

                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2">
                              <GrocerButton
                                variant="ghost"
                                size="sm"
                                onClick={() => updateQuantity(item.id, -1)}
                                disabled={getItemQuantity(item.id) <= 0}
                              >
                                <Minus className="w-4 h-4" />
                              </GrocerButton>
                              <span className="w-8 text-center font-medium">{getItemQuantity(item.id)}</span>
                              <GrocerButton variant="ghost" size="sm" onClick={() => updateQuantity(item.id, 1)}>
                                <Plus className="w-4 h-4" />
                              </GrocerButton>
                            </div>

                            <div className="text-right min-w-[80px]">
                              <p className="font-semibold text-primary">
                                ${(item.price * getItemQuantity(item.id)).toFixed(2)}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </GrocerCardContent>
                  </GrocerCard>
                </TabsContent>
              ))}
            </Tabs>
          </div>

          {/* Cost Analysis Sidebar */}
          <div className="space-y-6">
            {/* Best Deal Card */}
            <GrocerCard className="border-primary/20 bg-primary/5">
              <GrocerCardHeader>
                <GrocerCardTitle className="flex items-center gap-2 text-primary">
                  <Target className="w-5 h-5" />
                  Smartest Choice
                </GrocerCardTitle>
              </GrocerCardHeader>
              <GrocerCardContent>
                {bestDeal && (
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1">{bestDeal.store}</div>
                    <div className="text-3xl font-bold text-foreground mb-2">${bestDeal.total.toFixed(2)}</div>
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      Best Deal
                    </Badge>
                  </div>
                )}
              </GrocerCardContent>
            </GrocerCard>

            {/* Store Comparison */}
            <GrocerCard>
              <GrocerCardHeader>
                <GrocerCardTitle>Store Comparison</GrocerCardTitle>
              </GrocerCardHeader>
              <GrocerCardContent className="space-y-3">
                {storeTotals.map((store, index) => (
                  <div key={store.store} className="flex items-center justify-between p-3 rounded-lg border">
                    <div>
                      <div className="font-medium">{store.store}</div>
                      {store.savings && store.savings > 0 && (
                        <div className="text-sm text-muted-foreground">Save ${store.savings.toFixed(2)}</div>
                      )}
                    </div>
                    <div className="text-right">
                      <div className={`font-semibold ${index === 0 ? "text-primary" : "text-foreground"}`}>
                        ${store.total.toFixed(2)}
                      </div>
                      {index === 0 && (
                        <Badge variant="secondary" className="text-xs bg-primary/10 text-primary">
                          Lowest
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </GrocerCardContent>
            </GrocerCard>

            {/* Action Buttons */}
            <div className="space-y-3">
              <GrocerButton className="w-full" size="lg">
                <Target className="w-4 h-4 mr-2" />
                Find Cheapest Basket
              </GrocerButton>
              <GrocerButton variant="secondary" className="w-full">
                <Plus className="w-4 h-4 mr-2" />
                Add New Item
              </GrocerButton>
              <GrocerButton variant="ghost" className="w-full">
                <Share2 className="w-4 h-4 mr-2" />
                Share This List
              </GrocerButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
