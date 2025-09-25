"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X } from "lucide-react"

export function CookieNotice() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Check if user has already accepted cookies
    const hasAccepted = localStorage.getItem('cookiesAccepted')
    if (!hasAccepted) {
      setIsVisible(true)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('cookiesAccepted', 'true')
    setIsVisible(false)
  }

  const handleDecline = () => {
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="max-w-md w-full">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Мы используем файлы cookie</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDecline}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-gray-600">
            Пользуясь сайтом, вы соглашаетесь с использованием cookies и{" "}
            <a href="#" className="text-green-600 hover:underline">
              политикой конфиденциальности
            </a>
            . Файлы cookie помогают нам улучшить работу сайта и предоставить вам более персонализированный опыт.
          </p>

          <div className="flex space-x-3">
            <Button
              onClick={handleAccept}
              className="bg-green-600 hover:bg-green-700 text-white flex-1"
            >
              Принять
            </Button>
            <Button
              variant="outline"
              onClick={handleDecline}
              className="flex-1"
            >
              Отклонить
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
