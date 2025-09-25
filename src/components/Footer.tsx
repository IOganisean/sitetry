import {
  Mail,
  Phone,
  MapPin,
  CreditCard
} from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Company Info */}
          <div>
            <div className="text-2xl font-bold text-green-400 mb-4">
              purelogic
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>info@purelogic.ru</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+7 (473) 204-51-56 (Воронеж)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+7 (495) 505-63-74 (Москва)</span>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-bold text-lg mb-4">Контакты</h3>
            <div className="space-y-2 text-sm">
              <p><strong>Офис, склад, производство:</strong></p>
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span>г. Воронеж, Ленинский проспект, 160</span>
              </div>
            </div>
          </div>

          {/* Company Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">О компании</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-green-400 transition-colors">О нас</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Наше производство</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Новости</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Услуги</a></li>
            </ul>
          </div>

          {/* Customer Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Покупателю</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-green-400 transition-colors">Доставка и оплата</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Как заказать</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Гарантия на товар</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Возврат</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Поддержка и сервис</a></li>
            </ul>
          </div>
        </div>

        {/* About Section */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <h2 className="text-2xl font-bold mb-4">
            Purelogic R&D - электроника, ПО и комплектующие для станков с ЧПУ
          </h2>
          <p className="text-sm text-gray-300 leading-relaxed mb-6">
            С 2007 года Purelogic R&D занимается разработкой электроники, систем автоматизации, программного обеспечения и комплектующих для станков с ЧПУ и 3D принтеров. За это время мы зарекомендовали себя как надежный партнер не только среди пользователей ЧПУ станков, но и крупнейших станкостроительных предприятий России, стран Таможенного союза, СНГ и зарубежья. Мы сотрудничаем с клиентами более чем из 40 стран мира. Оборудование Purelogic R&D выбирают предприятия в различных отраслях: машиностроении, самолетостроении, судостроении, робототехнике, а также научно-исследовательские институты, образовательные учреждения, медицинские лаборатории, рекламные агентства и многие другие.
          </p>
        </div>

        {/* Payment Methods */}
        <div className="mt-8 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <span className="text-sm">Принимаем к оплате:</span>
              <div className="flex items-center space-x-2">
                <CreditCard className="h-6 w-6" />
                <span className="text-sm">VISA, MasterCard, JCB, МИР</span>
              </div>
            </div>
            <div className="text-sm text-gray-400">
              © Purelogic R&D, 2007-2025
            </div>
          </div>
        </div>

        {/* Bottom Links */}
        <div className="mt-8 pt-4 border-t border-gray-700 text-xs text-gray-400">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
            <div className="flex flex-wrap space-x-4">
              <a href="#" className="hover:text-green-400 transition-colors">Соглашение</a>
              <a href="#" className="hover:text-green-400 transition-colors">Политика обработки персональных данных</a>
              <a href="#" className="hover:text-green-400 transition-colors">Политика использования файлов Cookie</a>
            </div>
            <div>
              <span>Все цены на товары и услуги указаны с учетом НДС. Обращаем ваше внимание, что цены на товары и услуги не являются публичной офертой.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
