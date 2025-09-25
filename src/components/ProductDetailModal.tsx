"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { useCart } from "@/contexts/CartContext"
import { type Product } from "@/contexts/SearchContext"
import {
  X,
  ShoppingCart,
  Heart,
  Share2,
  Star,
  Plus,
  Minus,
  Truck,
  Shield,
  Clock,
  Phone,
  Download,
  FileText
} from "lucide-react"

interface ProductDetailModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
}

const getProductSpecifications = (productId: string) => {
  const specs: Record<string, any> = {
    "RD-00008593": {
      general: {
        "Тип": "Модуль входов",
        "Интерфейс": "RS485",
        "Напряжение питания": "24VDC",
        "Количество входов": "32",
        "Тип входов": "Дискретные",
        "Изоляция": "Гальваническая"
      },
      electrical: {
        "Потребляемая мощность": "5 Вт",
        "Входное напряжение": "24V ±10%",
        "Логический 0": "0...5V",
        "Логический 1": "15...30V",
        "Входной ток": "7мА при 24V"
      },
      mechanical: {
        "Габариты": "100 x 70 x 25 мм",
        "Вес": "120 г",
        "Степень защиты": "IP20",
        "Рабочая температура": "-10...+50°C",
        "Относительная влажность": "5...95% без конденсации"
      }
    },
    "RD-00008484": {
      general: {
        "Тип": "Линейный актуатор",
        "Модель": "RY-AL01C-500",
        "Ход": "500 мм",
        "Скорость": "300 мм/мин",
        "Усилие": "200 Н",
        "Тип управления": "Серводвигатель"
      },
      electrical: {
        "Напряжение питания": "24VDC",
        "Потребляемая мощность": "120 Вт",
        "Тип двигателя": "Бесщеточный серводвигатель",
        "Энкодер": "Встроенный абсолютный"
      },
      mechanical: {
        "Габариты": "600 x 80 x 80 мм",
        "Вес": "3.2 кг",
        "Материал корпуса": "Алюминиевый сплав",
        "Тип передачи": "Винтовая пара",
        "Люфт": "< 0.1 мм"
      }
    }
  }

  return specs[productId] || {
    general: { "Информация": "Детальные характеристики уточняйте у менеджера" }
  }
}

const getRelatedProducts = (currentProduct: Product): Product[] => {
  // Mock related products - in a real app, this would be fetched from an API
  return [
    {
      id: "RD-00001755",
      name: "Датчик оптический HG-J12-T20P2*20L",
      description: "Индуктивный, бесконтактный",
      price: "1 544 руб.",
      image: "https://ext.same-assets.com/3815016873/1118360423.webp",
      rating: 4.4,
      inStock: true,
      category: "electronics",
      tags: ["датчик", "оптический"]
    },
    {
      id: "RD-00001402",
      name: "Опорно-поворотный подшипник RU85",
      description: "D=120, d=55, P5, CC0",
      price: "26 773 руб.",
      image: "https://ext.same-assets.com/3815016873/2621639981.webp",
      rating: 4.3,
      inStock: true,
      category: "components",
      tags: ["подшипник", "опорно-поворотный"]
    }
  ].filter(p => p.id !== currentProduct.id)
}

