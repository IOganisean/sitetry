"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  X,
  Plus,
  Edit,
  Trash2,
  Save,
  Upload,
  Download,
  Search,
  Filter,
  Users,
  Package,
  ShoppingCart,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Calendar,
  Mail,
  Phone,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  Settings,
  Warehouse
} from "lucide-react"
import { InventoryManager } from "@/components/InventoryManager"

interface Product {
  id: string
  name: string
  description: string
  price: number
  stock: number
  category: string
  image: string
  status: 'active' | 'inactive' | 'out_of_stock'
}

interface Order {
  id: string
  customerId: string
  customerName: string
  customerEmail: string
  date: string
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  total: number
  items: number
}

interface Customer {
  id: string
  name: string
  email: string
  phone: string
  company: string
  totalOrders: number
  totalSpent: number
  lastOrder: string
  status: 'active' | 'inactive'
}

// Mock data
const mockProducts: Product[] = [
  {
    id: "RD-00008593",
    name: "Модуль входов PLP-32-RS485",
    description: "32 дискретных входа, RS485, 24VDC",
    price: 15044,
    stock: 25,
    category: "electronics",
    image: "https://ext.same-assets.com/3815016873/1638604913.webp",
    status: "active"
  },
  {
    id: "RD-00008484",
    name: "Актуатор линейный RY-AL01C-500",
    description: "300мм/мин, 200Н, ход 500мм",
    price: 46950,
    stock: 0,
    category: "drivers",
    image: "https://ext.same-assets.com/3815016873/1915412834.webp",
    status: "out_of_stock"
  }
]

const mockOrders: Order[] = [
  {
    id: "ORD-2025-001",
    customerId: "CUST-001",
    customerName: "Демо Пользователь",
    customerEmail: "demo@purelogic.ru",
    date: "2025-01-20",
    status: "processing",
    total: 47494,
    items: 3
  },
  {
    id: "ORD-2025-002",
    customerId: "CUST-002",
    customerName: "Иван Иванов",
    customerEmail: "ivan@company.ru",
    date: "2025-01-19",
    status: "shipped",
    total: 71546,
    items: 1
  }
]

const mockCustomers: Customer[] = [
  {
    id: "CUST-001",
    name: "Демо Пользователь",
    email: "demo@purelogic.ru",
    phone: "+7 (495) 555-0123",
    company: "ООО Тестовая компания",
    totalOrders: 3,
    totalSpent: 145000,
    lastOrder: "2025-01-20",
    status: "active"
  },
  {
    id: "CUST-002",
    name: "Иван Иванов",
    email: "ivan@company.ru",
    phone: "+7 (921) 123-45-67",
    company: "ПАО Промышленность",
    totalOrders: 1,
    totalSpent: 71546,
    lastOrder: "2025-01-19",
    status: "active"
  }
]

interface AdminPanelProps {
  isOpen: boolean
  onClose: () => void
}

