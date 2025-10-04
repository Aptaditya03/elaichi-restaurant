import { Instagram, Phone, MapPin, Clock } from "lucide-react"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-[#2C2C2C] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Tagline */}
          <div className="md:col-span-2">
            <Image
              src="/logo.jpg"
              alt="Elaichi Pure Veg"
              width={150}
              height={50}
              className="mb-4 brightness-0 invert text-card"
            />
            <p className="text-white/70 mb-4 leading-relaxed">
              Aesthetic ambience meets pure veg delights! Experience premium vegetarian fine dining in the heart of
              Baner, Pune.
            </p>
            <a
              href="https://www.instagram.com/elaichipune"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors"
            >
              <Instagram size={20} />
              @elaichipune
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-white/70 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-white/70 hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#menu" className="text-white/70 hover:text-white transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-white/70 hover:text-white transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#reservation" className="text-white/70 hover:text-white transition-colors">
                  Reservation
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="flex-shrink-0 mt-1 text-white/70" />
                <span className="text-white/70 text-sm leading-relaxed">
                  Shop 4, Deron Heights, Baner - Pashan Link Rd, Pune
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="text-white/70" />
                <a href="tel:+916287878753" className="text-white/70 hover:text-white transition-colors">
                  +91 6287878753
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock size={18} className="text-white/70" />
                <span className="text-white/70 text-sm">11:00 AM - 11:30 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-white/50 text-sm">
          <p>&copy; {new Date().getFullYear()} Elaichi Pure Veg. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
