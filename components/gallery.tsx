"use client"

import { motion } from "framer-motion"
import { Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export function Gallery() {
  const [instagramPosts, setInstagramPosts] = useState<string[]>([])

  useEffect(() => {
    // Instagram embed script
    const script = document.createElement("script")
    script.src = "https://www.instagram.com/embed.js"
    script.async = true
    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, [])

  return (
    <section id="gallery" className="py-20 md:py-32 bg-gradient-to-b from-background via-cream/5 to-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-serif text-primary mb-6 tracking-tight">Gallery</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            A glimpse into our culinary artistry and elegant ambience
          </p>
          <Button
            asChild
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-white bg-transparent shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <a
              href="https://www.instagram.com/elaichipune"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-6 text-base"
            >
              <Instagram size={20} />
              Follow @elaichipune
            </a>
          </Button>
        </motion.div>

        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h3 className="text-2xl md:text-3xl font-serif text-primary mb-4">Latest from Instagram</h3>
            <p className="text-muted-foreground">Fresh updates from @elaichipune</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Instagram Embed Posts - These will auto-update with latest posts */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="instagram-embed-wrapper"
            >
              <blockquote
                className="instagram-media"
                data-instgrm-permalink="https://www.instagram.com/elaichipune/"
                data-instgrm-version="14"
                style={{
                  background: "#FFF",
                  border: "0",
                  borderRadius: "12px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                  margin: "1px",
                  maxWidth: "540px",
                  minWidth: "326px",
                  padding: "0",
                  width: "calc(100% - 2px)",
                }}
              />
            </motion.div>

            {/* Additional food images with premium styling */}
            {[
              { alt: "Paneer Tikka" },
              { alt: "Restaurant Interior" },
              { alt: "Dal Makhani" },
              { alt: "Brownies" },
              { alt: "Veg Biryani" },
            ].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index + 1) * 0.1 }}
                className="relative aspect-square overflow-hidden rounded-2xl group cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <img
                  src={`/gallery-${index + 1}.jpg`}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-6 backdrop-blur-sm">
                  <div>
                    <p className="text-white font-semibold text-lg mb-1">{image.alt}</p>
                    <p className="text-white/80 text-sm">View on Instagram</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">Share your experience with us</p>
          <p className="text-2xl font-serif text-primary">#ElaichiPune #PureVegDelights</p>
        </motion.div>
      </div>
    </section>
  )
}
