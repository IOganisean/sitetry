"use client"

import React, { createContext, useContext, useState } from 'react'

export interface Product {
  id: string
  name: string
  description: string
  price: string
  image: string
  rating: number
  inStock: boolean
  isNew?: boolean
  oldPrice?: string
  discount?: string
  category: string
  tags: string[]
}

interface SearchState {
  query: string
  category: string
  priceRange: [number, number]
  inStockOnly: boolean
  sortBy: 'name' | 'price' | 'rating' | 'newest'
  isAdvancedOpen: boolean
}

interface SearchContextType {
  searchState: SearchState
  setQuery: (query: string) => void
  setCategory: (category: string) => void
  setPriceRange: (range: [number, number]) => void
  setInStockOnly: (inStock: boolean) => void
  setSortBy: (sort: 'name' | 'price' | 'rating' | 'newest') => void
  toggleAdvanced: () => void
  resetFilters: () => void
  getFilteredProducts: (products: Product[]) => Product[]
}

const initialState: SearchState = {
  query: '',
  category: '',
  priceRange: [0, 100000],
  inStockOnly: false,
  sortBy: 'name',
  isAdvancedOpen: false
}

const SearchContext = createContext<SearchContextType | undefined>(undefined)

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [searchState, setSearchState] = useState<SearchState>(initialState)

  const setQuery = (query: string) => {
    setSearchState(prev => ({ ...prev, query }))
  }

  const setCategory = (category: string) => {
    setSearchState(prev => ({ ...prev, category }))
  }

  const setPriceRange = (priceRange: [number, number]) => {
    setSearchState(prev => ({ ...prev, priceRange }))
  }

  const setInStockOnly = (inStockOnly: boolean) => {
    setSearchState(prev => ({ ...prev, inStockOnly }))
  }

  const setSortBy = (sortBy: 'name' | 'price' | 'rating' | 'newest') => {
    setSearchState(prev => ({ ...prev, sortBy }))
  }

  const toggleAdvanced = () => {
    setSearchState(prev => ({ ...prev, isAdvancedOpen: !prev.isAdvancedOpen }))
  }

  const resetFilters = () => {
    setSearchState(initialState)
  }

  const getFilteredProducts = (products: Product[]): Product[] => {
    let filtered = [...products]

    // Filter by search query
    if (searchState.query) {
      const query = searchState.query.toLowerCase()
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.id.toLowerCase().includes(query) ||
        product.tags.some(tag => tag.toLowerCase().includes(query))
      )
    }

    // Filter by category
    if (searchState.category) {
      filtered = filtered.filter(product =>
        product.category === searchState.category
      )
    }

    // Filter by price range
    filtered = filtered.filter(product => {
      const price = parseFloat(product.price.replace(/[^\d]/g, ''))
      return price >= searchState.priceRange[0] && price <= searchState.priceRange[1]
    })

    // Filter by stock status
    if (searchState.inStockOnly) {
      filtered = filtered.filter(product => product.inStock)
    }

    // Sort products
    filtered.sort((a, b) => {
      switch (searchState.sortBy) {
        case 'name':
          return a.name.localeCompare(b.name, 'ru')
        case 'price':
          const priceA = parseFloat(a.price.replace(/[^\d]/g, ''))
          const priceB = parseFloat(b.price.replace(/[^\d]/g, ''))
          return priceA - priceB
        case 'rating':
          return b.rating - a.rating
        case 'newest':
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)
        default:
          return 0
      }
    })

    return filtered
  }

  return (
    <SearchContext.Provider
      value={{
        searchState,
        setQuery,
        setCategory,
        setPriceRange,
        setInStockOnly,
        setSortBy,
        toggleAdvanced,
        resetFilters,
        getFilteredProducts
      }}
    >
      {children}
    </SearchContext.Provider>
  )
}

export function useSearch() {
  const context = useContext(SearchContext)
  if (context === undefined) {
    throw new Error('useSearch must be used within a SearchProvider')
  }
  return context
}
