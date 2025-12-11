"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Carolina Méndez",
    role: "Empresaria",
    text: "Manuel nos ayudó a encontrar el departamento perfecto en tiempo récord. Su conocimiento del mercado y dedicación fueron excepcionales.",
    image: "/professional-woman-portrait.png",
  },
  {
    id: 2,
    name: "Roberto Fernández",
    role: "Inversor",
    text: "Profesionalismo de primer nivel. Me asesoró en cada paso de la inversión y superó todas mis expectativas. 100% recomendado.",
    image: "/confident-businessman.png",
  },
  {
    id: 3,
    name: "Familia Gutiérrez",
    role: "Compradores",
    text: "Encontrar nuestra casa soñada fue posible gracias a Manuel. Su paciencia y compromiso con nuestra búsqueda fueron incomparables.",
    image: "/happy-family-portrait.jpg",
  },
]

export function TrustSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="testimonios" ref={sectionRef} className="w-full py-16 sm:py-24 md:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div
          className={`text-center mb-12 sm:mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-gold text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-4">Testimonios</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-4 sm:mb-6 px-4">
            Experiencia que Respaldan Resultados
          </h2>
          <div className="w-16 sm:w-24 h-px bg-gold mx-auto" />
        </div>

        {/* Testimonials */}
        <div
          className={`max-w-3xl mx-auto transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Card className="relative border-0 bg-card shadow-xl p-8 md:p-12">
            <Quote className="absolute top-8 left-8 text-gold/20" size={48} />

            <div className="relative">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`transition-all duration-500 ${
                    index === activeIndex ? "opacity-100 translate-x-0" : "opacity-0 absolute inset-0 translate-x-10"
                  }`}
                >
                  <p className="text-lg md:text-xl text-foreground/80 italic leading-relaxed mb-8 text-center">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center justify-center gap-4">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex ? "bg-gold w-6" : "bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
          </Card>
        </div>

        {/* Trust Badges */}
        <div
          className={`flex flex-wrap justify-center items-center gap-8 md:gap-16 mt-16 transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {["Certificado MLS", "Miembro CUCICBA", "Premium Partner", "5★ Google"].map((badge) => (
            <div key={badge} className="text-muted-foreground/50 text-sm md:text-base tracking-wider">
              {badge}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
