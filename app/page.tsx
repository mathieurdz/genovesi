import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { PropertiesSection } from "@/components/properties-section"
import { TrustSection } from "@/components/trust-section"
import { ContactSection } from "@/components/contact-section"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-background overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <PropertiesSection />
      <TrustSection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
