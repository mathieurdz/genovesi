"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Bed, Bath, Square } from "lucide-react"

const properties = [
  {
    id: 1,
    title: "Penthouse en Puerto Madero",
    location: "Puerto Madero, Buenos Aires",
    price: "USD 1,850,000",
    beds: 4,
    baths: 3,
    sqm: 320,
    image: "/luxury-penthouse-with-city-skyline-view-at-night.jpg",
    tag: "Exclusivo",
  },
  {
    id: 2,
    title: "Residencia en Nordelta",
    location: "Nordelta, Tigre",
    price: "USD 890,000",
    beds: 5,
    baths: 4,
    sqm: 450,
    image: "/modern-luxury-house-with-pool-and-garden.jpg",
    tag: "Nuevo",
  },
  {
    id: 3,
    title: "Departamento en Palermo",
    location: "Palermo Hollywood, CABA",
    price: "USD 420,000",
    beds: 3,
    baths: 2,
    sqm: 180,
    image: "/elegant-apartment-interior-with-modern-design.jpg",
    tag: "Destacado",
  },
  {
    id: 4,
    title: "Casa en Countries",
    location: "San Isidro, GBA",
    price: "USD 1,200,000",
    beds: 6,
    baths: 5,
    sqm: 520,
    image: "/luxury-mansion-with-large-garden-and-pool.jpg",
    tag: "Premium",
  },
]

export function PropertiesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="propiedades" ref={sectionRef} className="w-full py-16 sm:py-24 md:py-32 bg-secondary/30 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div
          className={`text-center mb-12 sm:mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-gold text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-4">Portfolio</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-4 sm:mb-6 px-4">Propiedades Destacadas</h2>
          <div className="w-16 sm:w-24 h-px bg-gold mx-auto" />
        </div>

        {/* Properties Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {properties.map((property, index) => (
            <PropertyCard key={property.id} property={property} isVisible={isVisible} delay={index * 150} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PropertyCard({
  property,
  isVisible,
  delay,
}: {
  property: (typeof properties)[0]
  isVisible: boolean
  delay: number
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Card
      className={`group overflow-hidden border-0 bg-card shadow-lg transition-all duration-700 cursor-pointer ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.image || "/placeholder.svg"}
          alt={property.title}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            isHovered ? "scale-110" : "scale-100"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <Badge className="absolute top-4 left-4 bg-gold text-black border-0 font-medium">{property.tag}</Badge>
        <p className="absolute bottom-4 left-4 text-white text-2xl font-light">{property.price}</p>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-medium text-foreground mb-2">{property.title}</h3>
        <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
          <MapPin size={14} className="text-gold" />
          {property.location}
        </div>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Bed size={16} className="text-gold" />
            {property.beds} Hab.
          </div>
          <div className="flex items-center gap-2">
            <Bath size={16} className="text-gold" />
            {property.baths} Baños
          </div>
          <div className="flex items-center gap-2">
            <Square size={16} className="text-gold" />
            {property.sqm} m²
          </div>
        </div>
      </div>
    </Card>
  )
}
