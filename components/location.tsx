"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, Clock, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Location() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Visit Us</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Find us in the heart of Baner, Pune</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-card p-6 rounded-xl shadow-lg">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Address</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Shop 4, Deron Heights, Ranka Jewellers,
                    <br />
                    Baner - Pashan Link Rd, Baner,
                    <br />
                    Pune, Maharashtra
                  </p>
                </div>
              </div>
              <Button asChild className="w-full bg-primary hover:bg-primary/90">
                <a
                  href="https://maps.app.goo.gl/ziBcY1jiWpwL2Mhm8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <Navigation size={20} />
                  Get Directions
                </a>
              </Button>
            </div>

            <div className="bg-card p-6 rounded-xl shadow-lg">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Contact</h3>
                  <div className="space-y-2">
                    <a
                      href="tel:+916287878753"
                      className="block text-muted-foreground hover:text-primary transition-colors"
                    >
                      +91 6287878753
                    </a>
                    <a
                      href="tel:+916287878743"
                      className="block text-muted-foreground hover:text-primary transition-colors"
                    >
                      +91 6287878743
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-xl shadow-lg">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Hours</h3>
                  <p className="text-muted-foreground">
                    11:00 AM - 11:30 PM
                    <br />
                    <span className="text-sm">Open all days</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-[600px] rounded-xl overflow-hidden shadow-xl"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.6!2d73.7!3d18.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMwJzAwLjAiTiA3M8KwNDInMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Elaichi Pure Veg Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
