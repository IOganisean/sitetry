"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/contexts/AuthContext"
import { useCart } from "@/contexts/CartContext"
import {
  User,
  Package,
  Heart,
  Settings,
  ShoppingBag,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Clock,
  Star,
  Download,
  Edit,
  Save,
  X,
  Truck,
  CheckCircle,
  AlertCircle,
  ShoppingCart
} from "lucide-react"

interface Order {
  id: string
  date: string
  status: 'processing' | 'shipped' | 'delivered' | 'cancelled'
  total: number
  items: {
    id: string
    name: string
    quantity: number
    price: string
    image: string
  }[]
  trackingNumber?: string
}

interface SavedItem {
  id: string
  name: string
  price: string
  image: string
  description: string
  inStock: boolean
  addedDate: string
}

// Mock data - in real app would come from API
const mockOrders: Order[] = [
  {
    id: "ORD-2025-001",
    date: "2025-01-15",
    status: "delivered",
    total: 47494,
    trackingNumber: "RU123456789CN",
    items: [
      {
        id: "RD-00008593",
        name: "Модуль входов PLP-32-RS485",
        quantity: 2,
        price: "15 044 руб.",
        image: "https://ext.same-assets.com/3815016873/1638604913.webp"
      },
      {
        id: "RD-00008484",
        name: "Актуатор линейный RY-AL01C-500",
        quantity: 1,
        price: "46 950 руб.",
        image: "https://ext.same-assets.com/3815016873/1915412834.webp"
      }
    ]
  },
  {
    id: "ORD-2025-002",
    date: "2025-01-18",
    status: "processing",
    total: 71546,
    items: [
      {
        id: "RD-00002088",
        name: "Пневматический зажим CP15S-NC",
        quantity: 1,
        price: "71 546 руб.",
        image: "https://ext.same-assets.com/3815016873/618529474.webp"
      }
    ]
  }
]

const mockSavedItems: SavedItem[] = [
  {
    id: "RD-00001755",
    name: "Датчик оптический HG-J12-T20P2*20L",
    price: "1 544 руб.",
    image: "https://ext.same-assets.com/3815016873/1118360423.webp",
    description: "Индуктивный, бесконтактный, 20000, M12, 10...30VDC, 1.5А",
    inStock: true,
    addedDate: "2025-01-10"
  },
  {
    id: "RD-00001402",
    name: "Опорно-поворотный подшипник RU85",
    price: "26 773 руб.",
    image: "https://ext.same-assets.com/3815016873/2621639981.webp",
    description: "D=120, d=55, P5, CC0, опорный подшипник UU",
    inStock: true,
    addedDate: "2025-01-12"
  }
]

interface CustomerDashboardProps {
  isOpen: boolean
  onClose: () => void
}

