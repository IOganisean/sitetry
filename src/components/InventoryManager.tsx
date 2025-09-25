"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Bell,
  Package,
  AlertTriangle,
  TrendingDown,
  TrendingUp,
  RefreshCw,
  X
} from "lucide-react"

interface StockAlert {
  id: string
  productId: string
  productName: string
  currentStock: number
  threshold: number
  type: 'low_stock' | 'out_of_stock' | 'restock_needed'
  timestamp: string
}

interface InventoryItem {
  id: string
  name: string
  currentStock: number
  threshold: number
  reserved: number
  incoming: number
  lastUpdated: string
}

// Mock data for real-time updates
const mockInventory: InventoryItem[] = [
  {
    id: "RD-00008593",
    name: "Модуль входов PLP-32-RS485",
    currentStock: 5,
    threshold: 10,
    reserved: 2,
    incoming: 20,
    lastUpdated: new Date().toISOString()
  },
  {
    id: "RD-00008484",
    name: "Актуатор линейный RY-AL01C-500",
    currentStock: 0,
    threshold: 5,
    reserved: 3,
    incoming: 15,
    lastUpdated: new Date().toISOString()
  }
]

interface InventoryManagerProps {
  isOpen: boolean
  onClose: () => void
}

export function InventoryManager({ isOpen, onClose }: InventoryManagerProps) {
  const [inventory, setInventory] = useState<InventoryItem[]>(mockInventory)
  const [alerts, setAlerts] = useState<StockAlert[]>([])
  const [isUpdating, setIsUpdating] = useState(false)
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date())

  // Simulate real-time inventory updates
  useEffect(() => {
    if (!isOpen) return

    const interval = setInterval(() => {
      // Simulate stock level changes
      setInventory(prev => prev.map(item => {
        const stockChange = Math.floor(Math.random() * 3) - 1 // -1, 0, or 1
        const newStock = Math.max(0, item.currentStock + stockChange)

        return {
          ...item,
          currentStock: newStock,
          lastUpdated: new Date().toISOString()
        }
      }))

      setLastUpdate(new Date())
    }, 10000) // Update every 10 seconds

    return () => clearInterval(interval)
  }, [isOpen])

  // Generate alerts based on inventory levels
  useEffect(() => {
    const newAlerts: StockAlert[] = []

    inventory.forEach(item => {
      if (item.currentStock === 0) {
        newAlerts.push({
          id: `alert-${item.id}-${Date.now()}`,
          productId: item.id,
          productName: item.name,
          currentStock: item.currentStock,
          threshold: item.threshold,
          type: 'out_of_stock',
          timestamp: new Date().toISOString()
        })
      } else if (item.currentStock <= item.threshold) {
        newAlerts.push({
          id: `alert-${item.id}-${Date.now()}`,
          productId: item.id,
          productName: item.name,
          currentStock: item.currentStock,
          threshold: item.threshold,
          type: 'low_stock',
          timestamp: new Date().toISOString()
        })
      }
    })

    setAlerts(newAlerts)
  }, [inventory])

  const handleManualRefresh = async () => {
    setIsUpdating(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setLastUpdate(new Date())
    setIsUpdating(false)
  }

  const getStockStatus = (item: InventoryItem) => {
    if (item.currentStock === 0) return { status: 'out_of_stock', color: 'bg-red-500', text: 'Нет в наличии' }
    if (item.currentStock <= item.threshold) return { status: 'low_stock', color: 'bg-yellow-500', text: 'Низкий остаток' }
    return { status: 'in_stock', color: 'bg-green-500', text: 'В наличии' }
  }

  const getAlertIcon = (type: StockAlert['type']) => {
    switch (type) {
      case 'out_of_stock': return <AlertTriangle className="h-4 w-4 text-red-600" />
      case 'low_stock': return <TrendingDown className="h-4 w-4 text-yellow-600" />
      case 'restock_needed': return <Package className="h-4 w-4 text-blue-600" />
      default: return <Bell className="h-4 w-4" />
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Package className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Управление складом</h2>
              <p className="text-gray-600">
                Последнее обновление: {lastUpdate.toLocaleTimeString('ru-RU')}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              onClick={handleManualRefresh}
              disabled={isUpdating}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${isUpdating ? 'animate-spin' : ''}`} />
              Обновить
            </Button>
            <Button variant="ghost" onClick={onClose}>
              <X className="h-6 w-6" />
            </Button>
          </div>
        </div>

        <div className="p-6">

          {/* Alerts Section */}
          {alerts.length > 0 && (
            <Card className="mb-6 border-red-200">
              <CardHeader className="bg-red-50">
                <CardTitle className="flex items-center space-x-2 text-red-800">
                  <AlertTriangle className="h-5 w-5" />
                  <span>Критические уведомления ({alerts.length})</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-3">
                  {alerts.map((alert) => (
                    <div
                      key={alert.id}
                      className="flex items-center justify-between p-3 bg-white border border-red-200 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        {getAlertIcon(alert.type)}
                        <div>
                          <p className="font-medium">{alert.productName}</p>
                          <p className="text-sm text-gray-600">
                            {alert.type === 'out_of_stock' ? 'Товар закончился' :
                             `Остаток: ${alert.currentStock} шт. (порог: ${alert.threshold})`}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-red-500 text-white">
                          {alert.type === 'out_of_stock' ? 'Критично' : 'Внимание'}
                        </Badge>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(alert.timestamp).toLocaleTimeString('ru-RU')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Inventory Table */}
          <Card>
            <CardHeader>
              <CardTitle>Остатки на складе</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left p-4 font-medium">Товар</th>
                      <th className="text-left p-4 font-medium">Остаток</th>
                      <th className="text-left p-4 font-medium">Статус</th>
                      <th className="text-left p-4 font-medium">Обновлено</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inventory.map((item) => {
                      const status = getStockStatus(item)
                      return (
                        <tr key={item.id} className="border-b hover:bg-gray-50">
                          <td className="p-4">
                            <div>
                              <p className="font-medium">{item.name}</p>
                              <p className="text-sm text-gray-600 font-mono">{item.id}</p>
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center space-x-2">
                              <span className={`font-bold ${item.currentStock <= item.threshold ? 'text-red-600' : 'text-gray-800'}`}>
                                {item.currentStock}
                              </span>
                              <span className="text-gray-500">шт.</span>
                              {item.currentStock <= item.threshold && (
                                <AlertTriangle className="h-4 w-4 text-red-500" />
                              )}
                            </div>
                          </td>
                          <td className="p-4">
                            <Badge className={`${status.color} text-white`}>
                              {status.text}
                            </Badge>
                          </td>
                          <td className="p-4 text-sm text-gray-600">
                            {new Date(item.lastUpdated).toLocaleTimeString('ru-RU')}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
