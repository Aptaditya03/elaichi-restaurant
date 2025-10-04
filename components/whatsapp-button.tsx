"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hello Elaichi Pure Veg! I would like to make a reservation or inquire about your menu.",
  )

  return (
    <a
      href={`https://wa.me/916287878753?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <Button
        size="lg"
        className="rounded-full w-14 h-14 shadow-lg bg-[#25D366] hover:bg-[#20BA5A] text-white transition-all duration-300 hover:scale-110 hover:shadow-2xl"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} className="group-hover:rotate-12 transition-transform duration-300" />
      </Button>
    </a>
  )
}
