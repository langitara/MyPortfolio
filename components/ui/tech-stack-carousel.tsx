"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Gamepad2, Code2, AppWindow, Database, Wrench } from "lucide-react"
import { cn } from "@/lib/utils"

const SQRT_5000 = Math.sqrt(5000)

const techStacks = [
  {
    tempId: 0,
    icon: Gamepad2,
    title: "Game Development",
    items: ["Godot Engine", "GDScript"],
    description: "Gameplay mechanics, node structure, signals, collision detection.",
    logos: ["/logos/Godot_logo.svg"],
  },
  {
    tempId: 1,
    icon: Code2,
    title: "Bahasa Pemrograman",
    items: ["C#", "C++", "Python", "Java"],
    description: "Logika pemrograman, algoritma, dan pengembangan aplikasi multi-bahasa.",
    logos: ["/logos/Csharp_Logo.png", "/logos/ISO_C++_Logo.svg", "/logos/Python-logo.png", "/logos/Java.svg"],
  },
  {
    tempId: 2,
    icon: AppWindow,
    title: "Desktop Application",
    items: ["C# Windows Forms"],
    description: "Membangun aplikasi desktop interaktif dengan antarmuka yang mudah dipakai.",
    logos: ["/logos/Visual_Studio_Icon_2022.svg"],
  },
  {
    tempId: 3,
    icon: Database,
    title: "Database & Systems",
    items: ["MySQL", "CRUD", "Linux"],
    description: "Integrasi database dan operasi dasar terminal pada sistem Linux.",
    logos: ["/logos/MySQL-Logo.wine.svg", "/logos/Linux-Logo.wine.svg"],
  },
  {
    tempId: 4,
    icon: Wrench,
    title: "Tools & Version Control",
    items: ["Git", "GitHub", "Visual Studio 2022", "VS Code"],
    description: "Manajemen kode, kolaborasi proyek, dan alur kerja pengembangan modern.",
    logos: ["/logos/Git-logo.svg", "/logos/github-inverted.svg", "/logos/Visual_Studio_Code_0.10.1_icon.png", "/logos/Visual_Studio_Icon_2022.svg"],
  },
]

interface TechStackCardProps {
  position: number
  stack: (typeof techStacks)[0]
  handleMove: (steps: number) => void
  cardSize: number
}

const TechStackCard: React.FC<TechStackCardProps> = ({ position, stack, handleMove, cardSize }) => {
  const isCenter = position === 0
  const Icon = stack.icon

  return (
    <div
      onClick={() => handleMove(position)}
      className={cn(
        "absolute left-1/2 top-1/2 cursor-pointer border-2 p-8 transition-all duration-500 ease-in-out",
        isCenter
          ? "z-10 bg-gray-900 text-white border-gray-900"
          : "z-0 bg-white text-gray-900 border-gray-200 hover:border-gray-400",
      )}
      style={{
        width: cardSize,
        height: cardSize,
        clipPath: `polygon(50px 0%, calc(100% - 50px) 0%, 100% 50px, 100% 100%, calc(100% - 50px) 100%, 50px 100%, 0 100%, 0 0)`,
        transform: `
          translate(-50%, -50%) 
          translateX(${(cardSize / 1.5) * position}px)
          translateY(${isCenter ? -65 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
        `,
        boxShadow: isCenter ? "0px 8px 0px 4px hsl(var(--border))" : "0px 0px 0px 0px transparent",
      }}
    >
      <span
        className="absolute block origin-top-right rotate-45 bg-olive-300"
        style={{
          right: -2,
          top: 48,
          width: SQRT_5000,
          height: 2,
        }}
      />
      <div
        className={cn(
          "mb-4 flex h-14 w-12 items-center justify-center",
          isCenter ? "bg-white/20" : "bg-gray-900",
        )}
        style={{ boxShadow: "3px 3px 0px hsl(var(--background))" }}
      >
        <Icon className={cn("h-8 w-8", isCenter ? "text-white" : "text-white")} />
      </div>
      {stack.logos.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {stack.logos.map((logo) => (
            <span
              key={logo}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-lg bg-white p-1.5",
                isCenter ? "ring-1 ring-white/20" : "ring-1 ring-gray-200",
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo} alt="logo" className="h-full w-full object-contain" />
            </span>
          ))}
        </div>
      )}
      <h3 className={cn("text-base sm:text-xl font-medium mb-3", isCenter ? "text-white" : "text-gray-900")}>
        {stack.title}
      </h3>
      <div className="flex flex-wrap gap-2 mb-4">
        {stack.items.map((item) => (
          <span
            key={item}
            className={cn(
              "px-2.5 py-1 text-xs font-semibold rounded-full",
              isCenter ? "bg-white/20 text-white" : "bg-gray-900 text-white",
            )}
          >
            {item}
          </span>
        ))}
      </div>
      <p className={cn("text-sm leading-relaxed", isCenter ? "text-gray-300" : "text-gray-600")}>
        {stack.description}
      </p>
    </div>
  )
}

export const TechStackCarousel: React.FC = () => {
  const [cardSize, setCardSize] = useState(365)
  const [stackList, setStackList] = useState(techStacks)

  const handleMove = (steps: number) => {
    const newList = [...stackList]
    if (steps > 0) {
      for (let i = steps; i > 0; i--) {
        const item = newList.shift()
        if (!item) return
        newList.push({ ...item, tempId: Math.random() })
      }
    } else {
      for (let i = steps; i < 0; i++) {
        const item = newList.pop()
        if (!item) return
        newList.unshift({ ...item, tempId: Math.random() })
      }
    }
    setStackList(newList)
  }

  useEffect(() => {
    const updateSize = () => {
      const { matches } = window.matchMedia("(min-width: 640px)")
      setCardSize(matches ? 365 : 290)
    }
    updateSize()
    window.addEventListener("resize", updateSize)
    return () => window.removeEventListener("resize", updateSize)
  }, [])

  return (
    <div className="relative w-full overflow-hidden bg-white" style={{ height: 600 }}>
      {stackList.map((stack, index) => {
        const position =
          stackList.length % 2 ? index - (stackList.length + 1) / 2 : index - stackList.length / 2
        return (
          <TechStackCard
            key={stack.tempId}
            stack={stack}
            handleMove={handleMove}
            position={position}
            cardSize={cardSize}
          />
        )
      })}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        <button
          onClick={() => handleMove(-1)}
          className={cn(
            "flex h-14 w-14 items-center justify-center text-2xl transition-colors",
            "bg-white border-2 border-gray-300 hover:bg-olive-800 hover:text-white",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive-500 focus-visible:ring-offset-2",
          )}
          aria-label="Previous tech stack"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={() => handleMove(1)}
          className={cn(
            "flex h-14 w-14 items-center justify-center text-2xl transition-colors",
            "bg-white border-2 border-gray-300 hover:bg-olive-800 hover:text-white",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive-500 focus-visible:ring-offset-2",
          )}
          aria-label="Next tech stack"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  )
}
