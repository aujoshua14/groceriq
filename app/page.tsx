"use client"

import { useState } from "react"
import { GrocerButton } from "@/components/grocer-iq/grocer-button"
import { GrocerSearch } from "@/components/grocer-iq/grocer-input"
import { Search, BarChart3, List, Bell } from "lucide-react"

export default function GrocerIQHomepage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [zipCode, setZipCode] = useState("")

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-primary">GrocerIQ</h1>
            <div className="flex items-center gap-4">
              <GrocerButton variant="ghost" size="sm">
                Login
              </GrocerButton>
              <GrocerButton variant="primary" size="sm">
                Sign Up
              </GrocerButton>
            </div>
          </div>
        </div>
      </header>

      <section className="bg-gradient-to-b from-background to-muted/20 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">Shop Smarter, Not Harder</h1>
          <p className="text-xl md:text-2xl text-muted-foreground text-balance mb-12 max-w-3xl mx-auto">
            Find the best grocery prices in your area, instantly.
          </p>

          <div className="max-w-2xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="flex-1">
                <GrocerSearch
                  placeholder="Search for groceries, brands, or products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="text-lg py-4"
                />
              </div>
              <div className="md:w-48">
                <input
                  type="text"
                  placeholder="ZIP Code"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  className="w-full px-4 py-4 text-lg border border-input rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
            <GrocerButton variant="primary" size="xl" className="w-full md:w-auto px-12">
              <Search className="w-5 h-5 mr-2" />
              Search
            </GrocerButton>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <BarChart3 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Compare Prices</h3>
              <p className="text-muted-foreground leading-relaxed">
                See real-time prices from multiple stores in your area and find the best deals on your favorite
                products.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <List className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Create Shopping Lists</h3>
              <p className="text-muted-foreground leading-relaxed">
                Build smart shopping lists that automatically show you where to find each item at the lowest price.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Bell className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Get Price Alerts</h3>
              <p className="text-muted-foreground leading-relaxed">
                Never miss a deal again. Get notified when your favorite products go on sale at nearby stores.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
