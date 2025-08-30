import { GrocerCard, GrocerCardContent, GrocerCardFooter, GrocerCardHeader, GrocerCardTitle } from "./grocer-card"
import { GrocerButton } from "./grocer-button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Star } from "lucide-react"

interface ProductCardProps {
  name: string
  price: string
  originalPrice?: string
  store: string
  rating?: number
  distance?: string
  imageUrl?: string
  onSale?: boolean
}

export function ProductCard({
  name,
  price,
  originalPrice,
  store,
  rating,
  distance,
  imageUrl,
  onSale = false,
}: ProductCardProps) {
  return (
    <GrocerCard className="overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="aspect-square relative overflow-hidden bg-muted">
        {imageUrl ? (
          <img src={imageUrl || "/placeholder.svg"} alt={name} className="object-cover w-full h-full" />
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <span className="text-sm">No image</span>
          </div>
        )}
        {onSale && <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground">Sale</Badge>}
      </div>

      <GrocerCardHeader className="pb-2">
        <GrocerCardTitle className="text-base line-clamp-2">{name}</GrocerCardTitle>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-3 w-3" />
          <span>{store}</span>
          {distance && <span>• {distance}</span>}
        </div>
      </GrocerCardHeader>

      <GrocerCardContent className="pt-0">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl font-bold text-primary">{price}</span>
          {originalPrice && <span className="text-sm text-muted-foreground line-through">{originalPrice}</span>}
        </div>

        {rating && (
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-accent text-accent" />
            <span className="text-sm font-medium">{rating}</span>
            <span className="text-sm text-muted-foreground">/5</span>
          </div>
        )}
      </GrocerCardContent>

      <GrocerCardFooter>
        <GrocerButton variant="primary" className="w-full">
          View Details
        </GrocerButton>
      </GrocerCardFooter>
    </GrocerCard>
  )
}
