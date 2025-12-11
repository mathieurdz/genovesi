"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Phone, Mail, MapPin, Send } from "lucide-react"

export function ContactSection() {
  const [isVisible, setIsVisible] = useState(false)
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

  return (
    <section id="contacto" ref={sectionRef} className="w-full py-16 sm:py-24 md:py-32 bg-secondary/30 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div
          className={`text-center mb-12 sm:mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-gold text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-4">Contacto</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-3 sm:mb-4">Hablemos</h2>
          <p className="text-muted-foreground text-base sm:text-lg px-4">Consultas, visitas o asesoramiento personalizado.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card
            className={`border-0 bg-card shadow-xl p-6 sm:p-8 transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"
            }`}
          >
            <form className="space-y-4 sm:space-y-6">
              <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground">
                    Nombre
                  </Label>
                  <Input
                    id="name"
                    placeholder="Tu nombre"
                    className="border-border/50 focus:border-gold bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-foreground">
                    Teléfono
                  </Label>
                  <Input
                    id="phone"
                    placeholder="+54 11 1234-5678"
                    className="border-border/50 focus:border-gold bg-background"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  className="border-border/50 focus:border-gold bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message" className="text-foreground">
                  Mensaje
                </Label>
                <Textarea
                  id="message"
                  placeholder="¿En qué puedo ayudarte?"
                  rows={5}
                  className="border-border/50 focus:border-gold bg-background resize-none"
                />
              </div>
              <Button className="w-full bg-gold hover:bg-gold/90 text-black font-medium tracking-wider">
                <Send size={16} className="mr-2" />
                Enviar Mensaje
              </Button>
            </form>
          </Card>

          {/* Contact Info */}
          <div
            className={`flex flex-col justify-center space-y-8 transition-all duration-1000 delay-500 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                <Phone className="text-gold" size={20} />
              </div>
              <div>
                <p className="font-medium text-foreground mb-1">Teléfono</p>
                <p className="text-muted-foreground">+54 9 112189 7029</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                <Mail className="text-gold" size={20} />
              </div>
              <div>
                <p className="font-medium text-foreground mb-1">Email</p>
                <p className="text-muted-foreground">genovesimanu@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                <MapPin className="text-gold" size={20} />
              </div>
              <div>
                <p className="font-medium text-foreground mb-1">Ubicación</p>
                <p className="text-muted-foreground">Buenos Aires, Argentina</p>
              </div>
            </div>

            <Button
              variant="outline"
              className="w-fit border-gold text-gold hover:bg-gold hover:text-black transition-colors bg-transparent"
            >
              <Phone size={16} className="mr-2" />
              Llamar Ahora
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
