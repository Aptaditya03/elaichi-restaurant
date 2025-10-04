"use client"

import { motion, useInView } from "framer-motion"
import { Leaf, Award, Heart, Sparkles } from "lucide-react"
import { useRef } from "react"

const features = [
  {
    icon: Leaf,
    title: "100% Pure Vegetarian",
    description: "Committed to serving only the finest pure vegetarian cuisine",
  },
  {
    icon: Award,
    title: "Premium Quality",
    description: "Fresh ingredients and authentic recipes crafted with care",
  },
  {
    icon: Heart,
    title: "Aesthetic Ambience",
    description: "Elegant dining experience in a sophisticated setting",
  },
]

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 md:py-40 bg-background relative overflow-hidden">
      <div className="absolute inset-0 gradient-mesh opacity-50" />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <Sparkles className="text-secondary" size={24} />
            <h2 className="text-5xl md:text-7xl font-serif text-primary text-balance">Every Flavour Tells a Story</h2>
            <Sparkles className="text-secondary" size={24} />
          </motion.div>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            At Elaichi Pure Veg, we believe in creating memorable dining experiences through exceptional pure vegetarian
            cuisine. Our commitment to quality, authenticity, and aesthetic excellence makes every visit special.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative"
            >
              <div className="card-3d glass-premium p-8 rounded-3xl bento-shadow hover:shadow-2xl transition-all duration-500 border border-primary/10">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="text-primary" size={36} />
                </div>
                <h3 className="text-2xl font-serif mb-3 text-balance">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">{feature.description}</p>

                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 rounded-3xl pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3 relative group"
          >
            <div className="relative overflow-hidden rounded-3xl bento-shadow">
              <img
                src="/elegant-indian-restaurant-dining-area-with-beautif.jpg"
                alt="Restaurant Interior"
                className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            <h3 className="text-4xl md:text-5xl font-serif text-primary text-balance leading-tight">
              A Culinary Journey
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              From aromatic North Indian delicacies to flavorful Chinese and Continental dishes, our diverse menu
              celebrates the richness of vegetarian cuisine. Each dish is prepared with premium ingredients and
              traditional techniques.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              Our signature items like the refreshing Lemon Soup, exquisite Paneer preparations, and decadent Brownies
              have become favorites among our guests.
            </p>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="glass-premium p-6 rounded-2xl border border-secondary/20 inline-block"
            >
              <p className="text-4xl font-serif mb-2 text-card-foreground">₹1,100</p>
              <p className="text-sm text-muted-foreground">Average cost for two</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
