"use client"

import { useState, useEffect, createContext, useContext, ReactNode } from "react"
import { CheckCircle, AlertCircle, Info, X, ShoppingCart } from "lucide-react"

interface Toast {
  id: string
  type: 'success' | 'error' | 'info' | 'warning'
  title: string
  message?: string
  duration?: number
  action?: {
    label: string
    onClick: () => void
  }
}

interface ToastContextType {
  showToast: (toast: Omit<Toast, 'id'>) => void
  hideToast: (id: string) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const showToast = (toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9)
    const newToast: Toast = {
      ...toast,
      id,
      duration: toast.duration || 5000
    }

    setToasts(prev => [...prev, newToast])

    // Auto remove toast after duration
    if (newToast.duration && newToast.duration > 0) {
      setTimeout(() => {
        hideToast(id)
      }, newToast.duration)
    }
  }

  const hideToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }

  return (
    <ToastContext.Provider value={{ showToast, hideToast }}>
      {children}
      <ToastContainer toasts={toasts} hideToast={hideToast} />
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}

interface ToastContainerProps {
  toasts: Toast[]
  hideToast: (id: string) => void
}

function ToastContainer({ toasts, hideToast }: ToastContainerProps) {
  if (toasts.length === 0) return null

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm w-full">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onClose={() => hideToast(toast.id)} />
      ))}
    </div>
  )
}

interface ToastItemProps {
  toast: Toast
  onClose: () => void
}

function ToastItem({ toast, onClose }: ToastItemProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [isRemoving, setIsRemoving] = useState(false)

  useEffect(() => {
    // Fade in animation
    const timer = setTimeout(() => setIsVisible(true), 10)
    return () => clearTimeout(timer)
  }, [])

  const handleClose = () => {
    setIsRemoving(true)
    setTimeout(onClose, 300) // Wait for fade out animation
  }

  const getIcon = () => {
    switch (toast.type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-600" />
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-yellow-600" />
      case 'info':
        return <Info className="h-5 w-5 text-blue-600" />
      default:
        return <Info className="h-5 w-5 text-gray-600" />
    }
  }

  const getBorderColor = () => {
    switch (toast.type) {
      case 'success': return 'border-l-green-500'
      case 'error': return 'border-l-red-500'
      case 'warning': return 'border-l-yellow-500'
      case 'info': return 'border-l-blue-500'
      default: return 'border-l-gray-500'
    }
  }

  return (
    <div
      className={`transform transition-all duration-300 ${
        isVisible && !isRemoving
          ? 'translate-x-0 opacity-100'
          : 'translate-x-full opacity-0'
      }`}
    >
      <div
        className={`bg-white border-l-4 ${getBorderColor()} rounded-lg shadow-lg p-4 max-w-sm w-full`}
      >
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            {getIcon()}
          </div>

          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-medium text-gray-800 mb-1">
              {toast.title}
            </h4>
            {toast.message && (
              <p className="text-sm text-gray-600">
                {toast.message}
              </p>
            )}

            {toast.action && (
              <div className="mt-3">
                <button
                  onClick={toast.action.onClick}
                  className="text-sm font-medium text-green-600 hover:text-green-700 hover:underline"
                >
                  {toast.action.label}
                </button>
              </div>
            )}
          </div>

          <button
            onClick={handleClose}
            className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

// Helper functions for common toast types
export const showSuccessToast = (showToast: ToastContextType['showToast']) => (title: string, message?: string) => {
  showToast({ type: 'success', title, message })
}

export const showErrorToast = (showToast: ToastContextType['showToast']) => (title: string, message?: string) => {
  showToast({ type: 'error', title, message })
}

export const showInfoToast = (showToast: ToastContextType['showToast']) => (title: string, message?: string) => {
  showToast({ type: 'info', title, message })
}

export const showWarningToast = (showToast: ToastContextType['showToast']) => (title: string, message?: string) => {
  showToast({ type: 'warning', title, message })
}

export const showCartToast = (showToast: ToastContextType['showToast'], openCart: () => void) => (productName: string) => {
  showToast({
    type: 'success',
    title: 'Товар добавлен в корзину',
    message: productName,
    action: {
      label: 'Перейти в корзину',
      onClick: openCart
    }
  })
}
