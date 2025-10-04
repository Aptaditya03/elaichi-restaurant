"use client"

import { motion } from "framer-motion"
import { Star, TrendingUp, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

const platforms = [
  {
    name: "Zomato",
    rating: 4.5,
    maxRating: 5,
    reviews: "2.3K+",
    logo: "/generic-food-delivery-logo.png",
    color: "from-red-500 to-red-600",
  },
  {
    name: "JustDial",
    rating: 4.7,
    maxRating: 5,
    reviews: "850+",
    logo: "/justdial-logo.png",
    color: "from-blue-500 to-blue-600",
  },
  {
    name: "MagicPin",
    rating: 4.6,
    maxRating: 5,
    reviews: "1.2K+",
    logo: "/magicpin-logo.jpg",
    color: "from-purple-500 to-purple-600",
  },
  {
    name: "EazyDiner",
    rating: 4.8,
    maxRating: 5,
    reviews: "650+",
    logo: "/eazydiner-logo.jpg",
    color: "from-orange-500 to-orange-600",
  },
  {
    name: "Restaurant Guru",
    rating: 4.7,
    maxRating: 5,
    reviews: "420+",
    logo: "/restaurant-guru-logo.jpg",
    color: "from-green-500 to-green-600",
  },
]

const achievements = [
  {
    icon: Award,
    title: "Best Pure Veg Restaurant",
    year: "2024",
    description: "Pune Times Food Awards",
  },
  {
    icon: Star,
    title: "Top Rated on Zomato",
    year: "2024",
    description: "Consistently 4.5+ Rating",
  },
  {
    icon: TrendingUp,
    title: "Most Loved Restaurant",
    year: "2024",
    description: "MagicPin Users' Choice",
  },
  {
    icon: Award,
    title: "Excellence in Service",
    year: "2023",
    description: "Hospitality Excellence Award",
  },
]

export function Ratings() {
  return (
    <section
      id="ratings"
      className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-4xl md:text-6xl font-serif text-primary mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Trusted by Thousands
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            See what food lovers across platforms are saying about us
          </motion.p>
        </motion.div>

        {/* Platform Ratings */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 mb-20 max-w-7xl mx-auto">
          {platforms.map((platform, index) => (
            <motion.div
              key={platform.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group"
            >
              <Card className="h-full bg-card/50 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl">
                <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                  <motion.div
                    whileHover={{ rotate: [0, -5, 5, -5, 0] }}
                    transition={{ duration: 0.5 }}
                    className="relative w-full h-10 flex items-center justify-center"
                  >
                    <Image
                      src={platform.logo || "/placeholder.svg"}
                      alt={platform.name}
                      width={120}
                      height={40}
                      className="object-contain leading-4"
                    />
                  </motion.div>

                  <div className="space-y-2">
                    <motion.div
                      className={`text-3xl md:text-4xl font-bold bg-gradient-to-r ${platform.color} bg-clip-text text-transparent`}
                      whileHover={{ scale: 1.1 }}
                    >
                      {platform.rating}
                    </motion.div>

                    <div className="flex gap-1 justify-center">
                      {[...Array(5)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + i * 0.05 }}
                          whileHover={{ scale: 1.2, rotate: 360 }}
                        >
                          <Star
                            className={`${
                              i < Math.floor(platform.rating) ? "text-secondary fill-secondary" : "text-muted"
                            } transition-all`}
                            size={16}
                          />
                        </motion.div>
                      ))}
                    </div>

                    <motion.p className="text-sm text-muted-foreground font-medium" whileHover={{ scale: 1.05 }}>
                      {platform.reviews} Reviews
                    </motion.p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl md:text-5xl font-serif text-primary mb-4">Awards & Recognition</h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Celebrating excellence in vegetarian dining</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Card className="h-full bg-gradient-to-br from-card to-muted/30 border-2 hover:border-secondary/50 transition-all duration-300 hover:shadow-2xl overflow-hidden relative">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <CardContent className="p-6 relative z-10">
                  <motion.div whileHover={{ rotate: 360, scale: 1.2 }} transition={{ duration: 0.6 }} className="mb-4">
                    <achievement.icon className="w-12 h-12 mx-auto text-chart-4" />
                  </motion.div>

                  <div className="text-center space-y-2">
                    <motion.div
                      className="inline-block px-3 py-1 bg-secondary/10 rounded-full text-sm font-semibold mb-2 text-destructive"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {achievement.year}
                    </motion.div>

                    <h4 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {achievement.title}
                    </h4>

                    <p className="text-sm text-muted-foreground leading-relaxed">{achievement.description}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Overall Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <Card className="max-w-4xl mx-auto bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 border-2 border-primary/20 overflow-hidden relative">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5"
              animate={{
                x: ["-100%", "100%"],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            />
            <CardContent className="p-8 relative z-10">
              <div className="grid grid-cols-3 gap-8">
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="space-y-2">
                  <motion.div
                    className="text-4xl md:text-5xl font-bold text-primary"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                  >
                    4.6+
                  </motion.div>
                  <div className="text-sm md:text-base text-muted-foreground">Average Rating</div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="space-y-2 border-x border-primary/20"
                >
                  <motion.div
                    className="text-4xl md:text-5xl font-bold text-foreground"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  >
                    5.4K+
                  </motion.div>
                  <div className="text-sm md:text-base text-muted-foreground">Total Reviews</div>
                </motion.div>

                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="space-y-2">
                  <motion.div
                    className="text-4xl md:text-5xl font-bold text-primary"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    98%
                  </motion.div>
                  <div className="text-sm md:text-base text-muted-foreground">Recommended</div>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
