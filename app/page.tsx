import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Menu } from "@/components/menu"
import { Gallery } from "@/components/gallery"
import { Reservation } from "@/components/reservation"
import { Location } from "@/components/location"
import { Ratings } from "@/components/ratings"
import { Testimonials } from "@/components/testimonials"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <Ratings />
      <Reservation />
      <Location />
      <Testimonials />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
