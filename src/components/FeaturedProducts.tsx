"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/contexts/CartContext"
import { useSearch, type Product } from "@/contexts/SearchContext"
import { ProductDetailModal } from "@/components/ProductDetailModal"
import { ShoppingCart, Heart, Eye, Star } from "lucide-react"
import { useToast, showCartToast } from "@/components/ToastNotification"

const allProducts: Product[] = [
  {
    id: "RD-00008593",
    name: "Модуль входов PLP-32-RS485",
    description: "32 дискретных входа, RS485, 24VDC",
    price: "15 044 руб.",
    image: "https://ext.same-assets.com/3815016873/1638604913.webp",
    rating: 4.8,
    inStock: true,
    isNew: true,
    category: "electronics",
    tags: ["модуль", "входы", "rs485", "дискретные", "автоматизация"]
  },
  {
    id: "RD-00008484",
    name: "Актуатор линейный RY-AL01C-500",
    description: "300мм/мин, 200Н, ход 500мм",
    price: "46 950 руб.",
    image: "https://ext.same-assets.com/3815016873/1915412834.webp",
    rating: 4.9,
    inStock: true,
    isNew: false,
    category: "drivers",
    tags: ["актуатор", "линейный", "привод", "двигатель"]
  },
  {
    id: "RD-00002088",
    name: "Пневматический зажим CP15S-NC",
    description: "650Н*м. нормально замкнутый",
    price: "71 546 руб.",
    image: "https://ext.same-assets.com/3815016873/618529474.webp",
    rating: 4.7,
    inStock: true,
    isNew: false,
    category: "components",
    tags: ["пневматический", "зажим", "нормально", "замкнутый"]
  },
  {
    id: "RD-00001805",
    name: "Модуль вращающейся гайки ШВП",
    description: "для SFU1605/1610, DFU1605/1610",
    price: "36 700 руб.",
    image: "https://ext.same-assets.com/3815016873/2499724951.webp",
    rating: 4.6,
    inStock: false,
    isNew: false,
    category: "components",
    tags: ["модуль", "гайка", "швп", "вращающаяся", "sfu"]
  },
  {
    id: "RD-00001755",
    name: "Датчик оптический HG-J12-T20P2*20L",
    description: "Индуктивный, бесконтактный, 20000, M12, 10...30VDC, 1.5А",
    price: "1 544 руб.",
    image: "https://ext.same-assets.com/3815016873/1118360423.webp",
    rating: 4.4,
    inStock: true,
    isNew: false,
    category: "electronics",
    tags: ["датчик", "оптический", "индуктивный", "бесконтактный"]
  },
  {
    id: "RD-00001402",
    name: "Опорно-поворотный подшипник RU85",
    description: "D=120, d=55, P5, CC0, опорный подшипник UU",
    price: "26 773 руб.",
    image: "https://ext.same-assets.com/3815016873/2621639981.webp",
    rating: 4.3,
    inStock: true,
    isNew: false,
    category: "components",
    tags: ["подшипник", "опорно-поворотный", "ru85"]
  }
]

export function FeaturedProducts() {
  const { addItem, openCart } = useCart()
  const { searchState, getFilteredProducts } = useSearch()
  const { showToast } = useToast()
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Filter products based on search criteria
  const filteredProducts = getFilteredProducts(allProducts)

  // If no search filters applied, show only first 4 products
  const displayProducts = (searchState.query || searchState.category || searchState.inStockOnly)
    ? filteredProducts
    : allProducts.slice(0, 4)

  const handleAddToCart = (product: Product) => {
    if (!product.inStock) return

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      description: product.description
    })

    // Show success toast with action to go to cart
    showCartToast(showToast, openCart)(product.name)
  }

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedProduct(null)
  }

  return (
    <>
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">
              {(searchState.query || searchState.category || searchState.inStockOnly)
                ? `Результаты поиска (${filteredProducts.length})`
                : "Рекомендуемые товары"
              }
            </h2>

            {/* Show active filters */}
            {(searchState.query || searchState.category) && (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Фильтры:</span>
                {searchState.query && (
                  <Badge variant="outline">"{searchState.query}"</Badge>
                )}
                {searchState.category && (
                  <Badge variant="outline">
                    {searchState.category === 'electronics' ? 'Электроника' :
                     searchState.category === 'drivers' ? 'Электропривод' :
                     searchState.category === 'components' ? 'Комплектующие' :
                     searchState.category}
                  </Badge>
                )}
              </div>
            )}
          </div>

          {displayProducts.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <ShoppingCart className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-600 mb-2">
                Товары не найдены
              </h3>
              <p className="text-gray-500">
                Попробуйте изменить критерии поиска или сбросить фильтры
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {displayProducts.map((product) => (
                <Card
                  key={product.id}
                  className="group cursor-pointer relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:scale-105 border-0 bg-white"
                >
                  <CardContent className="p-0">
                    {/* Product Image Container */}
                    <div className="relative overflow-hidden bg-gray-50">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-contain bg-white transition-transform duration-500 group-hover:scale-110"
                        onClick={() => handleViewDetails(product)}
                      />

                      {/* Overlay with action buttons */}
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                        <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                          <Button
                            size="sm"
                            variant="secondary"
                            className="rounded-full w-10 h-10 p-0 hover:bg-green-600 hover:text-white transition-colors duration-200"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleViewDetails(product)
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="secondary"
                            className="rounded-full w-10 h-10 p-0 hover:bg-red-500 hover:text-white transition-colors duration-200"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Heart className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Badges */}
                      <div className="absolute top-2 left-2 flex flex-col space-y-1">
                        {product.isNew && (
                          <Badge className="bg-green-600 text-white animate-pulse">
                            НОВИНКА
                          </Badge>
                        )}
                        {!product.inStock && (
                          <Badge variant="destructive" className="bg-red-500">
                            НЕТ В НАЛИЧИИ
                          </Badge>
                        )}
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
                      <h3
                        className="font-semibold text-lg line-clamp-2 group-hover:text-green-700 transition-colors duration-200 cursor-pointer"
                        onClick={() => handleViewDetails(product)}
                      >
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {product.description}
                      </p>

                      {/* Price */}
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-green-600 group-hover:text-green-700 transition-colors duration-200">
                          {product.price}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">с НДС</p>

                      {/* Add to Cart Button */}
                      <Button
                        className="w-full bg-green-600 hover:bg-green-700 text-white transition-all duration-300 transform hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                        disabled={!product.inStock}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleAddToCart(product)
                        }}
                      >
                        <ShoppingCart className="h-4 w-4 mr-2 transition-transform duration-200 group-hover:animate-bounce" />
                        {product.inStock ? "В корзину" : "Нет в наличии"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Show pagination only when not searching */}
          {!searchState.query && !searchState.category && !searchState.inStockOnly && (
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
          )}
        </div>
      </section>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  )
}