export function CustomerDashboard({ isOpen, onClose }: CustomerDashboardProps) {
  const { authState, logout } = useAuth()
  const { addItem } = useCart()
  const [activeTab, setActiveTab] = useState<'orders' | 'profile' | 'saved'>('orders')
  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [profileData, setProfileData] = useState({
    firstName: authState.user?.firstName || '',
    lastName: authState.user?.lastName || '',
    email: authState.user?.email || '',
    phone: authState.user?.phone || '',
    company: authState.user?.company || ''
  })

  if (!isOpen || !authState.user) return null

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'processing': return 'bg-yellow-500'
      case 'shipped': return 'bg-blue-500'
      case 'delivered': return 'bg-green-500'
      case 'cancelled': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'processing': return 'Обработка'
      case 'shipped': return 'Отправлен'
      case 'delivered': return 'Доставлен'
      case 'cancelled': return 'Отменен'
      default: return 'Неизвестно'
    }
  }

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'processing': return <Clock className="h-4 w-4" />
      case 'shipped': return <Truck className="h-4 w-4" />
      case 'delivered': return <CheckCircle className="h-4 w-4" />
      case 'cancelled': return <AlertCircle className="h-4 w-4" />
      default: return <Package className="h-4 w-4" />
    }
  }

  const handleSaveProfile = () => {
    // In real app, would save to API
    console.log('Saving profile:', profileData)
    setIsEditingProfile(false)
    // Show success notification
  }

  const handleAddToCart = (item: SavedItem) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      description: item.description
    })
  }

  const tabs = [
    { key: 'orders', label: 'Мои заказы', icon: Package },
    { key: 'profile', label: 'Профиль', icon: User },
    { key: 'saved', label: 'Избранное', icon: Heart }
  ]

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <User className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {authState.user.firstName} {authState.user.lastName}
              </h2>
              <p className="text-gray-600">{authState.user.email}</p>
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
                        ? 'bg-green-100 text-green-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <IconComponent className="h-5 w-5" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}

              {/* Logout button */}
              <button
                onClick={() => {
                  logout()
                  onClose()
                }}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors mt-8"
              >
                <Settings className="h-5 w-5" />
                <span>Выйти</span>
              </button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-6">

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold">История заказов</h3>
                  <Badge className="bg-green-100 text-green-700">
                    Всего заказов: {mockOrders.length}
                  </Badge>
                </div>

                <div className="space-y-6">
                  {mockOrders.map((order) => (
                    <Card key={order.id} className="overflow-hidden">
                      <CardHeader className="bg-gray-50">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div>
                              <CardTitle className="text-lg">Заказ #{order.id}</CardTitle>
                              <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <Calendar className="h-4 w-4" />
                                <span>{new Date(order.date).toLocaleDateString('ru-RU')}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-4">
                            <Badge className={`${getStatusColor(order.status)} text-white`}>
                              <div className="flex items-center space-x-1">
                                {getStatusIcon(order.status)}
                                <span>{getStatusText(order.status)}</span>
                              </div>
                            </Badge>
                            <div className="text-right">
                              <div className="text-lg font-bold text-green-600">
                                {order.total.toLocaleString('ru-RU')} руб.
                              </div>
                              <div className="text-sm text-gray-600">с НДС</div>
                            </div>
                          </div>
                        </div>

                        {order.trackingNumber && (
                          <div className="flex items-center space-x-2 text-sm">
                            <Truck className="h-4 w-4 text-blue-600" />
                            <span>Трек-номер: <code className="bg-blue-100 px-2 py-1 rounded">{order.trackingNumber}</code></span>
                          </div>
                        )}
                      </CardHeader>

                      <CardContent className="p-4">
                        <div className="space-y-3">
                          {order.items.map((item) => (
                            <div key={item.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-16 h-16 object-contain bg-white rounded"
                              />
                              <div className="flex-1">
                                <h4 className="font-medium">{item.name}</h4>
                                <p className="text-sm text-gray-600">Артикул: {item.id}</p>
                                <div className="flex items-center space-x-4 mt-1">
                                  <span className="text-sm">Количество: {item.quantity}</span>
                                  <span className="text-sm font-medium text-green-600">{item.price}</span>
                                </div>
                              </div>
                              <div className="flex space-x-2">
                                <Button size="sm" variant="outline">
                                  <Download className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  className="bg-green-600 hover:bg-green-700"
                                  onClick={() => handleAddToCart({
                                    id: item.id,
                                    name: item.name,
                                    price: item.price,
                                    image: item.image,
                                    description: '',
                                    inStock: true,
                                    addedDate: ''
                                  })}
                                >
                                  <ShoppingCart className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold">Профиль пользователя</h3>
                  <Button
                    onClick={() => isEditingProfile ? handleSaveProfile() : setIsEditingProfile(true)}
                    className={isEditingProfile ? "bg-green-600 hover:bg-green-700" : ""}
                  >
                    {isEditingProfile ? (
                      <>
                        <Save className="h-4 w-4 mr-2" />
                        Сохранить
                      </>
                    ) : (
                      <>
                        <Edit className="h-4 w-4 mr-2" />
                        Редактировать
                      </>
                    )}
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <User className="h-5 w-5" />
                        <span>Личная информация</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Имя</label>
                          {isEditingProfile ? (
                            <Input
                              value={profileData.firstName}
                              onChange={(e) => setProfileData(prev => ({ ...prev, firstName: e.target.value }))}
                            />
                          ) : (
                            <div className="p-2 bg-gray-50 rounded">{profileData.firstName}</div>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Фамилия</label>
                          {isEditingProfile ? (
                            <Input
                              value={profileData.lastName}
                              onChange={(e) => setProfileData(prev => ({ ...prev, lastName: e.target.value }))}
                            />
                          ) : (
                            <div className="p-2 bg-gray-50 rounded">{profileData.lastName}</div>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Компания</label>
                        {isEditingProfile ? (
                          <Input
                            value={profileData.company}
                            onChange={(e) => setProfileData(prev => ({ ...prev, company: e.target.value }))}
                          />
                        ) : (
                          <div className="p-2 bg-gray-50 rounded">{profileData.company || 'Не указано'}</div>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Mail className="h-5 w-5" />
                        <span>Контактная информация</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Email</label>
                        {isEditingProfile ? (
                          <Input
                            type="email"
                            value={profileData.email}
                            onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                          />
                        ) : (
                          <div className="p-2 bg-gray-50 rounded">{profileData.email}</div>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Телефон</label>
                        {isEditingProfile ? (
                          <Input
                            value={profileData.phone}
                            onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                          />
                        ) : (
                          <div className="p-2 bg-gray-50 rounded">{profileData.phone || 'Не указано'}</div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Account Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <ShoppingBag className="h-8 w-8 text-green-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold">{mockOrders.length}</div>
                      <div className="text-sm text-gray-600">Заказов</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4 text-center">
                      <Heart className="h-8 w-8 text-red-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold">{mockSavedItems.length}</div>
                      <div className="text-sm text-gray-600">Избранных товаров</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4 text-center">
                      <Star className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold">VIP</div>
                      <div className="text-sm text-gray-600">Статус клиента</div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* Saved Items Tab */}
            {activeTab === 'saved' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold">Избранные товары</h3>
                  <Badge className="bg-red-100 text-red-700">
                    {mockSavedItems.length} товаров
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {mockSavedItems.map((item) => (
                    <Card key={item.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex space-x-4">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-20 h-20 object-contain bg-gray-50 rounded"
                          />
                          <div className="flex-1">
                            <h4 className="font-semibold text-sm mb-1">{item.name}</h4>
                            <p className="text-xs text-gray-600 mb-2">{item.description}</p>
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-green-600">{item.price}</span>
                              <div className="flex space-x-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="text-red-500 hover:bg-red-50"
                                >
                                  <Heart className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  className="bg-green-600 hover:bg-green-700"
                                  onClick={() => handleAddToCart(item)}
                                  disabled={!item.inStock}
                                >
                                  <ShoppingCart className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                            <div className="text-xs text-gray-500 mt-2">
                              Добавлено: {new Date(item.addedDate).toLocaleDateString('ru-RU')}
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
  )
}
