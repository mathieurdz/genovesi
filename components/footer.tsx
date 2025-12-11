import { Instagram, Linkedin, Facebook, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-8 sm:py-12 bg-black text-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-3 gap-6 sm:gap-8 items-center">
          {/* Logo */}
          <div className="text-center md:text-left">
            <a href="#inicio" className="text-lg sm:text-xl font-light tracking-widest">
              <span className="text-gold">MLG</span> Broker
            </a>
            <p className="text-white/50 text-xs sm:text-sm mt-2">Tu broker inmobiliario de confianza</p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-3 sm:gap-4">
            {[
              { icon: Instagram, href: "https://instagram.com/marianomolinaprop", label: "Instagram" },
              { icon: Linkedin, href: "#", label: "LinkedIn" },
              { icon: Facebook, href: "#", label: "Facebook" },
              { icon: Mail, href: "mailto:genovesimanu@gmail.com", label: "Email" },
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-gold hover:border-gold transition-colors touch-manipulation"
                aria-label={social.label}
              >
                <social.icon size={16} className="sm:w-[18px] sm:h-[18px]" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-white/50 text-xs sm:text-sm">© 2025 Manuel López Genovesi</p>
            <p className="text-white/30 text-[10px] sm:text-xs mt-1">Todos los derechos reservados</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
