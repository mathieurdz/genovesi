"use client"

import { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  const [loaded, setLoaded] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setLoaded(true)

    // Detect mobile devices
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()

    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    window.addEventListener("resize", checkMobile)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", checkMobile)
    }
  }, [])

  return (
    <section id="inicio" className="relative min-h-[100dvh] w-full overflow-hidden">
      {/* Background Image with Parallax (disabled on mobile for performance) */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url('/images/image.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          transform: isMobile ? 'none' : `translateY(${scrollY * 0.3}px)`,
          willChange: isMobile ? 'auto' : 'transform',
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-black/60 via-black/40 to-black/80" />

      {/* Content */}
      <div className="relative z-10 min-h-[100dvh] w-full flex flex-col items-center justify-center text-center px-4 sm:px-6 py-20">
        <div
          className={`transition-all duration-1000 delay-300 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-gold text-xs sm:text-sm md:text-base tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-4">
            Broker Inmobiliario
          </p>
        </div>

        <h1
          className={`text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-light text-white tracking-wide sm:tracking-wider mb-4 sm:mb-6 transition-all duration-1000 delay-500 px-4 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          Manuel López Genovesi
        </h1>

        <div
          className={`w-16 sm:w-24 h-px bg-gold mb-6 sm:mb-8 transition-all duration-1000 delay-700 ${
            loaded ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
          }`}
        />

        <p
          className={`text-white/80 text-base sm:text-lg md:text-xl font-light max-w-xl sm:max-w-2xl leading-relaxed px-4 transition-all duration-1000 delay-900 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          Te conecto con propiedades que reflejan tu estilo de vida.
        </p>

        <a
          href="#sobre-mi"
          className={`mt-8 sm:mt-12 text-gold hover:text-white transition-all duration-500 delay-1100 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          aria-label="Scroll to about section"
        >
          <ChevronDown size={28} className="sm:w-8 sm:h-8 animate-bounce" />
        </a>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
