"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import SmoothScrollHero from "@/components/ui/smooth-scroll-hero"
import { LiquidButton } from "@/components/ui/liquid-glass-button"

const navItems = [
  { name: "Beranda", href: "#beranda" },
  { name: "Tentang", href: "#tentang" },
  { name: "Pendidikan", href: "#pendidikan" },
  { name: "Tech Stack", href: "#tech-stack" },
  { name: "Proyek", href: "#proyek" },
  { name: "Keahlian", href: "#keahlian" },
  { name: "Kontak", href: "#kontak" },
]

export default function PortfolioHero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  const handleDownloadCV = () => {
    const link = document.createElement("a")
    link.href = "/cv/CV.pdf"
    link.download = "CV_BaggazLangitRomdoni.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const nav = (
    <nav className="flex items-center justify-between p-6 md:p-8">
      {/* Logo/Brand */}
      <button
        onClick={() => scrollToSection("#beranda")}
        className="text-white font-bold text-xl tracking-wider"
      >
        BAGGAZ
      </button>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center space-x-8">
        {navItems.map((item) => (
          <button
            key={item.name}
            onClick={() => scrollToSection(item.href)}
            className="relative text-white hover:text-gray-300 transition-colors duration-300 font-medium tracking-wide pb-1 group"
          >
            {item.name}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 ease-out group-hover:w-full"></span>
          </button>
        ))}
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-white hover:text-gray-300 transition-colors"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        <span className="sr-only">Toggle menu</span>
      </button>
    </nav>
  )

  return (
    <div id="beranda" className="relative">
      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="fixed top-0 left-0 w-full h-full bg-olive-950/95 z-40 md:hidden">
          <div className="flex flex-col items-center justify-center h-full space-y-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="text-white text-2xl font-bold tracking-wider hover:text-gray-300 transition-colors duration-300"
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <SmoothScrollHero
        scrollHeight={2200}
        desktopImage="/images/background-header-footer.png"
        mobileImage="/images/background-header-footer.png"
        initialClipPercentage={30}
        finalClipPercentage={70}
        contentProgressStart={0}
        contentProgressEnd={0.15}
        fadeToColor="#ffffff"
        nav={nav}
      >
        <div className="text-center text-white max-w-4xl mx-auto px-6">
          {/* Eyebrow */}
          <p className="text-sm md:text-base tracking-[0.3em] text-olive-300 mb-4 font-semibold">PORTFOLIO</p>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-wider mb-4 leading-none">
            BAGGAZ
            <br />
            <span className="bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
              LANGIT ROMDONI
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl lg:text-2xl text-gray-200 mb-8 leading-relaxed font-semibold">
            Game &amp; Software Developer
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <LiquidButton
              size="xxl"
              className="font-semibold text-lg tracking-wide"
              onClick={() => scrollToSection("#proyek")}
            >
              Lihat Proyek
            </LiquidButton>
            <LiquidButton
              size="xxl"
              className="font-semibold text-lg tracking-wide border border-olive-200/40"
              onClick={() => scrollToSection("#kontak")}
            >
              Hubungi Saya
            </LiquidButton>
            <LiquidButton
              size="xxl"
              className="font-semibold text-lg tracking-wide border border-olive-200/40"
              onClick={handleDownloadCV}
            >
              Download CV
            </LiquidButton>
          </div>
        </div>
      </SmoothScrollHero>
    </div>
  )
}
