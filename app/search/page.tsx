"use client"

import { useState } from "react"
import { Search, Plus, Filter } from "lucide-react"
import { GrocerButton } from "@/components/grocer-iq/grocer-button"
import { GrocerInput } from "@/components/grocer-iq/grocer-input"

// Mock data for demonstration
const mockProducts = [
  {
    id: 1,
    name: "Organic Large Brown Eggs",
    image: "/organic-eggs.png",
    bestPrice: 4.99,
    bestStore: "Kroger",
    otherPrices: [
      { store: "Walmart", price: 5.29 },
      { store: "H-E-B", price: 5.49 },
    ],
  },
  {
    id: 2,
    name: "Organic Free-Range Eggs",
    image: "/free-range-eggs.png",
    bestPrice: 6.99,
    bestStore: "Whole Foods",
    otherPrices: [
      { store: "Kroger", price: 7.49 },
      { store: "Walmart", price: 7.29 },
    ],
  },
  {
    id: 3,
    name: "Cage-Free Large Eggs",
    image: "/cage-free-eggs.png",
    bestPrice: 3.99,
    bestStore: "H-E-B",
    otherPrices: [
      { store: "Walmart", price: 4.19 },
      { store: "Kroger", price: 4.29 },
    ],
  },
  {
    id: 4,
    name: "Organic Pasture-Raised Eggs",
    image: "/pasture-eggs.png",
    bestPrice: 8.99,
    bestStore: "Whole Foods",
    otherPrices: [
      { store: "Kroger", price: 9.49 },
      { store: "H-E-B", price: 9.29 },
    ],
  },
  {
    id: 5,
    name: "Large White Eggs",
    image: "/white-eggs.png",
    bestPrice: 2.99,
    bestStore: "Walmart",
    otherPrices: [
      { store: "H-E-B", price: 3.19 },
      { store: "Kroger", price: 3.29 },
    ],
  },
  {
    id: 6,
    name: "Organic Medium Brown Eggs",
    image: "/medium-eggs.png",
    bestPrice: 4.49,
    bestStore: "Kroger",
    otherPrices: [
      { store: "Walmart", price: 4.79 },
      { store: "H-E-B", price: 4.99 },
    ],
  },
]

const stores = ["Walmart", "Kroger", "H-E-B", "Whole Foods", "Target"]
const categories = ["Dairy", "Produce", "Pantry", "Meat", "Frozen"]
const dietaryNeeds = ["Gluten-Free", "Vegan", "Organic", "Keto", "Low-Sodium"]

export default function SearchResultsPage() {
  const [searchQuery, setSearchQuery] = useState("organic eggs")
  const [selectedStores, setSelectedStores] = useState<string[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedDietary, setSelectedDietary] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([0, 20])
  const [showFilters, setShowFilters] = useState(false)

  const handleFilterChange = (type: string, value: string) => {
    switch (type) {
      case "store":
        setSelectedStores((prev) => (prev.includes(value) ? prev.filter((s) => s !== value) : [...prev, value]))
        break
      case "category":
        setSelectedCategories((prev) => (prev.includes(value) ? prev.filter((c) => c !== value) : [...prev, value]))
        break
      case "dietary":
        setSelectedDietary((prev) => (prev.includes(value) ? prev.filter((d) => d !== value) : [...prev, value]))
        break
    }
  }

  return (
    <div className="min-h-screen bg-grocer-background">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <h1 className="text-2xl font-bold text-grocer-primary">GrocerIQ</h1>
              <div className="hidden md:flex items-center space-x-2 flex-1 max-w-md">
                <GrocerInput
                  type="text"
                  placeholder="Search for products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1"
                />
                <GrocerButton size="sm">
                  <Search className="h-4 w-4" />
                </GrocerButton>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden p-2 text-grocer-text hover:text-grocer-primary"
              >
                <Filter className="h-5 w-5" />
              </button>
              <GrocerButton variant="ghost">Login</GrocerButton>
              <GrocerButton size="sm">Sign Up</GrocerButton>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Search Results Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-grocer-text mb-2">Search Results for "{searchQuery}"</h2>
          <p className="text-grocer-text-light">
            Found {mockProducts.length} products • Showing best prices in your area
          </p>
        </div>

        <div className="flex gap-6">
          {/* Filter Sidebar */}
          <aside
            className={`${showFilters ? "block" : "hidden"} md:block w-full md:w-1/4 bg-white rounded-lg p-6 h-fit sticky top-24`}
          >
            <h3 className="text-lg font-semibold text-grocer-text mb-4">Filters</h3>

            {/* Store Filter */}
            <div className="mb-6">
              <h4 className="font-medium text-grocer-text mb-3">Store</h4>
              <div className="space-y-2">
                {stores.map((store) => (
                  <label key={store} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedStores.includes(store)}
                      onChange={() => handleFilterChange("store", store)}
                      className="rounded border-gray-300 text-grocer-primary focus:ring-grocer-primary"
                    />
                    <span className="text-sm text-grocer-text">{store}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div className="mb-6">
              <h4 className="font-medium text-grocer-text mb-3">Category</h4>
              <div className="space-y-2">
                {categories.map((category) => (
                  <label key={category} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => handleFilterChange("category", category)}
                      className="rounded border-gray-300 text-grocer-primary focus:ring-grocer-primary"
                    />
                    <span className="text-sm text-grocer-text">{category}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Dietary Needs Filter */}
            <div className="mb-6">
              <h4 className="font-medium text-grocer-text mb-3">Dietary Needs</h4>
              <div className="space-y-2">
                {dietaryNeeds.map((dietary) => (
                  <label key={dietary} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedDietary.includes(dietary)}
                      onChange={() => handleFilterChange("dietary", dietary)}
                      className="rounded border-gray-300 text-grocer-primary focus:ring-grocer-primary"
                    />
                    <span className="text-sm text-grocer-text">{dietary}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range Filter */}
            <div className="mb-6">
              <h4 className="font-medium text-grocer-text mb-3">Price Range</h4>
              <div className="space-y-3">
                <input
                  type="range"
                  min="0"
                  max="20"
                  step="0.50"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, Number.parseFloat(e.target.value)])}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-sm text-grocer-text-light">
                  <span>$0</span>
                  <span>${priceRange[1]}</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Results Grid */}
          <main className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="aspect-square bg-gray-100 flex items-center justify-center">
                    <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-gray-400 text-xs">Image</span>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="font-medium text-grocer-text mb-2 line-clamp-2">{product.name}</h3>

                    <div className="mb-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-2xl font-bold text-grocer-primary">${product.bestPrice}</span>
                        <button className="p-2 text-grocer-text-light hover:text-grocer-primary hover:bg-grocer-background rounded-full transition-colors">
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-sm font-medium text-grocer-text">Best at {product.bestStore}</p>
                    </div>

                    <div className="text-xs text-grocer-text-light space-y-1">
                      {product.otherPrices.slice(0, 2).map((price, index) => (
                        <div key={index} className="flex justify-between">
                          <span>{price.store}:</span>
                          <span>${price.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
