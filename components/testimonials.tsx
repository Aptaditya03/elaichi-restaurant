"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    name: "Priya Sharma",
    rating: 5,
    text: "The ambience is absolutely stunning and the food is exceptional! The paneer butter masala is the best I've ever had.",
    date: "March 2025",
  },
  {
    name: "Rahul Desai",
    rating: 5,
    text: "Perfect place for family dinners. Pure vegetarian with great variety. The lemon soup and brownies are must-tries!",
    date: "February 2025",
  },
  {
    name: "Anita Patel",
    rating: 5,
    text: "Elegant dining experience with authentic flavors. The staff is courteous and the service is prompt. Highly recommended!",
    date: "January 2025",
  },
  {
    name: "Vikram Singh",
    rating: 5,
    text: "Great food quality and beautiful presentation. The biryani is aromatic and flavorful. Worth every penny!",
    date: "January 2025",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">What Our Guests Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Hear from our satisfied diners</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Quote className="mb-4 text-chart-4" size={32} />
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="fill-secondary text-foreground" size={16} />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 leading-relaxed text-sm">{testimonial.text}</p>
                  <div className="border-t pt-4">
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.date}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
