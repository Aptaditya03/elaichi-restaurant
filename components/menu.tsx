"use client"

import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Leaf, Star, Sparkles } from "lucide-react"

const menuCategories = [
  {
    id: "starters",
    name: "Starters & Soups",
    items: [
      { name: "Lemon Soup", price: "₹180", special: true, description: "Tangy and refreshing" },
      { name: "Hot & Sour Soup", price: "₹190", description: "Spicy and flavorful" },
      { name: "Paneer Tikka", price: "₹280", description: "Grilled cottage cheese with spices" },
      { name: "Veg Spring Rolls", price: "₹220", description: "Crispy rolls with vegetables" },
    ],
  },
  {
    id: "north-indian",
    name: "North Indian",
    items: [
      { name: "Paneer Butter Masala", price: "₹320", special: true, description: "Creamy tomato gravy" },
      { name: "Kadai Paneer", price: "₹310", description: "Spicy bell pepper curry" },
      { name: "Dal Makhani", price: "₹260", description: "Slow-cooked black lentils" },
      { name: "Malai Kofta", price: "₹300", description: "Cottage cheese dumplings" },
    ],
  },
  {
    id: "chinese",
    name: "Chinese",
    items: [
      { name: "Veg Manchurian", price: "₹250", description: "Indo-Chinese favorite" },
      { name: "Hakka Noodles", price: "₹240", description: "Stir-fried noodles" },
      { name: "Chilli Paneer", price: "₹290", description: "Spicy cottage cheese" },
      { name: "Fried Rice", price: "₹230", description: "Classic fried rice" },
    ],
  },
  {
    id: "continental",
    name: "Continental",
    items: [
      { name: "Veg Rolls", price: "₹200", special: true, description: "Wrapped with fresh veggies" },
      { name: "Pasta Alfredo", price: "₹280", description: "Creamy white sauce pasta" },
      { name: "Grilled Sandwich", price: "₹180", description: "Toasted with cheese" },
      { name: "Pizza Margherita", price: "₹320", description: "Classic cheese pizza" },
    ],
  },
  {
    id: "biryani",
    name: "Biryani & Rice",
    items: [
      { name: "Veg Biryani", price: "₹280", description: "Aromatic basmati rice" },
      { name: "Paneer Biryani", price: "₹320", description: "With cottage cheese" },
      { name: "Jeera Rice", price: "₹180", description: "Cumin flavored rice" },
      { name: "Pulao", price: "₹200", description: "Mildly spiced rice" },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    items: [
      { name: "Brownies", price: "₹150", special: true, description: "Rich chocolate brownies" },
      { name: "Gulab Jamun", price: "₹120", description: "Traditional sweet" },
      { name: "Ice Cream", price: "₹130", description: "Assorted flavors" },
      { name: "Ras Malai", price: "₹140", description: "Creamy milk dessert" },
    ],
  },
]

export function Menu() {
  const [activeTab, setActiveTab] = useState("starters")
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="menu" className="py-24 md:py-40 bg-muted/30 relative overflow-hidden">
      <div className="absolute inset-0 animated-gradient opacity-30" />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="inline-flex flex-col items-center gap-4"
          >
            <Sparkles className="text-accent" size={32} />
            <h2 className="text-5xl md:text-7xl font-serif text-primary">Our Menu</h2>
          </motion.div>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mt-6 text-pretty">
            Explore our diverse selection of pure vegetarian delicacies
          </p>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-6 mb-12 h-auto gap-3 bg-transparent p-0">
            {menuCategories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="glass-premium text-sm md:text-base py-4 px-6 rounded-2xl data-[state=active]:bg-primary data-[state=active]:text-white transition-all duration-300 hover:scale-105"
              >
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {menuCategories.map((category) => (
            <TabsContent key={category.id} value={category.id}>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className={`group ${item.special ? "lg:col-span-2" : ""}`}
                  >
                    <div className="card-3d glass-premium p-8 rounded-3xl bento-shadow hover:shadow-2xl transition-all duration-500 h-full border border-primary/10 relative overflow-hidden">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Leaf className="text-primary" size={20} />
                          </div>
                          <h3 className="text-xl font-semibold text-balance">{item.name}</h3>
                        </div>
                        {item.special && (
                          <Badge className="bg-gradient-to-r from-secondary to-accent border-0 px-3 py-1 text-foreground">
                            <Star size={14} className="mr-1" fill="currentColor" />
                            Special
                          </Badge>
                        )}
                      </div>
                      <p className="text-muted-foreground leading-relaxed mb-4 text-pretty">{item.description}</p>
                      <p className="text-2xl font-serif text-primary">{item.price}</p>

                      <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 rounded-3xl pointer-events-none" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
