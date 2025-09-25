"use client"

import React, { createContext, useContext, useState, useEffect } from 'react'

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  company?: string
  role: 'customer' | 'admin'
  createdAt: Date
}

interface AuthState {
  user: User | null
  isLoading: boolean
  isLoginModalOpen: boolean
  isRegisterModalOpen: boolean
}

interface AuthContextType {
  authState: AuthState
  login: (email: string, password: string) => Promise<boolean>
  register: (userData: RegisterData) => Promise<boolean>
  logout: () => void
  openLoginModal: () => void
  closeLoginModal: () => void
  openRegisterModal: () => void
  closeRegisterModal: () => void
  switchToRegister: () => void
  switchToLogin: () => void
}

interface RegisterData {
  email: string
  password: string
  firstName: string
  lastName: string
  phone?: string
  company?: string
}

const initialState: AuthState = {
  user: null,
  isLoading: false,
  isLoginModalOpen: false,
  isRegisterModalOpen: false
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>(initialState)

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('purelogic-user')
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser)
        setAuthState(prev => ({ ...prev, user }))
      } catch (error) {
        console.error('Error loading user from localStorage:', error)
        localStorage.removeItem('purelogic-user')
      }
    }
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setAuthState(prev => ({ ...prev, isLoading: true }))

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Mock authentication - in a real app, this would be an API call
      if (email === 'demo@purelogic.ru' && password === 'demo123') {
        const user: User = {
          id: '1',
          email: email,
          firstName: 'Демо',
          lastName: 'Пользователь',
          phone: '+7 (495) 555-0123',
          company: 'ООО "Тестовая компания"',
          role: 'customer',
          createdAt: new Date()
        }

        setAuthState(prev => ({
          ...prev,
          user,
          isLoading: false,
          isLoginModalOpen: false
        }))

        // Save to localStorage
        localStorage.setItem('purelogic-user', JSON.stringify(user))
        return true
      } else {
        setAuthState(prev => ({ ...prev, isLoading: false }))
        return false
      }
    } catch (error) {
      setAuthState(prev => ({ ...prev, isLoading: false }))
      return false
    }
  }

  const register = async (userData: RegisterData): Promise<boolean> => {
    setAuthState(prev => ({ ...prev, isLoading: true }))

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Mock registration - in a real app, this would be an API call
      const user: User = {
        id: Math.random().toString(36),
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        phone: userData.phone,
        company: userData.company,
        role: 'customer',
        createdAt: new Date()
      }

      setAuthState(prev => ({
        ...prev,
        user,
        isLoading: false,
        isRegisterModalOpen: false
      }))

      // Save to localStorage
      localStorage.setItem('purelogic-user', JSON.stringify(user))
      return true
    } catch (error) {
      setAuthState(prev => ({ ...prev, isLoading: false }))
      return false
    }
  }

  const logout = () => {
    setAuthState(prev => ({ ...prev, user: null }))
    localStorage.removeItem('purelogic-user')
  }

  const openLoginModal = () => {
    setAuthState(prev => ({
      ...prev,
      isLoginModalOpen: true,
      isRegisterModalOpen: false
    }))
  }

  const closeLoginModal = () => {
    setAuthState(prev => ({ ...prev, isLoginModalOpen: false }))
  }

  const openRegisterModal = () => {
    setAuthState(prev => ({
      ...prev,
      isRegisterModalOpen: true,
      isLoginModalOpen: false
    }))
  }

  const closeRegisterModal = () => {
    setAuthState(prev => ({ ...prev, isRegisterModalOpen: false }))
  }

  const switchToRegister = () => {
    setAuthState(prev => ({
      ...prev,
      isLoginModalOpen: false,
      isRegisterModalOpen: true
    }))
  }

  const switchToLogin = () => {
    setAuthState(prev => ({
      ...prev,
      isRegisterModalOpen: false,
      isLoginModalOpen: true
    }))
  }

  return (
    <AuthContext.Provider
      value={{
        authState,
        login,
        register,
        logout,
        openLoginModal,
        closeLoginModal,
        openRegisterModal,
        closeRegisterModal,
        switchToRegister,
        switchToLogin
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
