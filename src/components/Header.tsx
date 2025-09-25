"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/contexts/CartContext"
import { useSearch } from "@/contexts/SearchContext"
import { useAuth } from "@/contexts/AuthContext"
import {
  Search,
  User,
  Heart,
  BarChart3,
  ShoppingCart,
  Phone,
  MapPin,
  Menu,
  X,
  ChevronDown,
  LogOut,
  UserCircle,
  Settings,
  Package
} from "lucide-react"
import { CustomerDashboard } from "@/components/CustomerDashboard"
import { AdminPanel } from "@/components/AdminPanel"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [isDashboardOpen, setIsDashboardOpen] = useState(false)
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false)
  const [favoriteCount, setFavoriteCount] = useState(5)
  const { state, toggleCart } = useCart()
  const { searchState, setQuery } = useSearch()
  const { authState, openLoginModal, openRegisterModal, logout } = useAuth()

  return (
    <header className="w-full">
      {/* Top bar */}
      <div className="bg-gray-100 py-2 text-sm border-b">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 hover:text-green-600 transition-colors duration-200">
              <Phone className="h-4 w-4 animate-pulse" />
              <span className="hover:underline cursor-pointer">8 800 555-63-74</span>
            </div>
            <div className="flex items-center space-x-2 hover:text-green-600 transition-colors duration-200">
              <MapPin className="h-4 w-4" />
              <span className="hover:underline cursor-pointer">Воронеж, Санкт-Петербург</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {authState.user ? (
              <div className="relative">
                <button
                  className="flex items-center space-x-2 hover:text-green-600 transition-colors duration-200"
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                >
                  <UserCircle className="h-4 w-4" />
                  <span>{authState.user.firstName} {authState.user.lastName}</span>
                  <ChevronDown className="h-3 w-3" />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute top-full right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                    <div className="p-4 border-b border-gray-200">
                      <p className="font-medium">{authState.user.firstName} {authState.user.lastName}</p>
                      <p className="text-sm text-gray-600">{authState.user.email}</p>
                      {authState.user.company && (
                        <p className="text-sm text-gray-600">{authState.user.company}</p>
                      )}
                    </div>
                    <div className="py-2">
                      <button
                        onClick={() => {
                          setIsDashboardOpen(true)
                          setIsUserMenuOpen(false)
                        }}
                        className="flex items-center space-x-2 w-full px-4 py-2 text-sm hover:bg-gray-50"
                      >
                        <Package className="h-4 w-4" />
                        <span>Личный кабинет</span>
                      </button>
                      {authState.user?.email === 'demo@purelogic.ru' && (
                        <button
                          onClick={() => {
                            setIsAdminPanelOpen(true)
                            setIsUserMenuOpen(false)
                          }}
                          className="flex items-center space-x-2 w-full px-4 py-2 text-sm hover:bg-blue-50 text-blue-600"
                        >
                          <Settings className="h-4 w-4" />
                          <span>Админ панель</span>
                        </button>
                      )}
                      <button className="flex items-center space-x-2 w-full px-4 py-2 text-sm hover:bg-gray-50">
                        <Settings className="h-4 w-4" />
                        <span>Настройки профиля</span>
                      </button>
                      <button
                        onClick={() => {
                          logout()
                          setIsUserMenuOpen(false)
                        }}
                        className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Выйти</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button
                  onClick={openLoginModal}
                  className="hover:text-green-600 transition-colors duration-200 hover:underline"
                >
                  Войти
                </button>
                <button
                  onClick={openRegisterModal}
                  className="hover:text-green-600 transition-colors duration-200 hover:underline"
                >
                  Регистрация
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main header - keep existing content unchanged */}
      <div className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <div className="text-2xl font-bold text-green-600 hover:text-green-700 transition-colors duration-300 cursor-pointer transform hover:scale-105">
                purelogic
              </div>
            </div>

            {/* Search bar */}
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative group">
                <Input
                  placeholder="Поиск товаров..."
                  value={searchState.query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pr-10 transition-all duration-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 group-hover:shadow-md"
                />
                <Button
                  size="sm"
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0 bg-green-600 hover:bg-green-700 transition-all duration-200 hover:scale-110"
                >
                  <Search className="h-4 w-4" />
                </Button>

                {/* Search suggestions indicator */}
                {searchState.query && (
                  <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-b-md shadow-lg z-50 p-2">
                    <div className="text-sm text-gray-600">
                      Поиск: "{searchState.query}"
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                className="relative hover:bg-green-50 hover:text-green-600 transition-all duration-200 hover:scale-110"
                onClick={authState.user ? undefined : openLoginModal}
                title={authState.user ? "Профиль" : "Войти"}
              >
                <User className="h-5 w-5" />
                {authState.user && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-green-600 text-white text-xs flex items-center justify-center">
                    ✓
                  </Badge>
                )}
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="relative hover:bg-green-50 hover:text-green-600 transition-all duration-200 hover:scale-110"
              >
                <Heart className="h-5 w-5" />
                {favoriteCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center animate-pulse">
                    {favoriteCount}
                  </Badge>
                )}
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="hover:bg-green-50 hover:text-green-600 transition-all duration-200 hover:scale-110"
              >
                <BarChart3 className="h-5 w-5" />
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="relative hover:bg-green-50 hover:text-green-600 transition-all duration-200 hover:scale-110"
                onClick={toggleCart}
              >
                <ShoppingCart className="h-5 w-5" />
                {state.itemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-green-600 text-white text-xs flex items-center justify-center animate-bounce">
                    {state.itemCount}
                  </Badge>
                )}
              </Button>
            </div>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden hover:bg-green-50 transition-colors duration-200"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5 transform rotate-180 transition-transform duration-300" />
              ) : (
                <Menu className="h-5 w-5 transform transition-transform duration-300" />
              )}
            </Button>
          </div>
        </div>

        {/* Navigation menu */}
        <nav className={`bg-green-600 text-white transition-all duration-300 ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 md:max-h-full opacity-0 md:opacity-100 overflow-hidden md:overflow-visible'
        } md:block`}>
          <div className="container mx-auto px-4">
            <ul className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-8 py-4">
              {[
                "Главная",
                "Электроника",
                "Электропривод",
                "Станки и оборудование",
                "Услуги",
                "О компании",
                "Покупателю",
                "Акции",
                "Поддержка и сервис",
                "Контакты"
              ].map((item, index) => (
                <li key={item} className="relative group">
                  <a
                    href="#"
                    className="flex items-center space-x-1 hover:text-green-200 transition-all duration-200 py-2 px-3 rounded-md hover:bg-green-700 transform hover:scale-105"
                    style={{
                      animationDelay: `${index * 50}ms`
                    }}
                  >
                    <span>{item}</span>
                    {(item === "Электроника" || item === "Электропривод") && (
                      <ChevronDown className="h-4 w-4 group-hover:rotate-180 transition-transform duration-300" />
                    )}
                  </a>

                  {/* Animated underline */}
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-200 group-hover:w-full transition-all duration-300"></div>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>

      {/* Customer Dashboard */}
      <CustomerDashboard
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
      />

      {/* Admin Panel */}
      <AdminPanel
        isOpen={isAdminPanelOpen}
        onClose={() => setIsAdminPanelOpen(false)}
      />
    </header>
  )
}