export function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders' | 'customers' | 'inventory'>('dashboard')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isEditingProduct, setIsEditingProduct] = useState(false)
  const [isInventoryManagerOpen, setIsInventoryManagerOpen] = useState(false)

  if (!isOpen) return null

  const getStatusColor = (status: string, type: 'product' | 'order' | 'customer') => {
    if (type === 'product') {
      switch (status) {
        case 'active': return 'bg-green-500'
        case 'inactive': return 'bg-gray-500'
        case 'out_of_stock': return 'bg-red-500'
        default: return 'bg-gray-500'
      }
    } else if (type === 'order') {
      switch (status) {
        case 'pending': return 'bg-yellow-500'
        case 'processing': return 'bg-blue-500'
        case 'shipped': return 'bg-purple-500'
        case 'delivered': return 'bg-green-500'
        case 'cancelled': return 'bg-red-500'
        default: return 'bg-gray-500'
      }
    } else {
      switch (status) {
        case 'active': return 'bg-green-500'
        case 'inactive': return 'bg-gray-500'
        default: return 'bg-gray-500'
      }
    }
  }

  const getStatusText = (status: string, type: 'product' | 'order' | 'customer') => {
    if (type === 'product') {
      switch (status) {
        case 'active': return 'Активный'
        case 'inactive': return 'Неактивный'
        case 'out_of_stock': return 'Нет в наличии'
        default: return status
      }
    } else if (type === 'order') {
      switch (status) {
        case 'pending': return 'Ожидает'
        case 'processing': return 'Обработка'
        case 'shipped': return 'Отправлен'
        case 'delivered': return 'Доставлен'
        case 'cancelled': return 'Отменен'
        default: return status
      }
    } else {
      switch (status) {
        case 'active': return 'Активный'
        case 'inactive': return 'Неактивный'
        default: return status
      }
    }
  }

  const tabs = [
    { key: 'dashboard', label: 'Обзор', icon: BarChart3 },
    { key: 'products', label: 'Товары', icon: Package },
    { key: 'orders', label: 'Заказы', icon: ShoppingCart },
    { key: 'customers', label: 'Клиенты', icon: Users },
    { key: 'inventory', label: 'Склад', icon: Warehouse }
  ]

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-7xl w-full max-h-[95vh] overflow-y-auto">

        {/* Header */}
        <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Settings className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Панель администратора</h2>
              <p className="text-gray-600">Управление товарами, заказами и клиентами</p>
            </div>
          </div>
          <Button variant="ghost" onClick={onClose}>
            <X className="h-6 w-6" />
          </Button>
        </div>

        <div className="flex">
          {/* Sidebar */}
          <div className="w-64 bg-gray-50 p-6">
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const IconComponent = tab.icon
                return (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key as any)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                      activeTab === tab.key
                        ? 'bg-blue-100 text-blue-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <IconComponent className="h-5 w-5" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-6">

            {/* Dashboard Tab */}
            {activeTab === 'dashboard' && (
              <div>
                <h3 className="text-xl font-bold mb-6">Обзор системы</h3>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Всего товаров</p>
                          <p className="text-2xl font-bold">{mockProducts.length}</p>
                        </div>
                        <Package className="h-8 w-8 text-blue-600" />
                      </div>
                      <div className="flex items-center mt-2 text-sm">
                        <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        <span className="text-green-500">+12%</span>
                        <span className="text-gray-600 ml-1">за месяц</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Заказы</p>
                          <p className="text-2xl font-bold">{mockOrders.length}</p>
                        </div>
                        <ShoppingCart className="h-8 w-8 text-green-600" />
                      </div>
                      <div className="flex items-center mt-2 text-sm">
                        <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        <span className="text-green-500">+8%</span>
                        <span className="text-gray-600 ml-1">за неделю</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Клиенты</p>
                          <p className="text-2xl font-bold">{mockCustomers.length}</p>
                        </div>
                        <Users className="h-8 w-8 text-purple-600" />
                      </div>
                      <div className="flex items-center mt-2 text-sm">
                        <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        <span className="text-green-500">+15%</span>
                        <span className="text-gray-600 ml-1">за месяц</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Выручка</p>
                          <p className="text-2xl font-bold">₽119K</p>
                        </div>
                        <BarChart3 className="h-8 w-8 text-orange-600" />
                      </div>
                      <div className="flex items-center mt-2 text-sm">
                        <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                        <span className="text-red-500">-5%</span>
                        <span className="text-gray-600 ml-1">за неделю</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Последние заказы</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {mockOrders.slice(0, 3).map((order) => (
                          <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                              <p className="font-medium">{order.id}</p>
                              <p className="text-sm text-gray-600">{order.customerName}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-medium">₽{order.total.toLocaleString()}</p>
                              <Badge className={`${getStatusColor(order.status, 'order')} text-white text-xs`}>
                                {getStatusText(order.status, 'order')}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Критические остатки</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {mockProducts.filter(p => p.stock < 10).map((product) => (
                          <div key={product.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                            <div>
                              <p className="font-medium">{product.name}</p>
                              <p className="text-sm text-gray-600">{product.id}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-medium text-red-600">{product.stock} шт.</p>
                              <Badge className="bg-red-500 text-white text-xs">
                                Критический остаток
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* Products Tab */}
            {activeTab === 'products' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold">Управление товарами</h3>
                  <div className="flex space-x-2">
                    <Button className="bg-green-600 hover:bg-green-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Добавить товар
                    </Button>
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Импорт
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Экспорт
                    </Button>
                  </div>
                </div>

                {/* Search and Filters */}
                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Поиск товаров..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Фильтры
                  </Button>
                </div>

                {/* Products Table */}
                <Card>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="text-left p-4 font-medium">Товар</th>
                            <th className="text-left p-4 font-medium">Артикул</th>
                            <th className="text-left p-4 font-medium">Цена</th>
                            <th className="text-left p-4 font-medium">Остаток</th>
                            <th className="text-left p-4 font-medium">Статус</th>
                            <th className="text-left p-4 font-medium">Действия</th>
                          </tr>
                        </thead>
                        <tbody>
                          {mockProducts.map((product) => (
                            <tr key={product.id} className="border-b hover:bg-gray-50">
                              <td className="p-4">
                                <div className="flex items-center space-x-3">
                                  <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-12 h-12 object-contain bg-gray-100 rounded"
                                  />
                                  <div>
                                    <p className="font-medium">{product.name}</p>
                                    <p className="text-sm text-gray-600">{product.description}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="p-4 font-mono text-sm">{product.id}</td>
                              <td className="p-4 font-medium">₽{product.price.toLocaleString()}</td>
                              <td className="p-4">
                                <span className={`font-medium ${product.stock < 10 ? 'text-red-600' : 'text-gray-800'}`}>
                                  {product.stock} шт.
                                </span>
                              </td>
                              <td className="p-4">
                                <Badge className={`${getStatusColor(product.status, 'product')} text-white`}>
                                  {getStatusText(product.status, 'product')}
                                </Badge>
                              </td>
                              <td className="p-4">
                                <div className="flex space-x-2">
                                  <Button size="sm" variant="outline">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  <Button size="sm" variant="outline">
                                    <Edit className="h-4 w-4" />
                                  </Button>
                                  <Button size="sm" variant="outline" className="text-red-600 hover:bg-red-50">
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold">Управление заказами</h3>
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Экспорт заказов
                  </Button>
                </div>

                <Card>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="text-left p-4 font-medium">Заказ</th>
                            <th className="text-left p-4 font-medium">Клиент</th>
                            <th className="text-left p-4 font-medium">Дата</th>
                            <th className="text-left p-4 font-medium">Сумма</th>
                            <th className="text-left p-4 font-medium">Статус</th>
                            <th className="text-left p-4 font-medium">Действия</th>
                          </tr>
                        </thead>
                        <tbody>
                          {mockOrders.map((order) => (
                            <tr key={order.id} className="border-b hover:bg-gray-50">
                              <td className="p-4">
                                <div>
                                  <p className="font-medium">{order.id}</p>
                                  <p className="text-sm text-gray-600">{order.items} товара(ов)</p>
                                </div>
                              </td>
                              <td className="p-4">
                                <div>
                                  <p className="font-medium">{order.customerName}</p>
                                  <p className="text-sm text-gray-600">{order.customerEmail}</p>
                                </div>
                              </td>
                              <td className="p-4">{new Date(order.date).toLocaleDateString('ru-RU')}</td>
                              <td className="p-4 font-medium">₽{order.total.toLocaleString()}</td>
                              <td className="p-4">
                                <Badge className={`${getStatusColor(order.status, 'order')} text-white`}>
                                  {getStatusText(order.status, 'order')}
                                </Badge>
                              </td>
                              <td className="p-4">
                                <div className="flex space-x-2">
                                  <Button size="sm" variant="outline">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  <Button size="sm" variant="outline">
                                    <Edit className="h-4 w-4" />
                                  </Button>
                                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                    Обновить
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Customers Tab */}
            {activeTab === 'customers' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold">Управление клиентами</h3>
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Экспорт клиентов
                  </Button>
                </div>

                <Card>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="text-left p-4 font-medium">Клиент</th>
                            <th className="text-left p-4 font-medium">Контакты</th>
                            <th className="text-left p-4 font-medium">Заказы</th>
                            <th className="text-left p-4 font-medium">Потрачено</th>
                            <th className="text-left p-4 font-medium">Последний заказ</th>
                            <th className="text-left p-4 font-medium">Статус</th>
                            <th className="text-left p-4 font-medium">Действия</th>
                          </tr>
                        </thead>
                        <tbody>
                          {mockCustomers.map((customer) => (
                            <tr key={customer.id} className="border-b hover:bg-gray-50">
                              <td className="p-4">
                                <div>
                                  <p className="font-medium">{customer.name}</p>
                                  <p className="text-sm text-gray-600">{customer.company}</p>
                                </div>
                              </td>
                              <td className="p-4">
                                <div className="space-y-1">
                                  <div className="flex items-center space-x-2 text-sm">
                                    <Mail className="h-3 w-3" />
                                    <span>{customer.email}</span>
                                  </div>
                                  <div className="flex items-center space-x-2 text-sm">
                                    <Phone className="h-3 w-3" />
                                    <span>{customer.phone}</span>
                                  </div>
                                </div>
                              </td>
                              <td className="p-4 font-medium">{customer.totalOrders}</td>
                              <td className="p-4 font-medium text-green-600">₽{customer.totalSpent.toLocaleString()}</td>
                              <td className="p-4">{new Date(customer.lastOrder).toLocaleDateString('ru-RU')}</td>
                              <td className="p-4">
                                <Badge className={`${getStatusColor(customer.status, 'customer')} text-white`}>
                                  {getStatusText(customer.status, 'customer')}
                                </Badge>
                              </td>
                              <td className="p-4">
                                <div className="flex space-x-2">
                                  <Button size="sm" variant="outline">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  <Button size="sm" variant="outline">
                                    <Mail className="h-4 w-4" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Inventory Tab */}
            {activeTab === 'inventory' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold">Управление складом</h3>
                  <Button
                    onClick={() => setIsInventoryManagerOpen(true)}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    <Warehouse className="h-4 w-4 mr-2" />
                    Открыть склад
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <Card>
                    <CardContent className="p-6 text-center">
                      <Package className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold">156</div>
                      <div className="text-sm text-gray-600">Позиций на складе</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 text-center">
                      <AlertTriangle className="h-8 w-8 text-red-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-red-600">12</div>
                      <div className="text-sm text-gray-600">Критический остаток</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 text-center">
                      <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-green-600">89</div>
                      <div className="text-sm text-gray-600">Ожидается поставка</div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Последние изменения склада</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <TrendingUp className="h-4 w-4 text-green-600" />
                          <div>
                            <p className="font-medium">Поступление товара</p>
                            <p className="text-sm text-gray-600">RD-00008593 - Модуль входов PLP-32-RS485</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-green-600">+20 шт.</p>
                          <p className="text-xs text-gray-500">10:30</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <TrendingDown className="h-4 w-4 text-red-600" />
                          <div>
                            <p className="font-medium">Продажа товара</p>
                            <p className="text-sm text-gray-600">RD-00008484 - Актуатор линейный</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-red-600">-3 шт.</p>
                          <p className="text-xs text-gray-500">09:15</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <AlertTriangle className="h-4 w-4 text-yellow-600" />
                          <div>
                            <p className="font-medium">Низкий остаток</p>
                            <p className="text-sm text-gray-600">RD-00002088 - Пневматический зажим</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-yellow-600">5 шт. осталось</p>
                          <p className="text-xs text-gray-500">08:45</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

          </div>
        </div>

        {/* Inventory Manager Modal */}
        <InventoryManager
          isOpen={isInventoryManagerOpen}
          onClose={() => setIsInventoryManagerOpen(false)}
        />
      </div>
    </div>
  )
}
