import { Header } from "@/components/Header"
import { AdvancedSearch } from "@/components/AdvancedSearch"
import { HeroSection } from "@/components/HeroSection"
import { FeaturedProducts } from "@/components/FeaturedProducts"
import { ServicesSection } from "@/components/ServicesSection"
import { NewsSection } from "@/components/NewsSection"
import { AdvantagesSection } from "@/components/AdvantagesSection"
import { ClientsSection } from "@/components/ClientsSection"
import { DiscountedProducts } from "@/components/DiscountedProducts"
import { Footer } from "@/components/Footer"
import { CookieNotice } from "@/components/CookieNotice"
import { ShoppingCartModal } from "@/components/ShoppingCartModal"
import { AuthModals } from "@/components/AuthModals"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <AdvancedSearch />
      <HeroSection />
      <FeaturedProducts />
      <ServicesSection />
      <NewsSection />
      <AdvantagesSection />
      <ClientsSection />
      <DiscountedProducts />
      <Footer />
      <CookieNotice />
      <ShoppingCartModal />
      <AuthModals />
    </main>
  )
}