export function ProductDetailModal({ product, isOpen, onClose }: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'related'>('overview')
  const { addItem } = useCart()

  if (!isOpen || !product) return null

  const specifications = getProductSpecifications(product.id)
  const relatedProducts = getRelatedProducts(product)

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        description: product.description,
        oldPrice: product.oldPrice,
        discount: product.discount
      })
    }
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="sticky top-0 bg-white border-b p-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-bold text-gray-800">{product.name}</h2>
            {product.isNew && (
              <Badge className="bg-green-600 text-white">НОВИНКА</Badge>
            )}
            {!product.inStock && (
              <Badge variant="destructive">НЕТ В НАЛИЧИИ</Badge>
            )}
          </div>
          <Button variant="ghost" onClick={onClose}>
            <X className="h-6 w-6" />
          </Button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* Left Column - Image and Basic Info */}
            <div>
              <div className="bg-gray-50 rounded-lg p-8 mb-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-80 object-contain"
                />
              </div>

              {/* Quick Actions */}
              <div className="flex space-x-4">
                <Button variant="outline" className="flex-1">
                  <Heart className="h-4 w-4 mr-2" />
                  В избранное
                </Button>
                <Button variant="outline" className="flex-1">
                  <Share2 className="h-4 w-4 mr-2" />
                  Поделиться
                </Button>
              </div>
            </div>

            {/* Right Column - Product Details */}
            <div>
              <div className="mb-6">
                <p className="text-gray-600 mb-2">Артикул: {product.id}</p>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="ml-1 font-medium">{product.rating}</span>
                  </div>
                  <span className="text-gray-500">•</span>
                  <span className="text-gray-600">47 отзывов</span>
                </div>

                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  {product.description}
                </p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-center space-x-4 mb-2">
                  {product.oldPrice && (
                    <span className="text-xl text-gray-400 line-through">
                      {product.oldPrice}
                    </span>
                  )}
                  <span className="text-3xl font-bold text-green-600">
                    {product.price}
                  </span>
                  {product.discount && (
                    <Badge className="bg-red-500 text-white">
                      {product.discount}
                    </Badge>
                  )}
                </div>
                <p className="text-gray-600">с НДС</p>
              </div>

              {/* Quantity and Add to Cart */}
              <div className="mb-6">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="font-medium">Количество:</span>
                  <div className="flex items-center border rounded-md">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="px-4 py-2 min-w-[3rem] text-center">{quantity}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <Button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 text-lg"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  {product.inStock ? `Добавить в корзину (${quantity} шт.)` : "Нет в наличии"}
                </Button>
              </div>

              {/* Additional Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center space-x-2 text-sm">
                  <Truck className="h-4 w-4 text-green-600" />
                  <span>Доставка от 2-х дней</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Shield className="h-4 w-4 text-green-600" />
                  <span>Гарантия 12 месяцев</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Clock className="h-4 w-4 text-green-600" />
                  <span>В наличии на складе</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Phone className="h-4 w-4 text-green-600" />
                  <span>Консультация 8 800 555-63-74</span>
                </div>
              </div>

              {/* Download Links */}
              <div className="border-t pt-4">
                <p className="font-medium mb-2">Документация:</p>
                <div className="flex space-x-4">
                  <Button variant="outline" size="sm">
                    <FileText className="h-4 w-4 mr-2" />
                    Техпаспорт
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Руководство
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-8">
            <div className="border-b">
              <nav className="flex space-x-8">
                {[
                  { key: 'overview', label: 'Обзор' },
                  { key: 'specs', label: 'Характеристики' },
                  { key: 'related', label: 'Похожие товары' }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key as any)}
                    className={`py-2 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.key
                        ? 'border-green-600 text-green-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="py-6">
              {activeTab === 'overview' && (
                <div>
                  <h3 className="text-xl font-bold mb-4">Описание товара</h3>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {product.description} - высококачественное оборудование для промышленной автоматизации.
                    Изделие разработано с учетом современных требований к надежности и функциональности.
                  </p>
                  <h4 className="font-semibold mb-2">Области применения:</h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>Промышленная автоматизация</li>
                    <li>Станки с ЧПУ</li>
                    <li>Робототехника</li>
                    <li>Конвейерные системы</li>
                  </ul>
                </div>
              )}

              {activeTab === 'specs' && (
                <div>
                  <h3 className="text-xl font-bold mb-4">Технические характеристики</h3>
                  {Object.entries(specifications).map(([category, specs]) => (
                    <div key={category} className="mb-6">
                      <h4 className="font-semibold mb-3 text-green-600 capitalize">
                        {category === 'general' ? 'Общие характеристики' :
                         category === 'electrical' ? 'Электрические характеристики' :
                         category === 'mechanical' ? 'Механические характеристики' : category}
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Object.entries(specs || {}).map(([key, value]) => (
                          <div key={key} className="flex justify-between border-b border-gray-200 py-2">
                            <span className="font-medium">{key}:</span>
                            <span className="text-gray-700">{String(value)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'related' && (
                <div>
                  <h3 className="text-xl font-bold mb-4">Похожие товары</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {relatedProducts.map((relatedProduct) => (
                      <Card key={relatedProduct.id} className="cursor-pointer hover:shadow-lg transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex space-x-4">
                            <img
                              src={relatedProduct.image}
                              alt={relatedProduct.name}
                              className="w-20 h-20 object-contain bg-gray-50 rounded"
                            />
                            <div className="flex-1">
                              <h4 className="font-semibold text-sm mb-1">{relatedProduct.name}</h4>
                              <p className="text-xs text-gray-600 mb-2">{relatedProduct.description}</p>
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-green-600">{relatedProduct.price}</span>
                                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                  В корзину
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
