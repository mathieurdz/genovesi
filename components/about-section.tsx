"use client"

import { useEffect, useRef, useState } from "react"

export function AboutSection() {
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
    <section id="sobre-mi" ref={sectionRef} className="w-full py-16 sm:py-24 md:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 md:gap-20 items-center">
          {/* Image */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"
            }`}
          >
            <div className="relative aspect-[3/4] w-full max-w-md mx-auto md:mx-0 overflow-hidden rounded-sm">
              <img
                src="/images/image.png"
                alt="Manuel López Genovesi - Broker Inmobiliario"
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            {/* Decorative Frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-gold -z-10 hidden md:block" />
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"
            }`}
          >
            <p className="text-gold text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-4">Sobre Mí</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-6 sm:mb-8 leading-tight">
              Tu Broker,
              <br />
              <span className="text-gold">Tu Ventaja</span>
            </h2>
            <div className="w-12 sm:w-16 h-px bg-gold mb-6 sm:mb-8" />
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
              Experiencia, estrategia y acceso a oportunidades exclusivas en el mercado inmobiliario premium.
            </p>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6 sm:mb-8">
              Te acompaño con una asesoría transparente, cercana y orientada a resultados. Mi compromiso es encontrar la
              propiedad perfecta que se ajuste a tus necesidades y supere tus expectativas.
            </p>
            <div className="flex flex-wrap gap-8 sm:gap-12">
              <div>
                <p className="text-3xl sm:text-4xl font-light text-gold">50+</p>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">Propiedades vendidas</p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-light text-gold">5</p>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">Años de experiencia</p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-light text-gold">98%</p>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">Clientes satisfechos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
