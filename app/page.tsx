"use client"

import PortfolioHero from "@/components/portfolio-hero"
import { TextGradientScroll } from "@/components/ui/text-gradient-scroll"
import { Timeline } from "@/components/ui/timeline"
import { motion } from "framer-motion"
import SmoothScrollHero from "@/components/ui/smooth-scroll-hero"
import { TechStackCarousel } from "@/components/ui/tech-stack-carousel"
import { Mail, Github, MapPin, Instagram } from "lucide-react"

export default function Page() {
  const tentangSaya =
    "Pengembang perangkat lunak berlatar belakang Pengembangan Gim dengan fondasi logika, pemrograman berorientasi objek (OOP), dan algoritma yang kuat. Berfokus pada pembangunan gim interaktif 2D/3D serta pengembangan aplikasi desktop yang efisien. Memiliki ketertarikan tinggi pada arsitektur sistem perangkat lunak, integrasi basis data, dan optimalisasi performa program."



  const proyekEntries = [
    {
      id: 1,
      image: "/images/kasir_image.png",
      alt: "Aplikasi Desktop Windows Forms",
      title: "Aplikasi Desktop Windows Forms (C# & MySQL)",
      description:
        "Merancang dan membangun aplikasi desktop interaktif menggunakan C# Windows Forms untuk manajemen data/bisnis. Mengimplementasikan operasi CRUD (Create, Read, Update, Delete) yang terhubung langsung dengan database MySQL, serta mengoptimalkan logika validasi input user dan kemudahan alur User Interface (UI).",
      layout: "left" as const,
    },
    {
      id: 2,
      image: "/images/game-2d.png",
      alt: "Game 2D Godot Engine",
      title: "Pengembangan Game 2D Godot Engine",
      description:
        "Mengembangkan sistem logika permainan (gameplay mechanics) menggunakan GDScript di Godot Engine. Mengatur node structure, signals, serta sistem collision detection untuk mendukung interaksi objek dalam game, dan mengintegrasikan elemen antarmuka pengguna (UI) seperti main menu, skor, dan status pemain.",
      layout: "right" as const,
    },
  ]

  const skills = [
    {
      title: "Game Development",
      items: ["Godot Engine (GDScript)"],
    },
    {
      title: "Bahasa Pemrograman",
      items: ["C#", "C++", "Python", "Java"],
    },
    {
      title: "Desktop Application",
      items: ["C# Windows Forms"],
    },
    {
      title: "Database & Systems",
      items: ["MySQL (CRUD)", "Linux (Basic Terminal)"],
    },
    {
      title: "Tools & Version Control",
      items: ["Git", "GitHub", "Visual Studio 2022", "VS Code"],
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - scroll zoom effect */}
      <PortfolioHero />

      {/* Tentang Saya Section */}
      <section id="tentang" className="relative min-h-screen flex items-center justify-center py-20 bg-white">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-grid-subtle opacity-30 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-black tracking-wider mb-12 text-gray-900">TENTANG SAYA</h2>
            <TextGradientScroll
              text={tentangSaya}
              className="text-2xl md:text-3xl lg:text-4xl font-medium leading-relaxed text-gray-800"
              type="word"
              textOpacity="soft"
            />
          </div>
        </div>
      </section>

      {/* Pendidikan Section */}
      <section id="pendidikan" className="relative py-20 bg-white">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-grid-subtle opacity-30 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-black tracking-wider text-gray-900 mb-6">PENDIDIKAN</h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Menempuh pendidikan di bidang pengembangan gim (game development).
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="bg-gray-50 border border-gray-200 rounded-2xl p-8 md:p-12"
            >
              <h3 className="text-2xl md:text-3xl font-black tracking-wide text-gray-900 mb-2">SMK Cyber Media – Jakarta</h3>
              <p className="text-xl text-gray-700 font-semibold mb-6">
                Pengembangan Gim (Game Development) | Kelas XI
              </p>
              <div className="space-y-3">
                <p className="text-gray-600 font-medium mb-2">Fokus Pelajaran:</p>
                {["Pemrograman Berbasis Objek", "Logika & Algoritma Game", "Pengembangan Aplikasi Desktop", "Manajemen Database Dasar"].map(
                  (item) => (
                    <div key={item} className="flex items-center gap-3 text-gray-700">
                      <span className="w-2 h-2 bg-olive-600 rounded-full" />
                      <span className="text-lg">{item}</span>
                    </div>
                  ),
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tech Stack & Tooling Section */}
      <section id="tech-stack" className="relative py-20 bg-white">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-grid-subtle opacity-30 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-black tracking-wider text-gray-900 mb-6">
              TECH STACK <span className="bg-gradient-to-r from-olive-800 to-olive-500 bg-clip-text text-transparent">&</span>{" "}
              <span className="bg-gradient-to-r from-olive-800 to-olive-500 bg-clip-text text-transparent">TOOLING</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Teknologi dan tools yang saya pakai dalam pengembangan gim dan aplikasi.
            </p>
          </motion.div>

          <TechStackCarousel />
        </div>
      </section>

      {/* Proyek Section */}
      <section id="proyek" className="relative py-20 bg-white">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-grid-subtle opacity-30 pointer-events-none" />

        <div className="relative z-10">
          <div className="container mx-auto px-6 mb-16">
            <div className="text-center">
              <h2 className="text-4xl md:text-6xl font-black tracking-wider mb-6 text-gray-900">PROYEK TEKNIS</h2>
              <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
                Proyek pengembangan perangkat lunak dan gim yang pernah dikerjakan.
              </p>
            </div>
          </div>

          <Timeline entries={proyekEntries} />
        </div>
      </section>

      {/* Keahlian Teknis Section */}
      <section id="keahlian" className="relative py-20 bg-white">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-grid-subtle opacity-30 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-black tracking-wider text-gray-900 mb-6">KEAHLIAN TEKNIS</h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Teknologi dan tools yang saya gunakan dalam pengembangan gim dan aplikasi.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: (index % 3) * 0.15, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className="bg-gray-50 border border-gray-200 rounded-2xl p-8"
              >
                <h3 className="text-lg md:text-xl font-black tracking-wide text-gray-900 mb-4">{skill.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 bg-olive-700 text-white text-sm font-semibold rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Kontak Section - Smooth Scroll Hero with CTA Overlay */}
      <section id="kontak" className="relative">
        <SmoothScrollHero
          scrollHeight={2500}
          desktopImage="/images/background-header-footer.png"
          mobileImage="/images/background-header-footer.png"
          initialClipPercentage={30}
          finalClipPercentage={70}
          contentProgressStart={0}
          contentProgressEnd={0.2}
        >
          <div className="text-center text-white max-w-4xl mx-auto px-6">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-wider leading-none">
              <span className="bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
                CONTACT ME
              </span>
            </h2>
          </div>
        </SmoothScrollHero>
      </section>

      {/* Contact Bar */}
      <footer className="relative bg-gray-900 border-t border-olive-300/20">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center justify-center md:justify-start gap-4"
            >
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                <Mail size={18} className="text-white" />
              </div>
              <a
                href="mailto:langitbaggaz@gmail.com"
                className="text-white hover:text-gray-300 transition-colors duration-300 font-medium break-all"
              >
                langitbaggaz@gmail.com
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="flex items-center justify-center md:justify-center gap-4"
            >
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                <Github size={18} className="text-white" />
              </div>
              <a
                href="https://github.com/langitara"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-gray-300 transition-colors duration-300 font-medium break-all"
              >
                github.com/langitara
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              viewport={{ once: true }}
              className="flex items-center justify-center md:justify-center gap-4"
            >
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                <Instagram size={18} className="text-white" />
              </div>
              <a
                href="https://www.instagram.com/langitr01/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-gray-300 transition-colors duration-300 font-medium break-all"
              >
                instagram.com/langitr01
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex items-center justify-center md:justify-end gap-4"
            >
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-white" />
              </div>
              <span className="text-white font-medium">Jakarta, Indonesia</span>
            </motion.div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 text-center">
            <p className="text-gray-400 text-sm font-medium">© 2026 Baggaz Langit Romdoni. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
