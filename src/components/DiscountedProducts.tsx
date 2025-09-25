"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/contexts/CartContext"
import { ShoppingCart, Heart, Eye, Star } from "lucide-react"

const discountedProducts = [
  {
    id: "p0000008961",
    name: "Микросхема PIC24F16KA102-I/SO",
    description: "Память 16КБ, 16-бит, SOIC-28",
    oldPrice: "1968 руб.",
    price: "591 руб.",
    discount: "СКИДКА 70%",
    image: "https://ext.same-assets.com/3815016873/3211475028.webp",
    rating: 4.5,
    inStock: true
  },
  {
    id: "p0000010729",
    name: "Пластиковая нить фиолетовая 3D-PLA3.0-VLT-1",
    description: "PLA нить, D=3мм, 1кг",
    oldPrice: "1774 руб.",
    price: "710 руб.",
    discount: "СКИДКА 60%",
    image: "https://ext.same-assets.com/3815016873/3837733864.webp",
    rating: 4.3,
    inStock: true
  },
  {
    id: "p0000010898",
    name: "Вольтметр VM100G-2",
    description: "100В, разрешение 1В",
    oldPrice: "154 руб.",
    price: "139 руб.",
    discount: "СКИДКА 10%",
    image: "https://ext.same-assets.com/3815016873/4215073545.webp",
    rating: 4.7,
    inStock: true
  },
  {
    id: "p0000010606",
    name: "Шестерня для подачи нити 3D-STG-01-3",
    description: "под вал 5мм, нить 3мм",
    oldPrice: "410 руб.",
    price: "164 руб.",
    discount: "СКИДКА 60%",
    image: "https://ext.same-assets.com/3815016873/317730226.webp",
    rating: 4.4,
    inStock: true
  }
]

export function DiscountedProducts() {
  const { addItem, openCart } = useCart()

  const handleAddToCart = (product: typeof discountedProducts[0]) => {
    if (!product.inStock) return

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      description: product.description,
      oldPrice: product.oldPrice,
      discount: product.discount
    })

    // Show a brief success notification
    // You could implement a toast notification here
  }

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Товары со скидкой</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {discountedProducts.map((product) => (
            <Card
              key={product.id}
              className="group cursor-pointer relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:scale-105 border-0 bg-white"
            >
              <CardContent className="p-0">
                {/* Discount Badge */}
                <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600 text-white z-20 animate-pulse shadow-lg">
                  {product.discount}
                </Badge>

                {/* Product Image Container */}
                <div className="relative overflow-hidden bg-gray-50">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-contain bg-white transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Overlay with action buttons */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                    <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="rounded-full w-10 h-10 p-0 hover:bg-green-600 hover:text-white transition-colors duration-200"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="rounded-full w-10 h-10 p-0 hover:bg-red-500 hover:text-white transition-colors duration-200"
                      >
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="absolute top-2 right-2 bg-white bg-opacity-90 rounded-full px-2 py-1 flex items-center space-x-1 text-xs font-medium">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span>{product.rating}</span>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-4 space-y-3">
                  <p className="text-sm text-gray-500 group-hover:text-green-600 transition-colors duration-200">
                    {product.id}
                  </p>
                  <h3 className="font-semibold text-sm line-clamp-3 group-hover:text-green-700 transition-colors duration-200">
                    {product.name}
                  </h3>
                  <p className="text-xs text-gray-600">
                    {product.description}
                  </p>

                  {/* Price with animation */}
                  <div className="space-y-1">
                    <span className="text-sm text-gray-400 line-through transition-all duration-300 group-hover:text-red-400">
                      {product.oldPrice}
                    </span>
                    <div className="text-xl font-bold text-green-600 group-hover:text-green-700 transition-all duration-300 group-hover:scale-110 origin-left">
                      {product.price}
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">с НДС</p>

                  {/* Add to Cart Button */}
                  <Button
                    className="w-full bg-green-600 hover:bg-green-700 text-white transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                    onClick={() => handleAddToCart(product)}
                  >
                    <ShoppingCart className="h-4 w-4 mr-2 transition-transform duration-200 group-hover:animate-bounce" />
                    В корзину
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Enhanced Pagination dots */}
        <div className="flex justify-center mt-8 space-x-2">
          {[0, 1, 2, 3, 4].map((index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 ${
                index === 0
                  ? 'bg-green-600 shadow-lg'
                  : 'bg-gray-300 hover:bg-green-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
