import * as React from "react"
import { cn } from "@/lib/utils"
import { Search, ChevronDown } from "lucide-react"

export interface GrocerInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: React.ReactNode
}

const GrocerInput = React.forwardRef<HTMLInputElement, GrocerInputProps>(
  ({ className, type, label, error, icon, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && <label className="text-sm font-medium text-foreground">{label}</label>}
        <div className="relative">
          {icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{icon}</div>}
          <input
            type={type}
            className={cn(
              "flex h-11 w-full rounded-xl border border-input bg-card px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
              icon && "pl-10",
              error && "border-destructive focus-visible:ring-destructive",
              className,
            )}
            ref={ref}
            {...props}
          />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
      </div>
    )
  },
)
GrocerInput.displayName = "GrocerInput"

// Search Bar Component
export interface GrocerSearchProps extends GrocerInputProps {
  onSearch?: (value: string) => void
}

const GrocerSearch = React.forwardRef<HTMLInputElement, GrocerSearchProps>(({ className, onSearch, ...props }, ref) => {
  return (
    <GrocerInput
      ref={ref}
      type="search"
      placeholder="Search for groceries, stores, or deals..."
      icon={<Search className="h-4 w-4" />}
      className={cn("text-base", className)}
      {...props}
    />
  )
})
GrocerSearch.displayName = "GrocerSearch"

// Select/Dropdown Component
export interface GrocerSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  options: { value: string; label: string }[]
}

const GrocerSelect = React.forwardRef<HTMLSelectElement, GrocerSelectProps>(
  ({ className, label, error, options, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && <label className="text-sm font-medium text-foreground">{label}</label>}
        <div className="relative">
          <select
            className={cn(
              "flex h-11 w-full appearance-none rounded-xl border border-input bg-card px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
              error && "border-destructive focus-visible:ring-destructive",
              className,
            )}
            ref={ref}
            {...props}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
      </div>
    )
  },
)
GrocerSelect.displayName = "GrocerSelect"

export { GrocerInput, GrocerSearch, GrocerSelect }
