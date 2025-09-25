"use client"

import { Button } from "@/components/ui/button"

const services = [
  {
    id: 1,
    title: "Лазерная резка",
    description: "Лазерная резка металлов на волоконном (твердотельном) лазере 1кВт и неметаллических материалов (дерево...",
    buttonText: "Узнать больше",
    image: "https://ext.same-assets.com/3815016873/1522954981.jpeg"
  },
  {
    id: 2,
    title: "Проектирование и производство электронных...",
    description: "Проектирование и производство электронных модулей; разработка модулей, производство опытных...",
    buttonText: "Узнать больше",
    image: "https://ext.same-assets.com/3815016873/3991713889.jpeg"
  }
]

export function ServicesSection() {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Услуги</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="relative h-64 rounded-lg overflow-hidden group cursor-pointer"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                style={{ backgroundImage: `url(${service.image})` }}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-40 transition-opacity duration-300" />

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                <h3 className="text-2xl font-bold mb-2">
                  {service.title}
                </h3>
                <p className="text-sm mb-4 opacity-90">
                  {service.description}
                </p>
                <Button
                  className="bg-green-600 hover:bg-green-700 text-white w-fit"
                  size="sm"
                >
                  {service.buttonText}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Service indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
          <div className="w-3 h-3 rounded-full bg-green-600"></div>
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
        </div>
      </div>
    </section>
  )
}
