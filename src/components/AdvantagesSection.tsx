import {
  Cpu,
  Code,
  Network,
  Shield,
  Users,
  Headphones,
  CheckCircle,
  Package
} from "lucide-react"

const advantages = [
  {
    id: 1,
    icon: Cpu,
    title: "СОБСТВЕННОЕ ПРОИЗВОДСТВО",
    description: "Разработка и производство электронных компонентов"
  },
  {
    id: 2,
    icon: Code,
    title: "ПРОГРАММНОЕ ОБЕСПЕЧЕНИЕ",
    description: "Создание специализированного ПО для станков"
  },
  {
    id: 3,
    icon: Network,
    title: "ШИРОКИЙ АССОРТИМЕНТ",
    description: "Более 15000 наименований в каталоге"
  },
  {
    id: 4,
    icon: Shield,
    title: "КОНТРОЛЬ КАЧЕСТВА",
    description: "Строгий контроль качества продукции"
  },
  {
    id: 5,
    icon: Users,
    title: "КВАЛИФИЦИРОВАННЫЕ СОТРУДНИКИ",
    description: "Опытные специалисты в области автоматизации"
  },
  {
    id: 6,
    icon: Headphones,
    title: "ТЕХНИЧЕСКАЯ ПОДДЕРЖКА",
    description: "Консультации по выбору и применению"
  },
  {
    id: 7,
    icon: CheckCircle,
    title: "НАШИ ГАРАНТИИ",
    description: "Надежность и качество продукции"
  },
  {
    id: 8,
    icon: Package,
    title: "НАДЕЖНЫЕ ПОСТАВЩИКИ",
    description: "Работа с проверенными партнерами"
  }
]

export function AdvantagesSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Наши преимущества</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {advantages.map((advantage) => {
            const IconComponent = advantage.icon
            return (
              <div
                key={advantage.id}
                className="text-center group hover:transform hover:scale-105 transition-transform duration-300"
              >
                {/* Icon */}
                <div className="mx-auto mb-4 w-20 h-20 bg-green-100 rounded-full flex items-center justify-center group-hover:bg-green-200 transition-colors duration-300">
                  <IconComponent className="h-10 w-10 text-green-600" />
                </div>

                {/* Title */}
                <h3 className="font-bold text-sm mb-2 text-gray-800 min-h-[2.5rem] flex items-center justify-center">
                  {advantage.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  {advantage.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
