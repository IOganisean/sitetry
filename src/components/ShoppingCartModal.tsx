"use client"

import { useCart } from "@/contexts/CartContext"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  X,
  Plus,
  Minus,
  ShoppingBag,
  Trash2,
  CreditCard,
  Truck
} from "lucide-react"

export function ShoppingCartModal() {
  const { state, removeItem, updateQuantity, closeCart, clearCart } = useCart()

  const formatPrice = (price: string) => {
    return price.replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1 ')
  }

  const formatTotal = (total: number) => {
    return `${total.toLocaleString('ru-RU')} руб.`
  }

  if (!state.isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-end">
      <div className="w-full max-w-md h-full bg-white shadow-2xl transform transition-transform duration-300 ease-in-out">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-green-50">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="h-6 w-6 text-green-600" />
            <h2 className="text-xl font-bold text-gray-800">Корзина</h2>
            {state.itemCount > 0 && (
              <Badge className="bg-green-600 text-white">
                {state.itemCount}
              </Badge>
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={closeCart}
            className="hover:bg-gray-200 rounded-full"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Cart Content */}
        <div className="flex-1 overflow-y-auto p-4 max-h-[calc(100vh-200px)]">
          {state.items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-600 mb-2">
                Корзина пуста
              </h3>
              <p className="text-gray-500 mb-6">
                Добавьте товары для оформления заказа
              </p>
              <Button
                onClick={closeCart}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                Продолжить покупки
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {state.items.map((item) => (
                <div
                  key={item.id}
                  className="group flex items-center space-x-4 p-4 bg-white border border-gray-200 rounded-lg hover:shadow-lg transition-shadow duration-200"
                >
                  {/* Product Image */}
                  <div className="flex-shrink-0 w-16 h-16 bg-gray-50 rounded-lg overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-gray-800 line-clamp-2 mb-1">
                      {item.name}
                    </h4>
                    <p className="text-xs text-gray-500 mb-2">
                      {item.id}
                    </p>

                    {/* Price */}
                    <div className="flex items-center space-x-2">
                      {item.oldPrice && (
                        <span className="text-xs text-gray-400 line-through">
                          {formatPrice(item.oldPrice)}
                        </span>
                      )}
                      <span className="text-sm font-bold text-green-600">
                        {formatPrice(item.price)}
                      </span>
                      {item.discount && (
                        <Badge className="bg-red-500 text-white text-xs">
                          {item.discount}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 w-8 p-0 hover:bg-red-50 hover:border-red-200"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>

                    <span className="w-8 text-center text-sm font-medium">
                      {item.quantity}
                    </span>

                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 w-8 p-0 hover:bg-green-50 hover:border-green-200"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>

                  {/* Remove Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-red-500 hover:text-red-700 hover:bg-red-50"
                    onClick={() => removeItem(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}

              {/* Clear Cart Button */}
              {state.items.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full mt-4 text-red-600 border-red-200 hover:bg-red-50"
                  onClick={clearCart}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Очистить корзину
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {state.items.length > 0 && (
          <div className="border-t border-gray-200 p-4 bg-gray-50">
            {/* Shipping Info */}
            <div className="flex items-center justify-between mb-3 text-sm">
              <div className="flex items-center space-x-2 text-green-600">
                <Truck className="h-4 w-4" />
                <span>Бесплатная доставка от 10 000 руб.</span>
              </div>
            </div>

            {/* Total */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-bold text-gray-800">Итого:</span>
              <span className="text-xl font-bold text-green-600">
                {formatTotal(state.total)}
              </span>
            </div>

            {/* Checkout Buttons */}
            <div className="space-y-2">
              <Button
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3"
                onClick={() => {
                  alert('Переход к оформлению заказа...')
                  closeCart()
                }}
              >
                <CreditCard className="h-4 w-4 mr-2" />
                Оформить заказ
              </Button>

              <Button
                variant="outline"
                className="w-full"
                onClick={closeCart}
              >
                Продолжить покупки
              </Button>
            </div>

            {/* Payment Methods */}
            <div className="mt-4 text-center">
              <p className="text-xs text-gray-500 mb-2">Принимаем к оплате:</p>
              <div className="flex justify-center space-x-2 text-xs text-gray-400">
                <span>VISA</span>
                <span>•</span>
                <span>MasterCard</span>
                <span>•</span>
                <span>МИР</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
