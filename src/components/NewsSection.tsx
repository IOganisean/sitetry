import { Card, CardContent } from "@/components/ui/card"

const newsItems = [
  {
    id: 1,
    date: "17.09.2025",
    title: "Аксессуары для электродвигателей",
    description: "Для установки электродвигателя в систему автоматизации нужны различные дополнительные элементы...",
    image: "https://ext.same-assets.com/3815016873/3055701199.jpeg"
  },
  {
    id: 2,
    date: "10.09.2025",
    title: "Шпиндельные серводрайверы",
    description: "В ассортименте нашего интернет-магазина представлены шпиндельные серводрайверы различных типов...",
    image: "https://ext.same-assets.com/3815016873/1906993460.jpeg"
  },
  {
    id: 3,
    date: "03.09.2025",
    title: "Системы СОЖ с масляным туманом",
    description: "Технология минимальной смазки (MQL, Minimum Quantity Lubrication) становится все более популярной...",
    image: "https://ext.same-assets.com/3815016873/1669096342.jpeg"
  },
  {
    id: 4,
    date: "27.08.2025",
    title: "RX-A01 – новая поворотная ось для фрезерных ЧПУ-станков",
    description: "Представляем свою разработку – поворотную ось RX-A01, которая станет отличным дополнением для...",
    image: "https://ext.same-assets.com/3815016873/2475771607.webp"
  }
]

export function NewsSection() {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Новости</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {newsItems.map((item) => (
            <Card key={item.id} className="group hover:shadow-lg transition-shadow duration-300 cursor-pointer">
              <CardContent className="p-0">
                {/* News Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-white bg-opacity-90 px-2 py-1 rounded text-sm font-semibold">
                    {item.date}
                  </div>
                </div>

                {/* News Content */}
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2 line-clamp-2 min-h-[3.5rem]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-3">
                    {item.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center mt-8 space-x-2">
          <div className="w-3 h-3 rounded-full bg-green-600"></div>
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
        </div>
      </div>
    </section>
  )
}
