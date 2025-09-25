"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useSearch } from "@/contexts/SearchContext"
import {
  Search,
  Filter,
  X,
  SlidersHorizontal,
  ArrowUpDown,
  Package
} from "lucide-react"

const categories = [
  { value: '', label: 'Все категории' },
  { value: 'electronics', label: 'Электроника' },
  { value: 'drivers', label: 'Электропривод' },
  { value: 'cnc', label: 'Станки с ЧПУ' },
  { value: 'components', label: 'Комплектующие' },
  { value: '3d-printing', label: '3D печать' }
]

const sortOptions = [
  { value: 'name', label: 'По названию' },
  { value: 'price', label: 'По цене' },
  { value: 'rating', label: 'По рейтингу' },
  { value: 'newest', label: 'Новинки' }
]

export function AdvancedSearch() {
  const {
    searchState,
    setQuery,
    setCategory,
    setPriceRange,
    setInStockOnly,
    setSortBy,
    toggleAdvanced,
    resetFilters
  } = useSearch()

  const [tempPriceRange, setTempPriceRange] = useState(searchState.priceRange)

  const handlePriceRangeChange = (index: number, value: string) => {
    const numValue = parseInt(value) || 0
    const newRange: [number, number] = [...tempPriceRange] as [number, number]
    newRange[index] = numValue
    setTempPriceRange(newRange)
  }

  const applyPriceRange = () => {
    setPriceRange(tempPriceRange)
  }

  const hasActiveFilters = searchState.query ||
                          searchState.category ||
                          searchState.priceRange[0] > 0 ||
                          searchState.priceRange[1] < 100000 ||
                          searchState.inStockOnly ||
                          searchState.sortBy !== 'name'

  return (
    <div className="w-full bg-white border-b shadow-sm">
      <div className="container mx-auto px-4 py-4">
        {/* Main Search Bar */}
        <div className="flex items-center space-x-4 mb-4">
          <div className="flex-1 relative">
            <Input
              placeholder="Поиск товаров по названию, артикулу или описанию..."
              value={searchState.query}
              onChange={(e) => setQuery(e.target.value)}
              className="pr-12 h-12 text-lg"
            />
            <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>

          <Button
            variant={searchState.isAdvancedOpen ? "default" : "outline"}
            onClick={toggleAdvanced}
            className="h-12 px-6"
          >
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            Фильтры
            {hasActiveFilters && (
              <Badge className="ml-2 bg-green-600 text-white">
                {[
                  searchState.query && 'запрос',
                  searchState.category && 'категория',
                  (searchState.priceRange[0] > 0 || searchState.priceRange[1] < 100000) && 'цена',
                  searchState.inStockOnly && 'в наличии',
                  searchState.sortBy !== 'name' && 'сортировка'
                ].filter(Boolean).length}
              </Badge>
            )}
          </Button>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              onClick={resetFilters}
              className="h-12 text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <X className="h-4 w-4 mr-2" />
              Сбросить
            </Button>
          )}
        </div>

        {/* Advanced Filters */}
        {searchState.isAdvancedOpen && (
          <Card className="mb-4">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Расширенный поиск
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium mb-2">Категория</label>
                  <select
                    value={searchState.category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  >
                    {categories.map(cat => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Price Range Filter */}
                <div>
                  <label className="block text-sm font-medium mb-2">Диапазон цен (руб.)</label>
                  <div className="flex space-x-2">
                    <Input
                      type="number"
                      placeholder="От"
                      value={tempPriceRange[0]}
                      onChange={(e) => handlePriceRangeChange(0, e.target.value)}
                      onBlur={applyPriceRange}
                      className="w-full"
                    />
                    <Input
                      type="number"
                      placeholder="До"
                      value={tempPriceRange[1]}
                      onChange={(e) => handlePriceRangeChange(1, e.target.value)}
                      onBlur={applyPriceRange}
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Sort Options */}
                <div>
                  <label className="block text-sm font-medium mb-2">Сортировка</label>
                  <select
                    value={searchState.sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  >
                    {sortOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Stock Filter */}
                <div>
                  <label className="block text-sm font-medium mb-2">Наличие</label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={searchState.inStockOnly}
                      onChange={(e) => setInStockOnly(e.target.checked)}
                      className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                    />
                    <span className="text-sm">Только в наличии</span>
                    <Package className="h-4 w-4 text-green-600" />
                  </label>
                </div>
              </div>

              {/* Quick Filter Tags */}
              <div>
                <label className="block text-sm font-medium mb-2">Быстрые фильтры</label>
                <div className="flex flex-wrap gap-2">
                  {searchState.query && (
                    <Badge
                      variant="secondary"
                      className="cursor-pointer hover:bg-red-100"
                      onClick={() => setQuery('')}
                    >
                      Запрос: "{searchState.query}" <X className="h-3 w-3 ml-1" />
                    </Badge>
                  )}
                  {searchState.category && (
                    <Badge
                      variant="secondary"
                      className="cursor-pointer hover:bg-red-100"
                      onClick={() => setCategory('')}
                    >
                      {categories.find(c => c.value === searchState.category)?.label} <X className="h-3 w-3 ml-1" />
                    </Badge>
                  )}
                  {(searchState.priceRange[0] > 0 || searchState.priceRange[1] < 100000) && (
                    <Badge
                      variant="secondary"
                      className="cursor-pointer hover:bg-red-100"
                      onClick={() => setPriceRange([0, 100000])}
                    >
                      {searchState.priceRange[0].toLocaleString()} - {searchState.priceRange[1].toLocaleString()} руб. <X className="h-3 w-3 ml-1" />
                    </Badge>
                  )}
                  {searchState.inStockOnly && (
                    <Badge
                      variant="secondary"
                      className="cursor-pointer hover:bg-red-100"
                      onClick={() => setInStockOnly(false)}
                    >
                      В наличии <X className="h-3 w-3 ml-1" />
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
