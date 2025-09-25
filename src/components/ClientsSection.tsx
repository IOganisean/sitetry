"use client"

import { useEffect, useState } from "react"

const clients = [
  {
    id: 1,
    name: "ПАО Компания \"Сухой\"",
    logo: "https://ext.same-assets.com/3815016873/3651617107.png"
  },
  {
    id: 2,
    name: "АО Концерн \"Калашников\"",
    logo: "https://ext.same-assets.com/3815016873/3425020941.png"
  },
  {
    id: 3,
    name: "Московский Авиационный Институт",
    logo: "https://ext.same-assets.com/3815016873/3675020707.png"
  },
  {
    id: 4,
    name: "АО \"Познак\"",
    logo: "https://ext.same-assets.com/3815016873/2584253103.png"
  }
]

export function ClientsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % clients.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Наши клиенты</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {clients.map((client, index) => (
            <div
              key={client.id}
              className={`text-center p-6 rounded-lg transition-all duration-300 ${
                index === currentIndex ? 'bg-green-50 shadow-lg scale-105' : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              {/* Client Logo */}
              <div className="mb-4 h-20 flex items-center justify-center">
                <img
                  src={client.logo}
                  alt={client.name}
                  className="max-h-16 max-w-full object-contain"
                />
              </div>

              {/* Client Name */}
              <h3 className="font-semibold text-sm text-gray-800">
                {client.name}
              </h3>
            </div>
          ))}
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center mt-8 space-x-2">
          <div className="w-3 h-3 rounded-full bg-green-600"></div>
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
        </div>
      </div>
    </section>
  )
}
