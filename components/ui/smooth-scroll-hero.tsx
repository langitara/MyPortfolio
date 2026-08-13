"use client"

import type * as React from "react"
import { useRef, useState, useEffect } from "react"
import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion"

interface SmoothScrollHeroProps {
  scrollHeight?: number
  desktopImage: string
  mobileImage: string
  initialClipPercentage?: number
  finalClipPercentage?: number
  contentProgressStart?: number
  contentProgressEnd?: number
  contentAlign?: "center" | "bottom"
  fadeToColor?: string
  nav?: React.ReactNode
  children?: React.ReactNode
}

const SmoothScrollHero: React.FC<SmoothScrollHeroProps> = ({
  scrollHeight = 1875,
  desktopImage,
  mobileImage,
  initialClipPercentage = 25,
  finalClipPercentage = 75,
  contentProgressStart = 0.3,
  contentProgressEnd = 0.5,
  contentAlign = "center",
  fadeToColor,
  nav,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  // Clip path animation - image fully reveals by 70% scroll progress
  const clipStart = useTransform(scrollYProgress, [0, 0.7], [initialClipPercentage, 0])
  const clipEnd = useTransform(scrollYProgress, [0, 0.7], [finalClipPercentage, 100])
  const clipPath = useMotionTemplate`polygon(${clipStart}% ${clipStart}%, ${clipEnd}% ${clipStart}%, ${clipEnd}% ${clipEnd}%, ${clipStart}% ${clipEnd}%)`

  // Background size animation - completes when image is fully revealed
  const backgroundSize = useTransform(scrollYProgress, [0, 0.7], ["170%", "100%"])

  // Scale animation - completes when image is fully revealed
  const scale = useTransform(scrollYProgress, [0, 0.7], [1.2, 1])

  // CTA overlay animations - content fades in during scroll
  const ctaOpacity = useTransform(scrollYProgress, [contentProgressStart, contentProgressEnd], [0, 1])
  const ctaY = useTransform(scrollYProgress, [contentProgressStart, contentProgressEnd], [50, 0])

  // Initial (non-animated) clip path, identical to the scroll-animated starting state
  const initialClipPath = `polygon(${initialClipPercentage}% ${initialClipPercentage}%, ${finalClipPercentage}% ${initialClipPercentage}%, ${finalClipPercentage}% ${finalClipPercentage}%, ${initialClipPercentage}% ${finalClipPercentage}%)`

  const backgrounds = (
    <>
      {/* Desktop background */}
      <div
        className="absolute inset-0 hidden md:block"
        style={{
          backgroundImage: `url(${desktopImage})`,
          backgroundSize: "170%",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          transform: "scale(1.2)",
        }}
      />
      {/* Mobile background */}
      <div
        className="absolute inset-0 md:hidden"
        style={{
          backgroundImage: `url(${mobileImage})`,
          backgroundSize: "170%",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          transform: "scale(1.2)",
        }}
      />
    </>
  )

  return (
    <div ref={containerRef} style={{ height: `${scrollHeight}px` }} className="relative w-full">
      {/* Navigation overlay */}
      {nav && (
        <div className="sticky top-0 z-30 bg-gradient-to-b from-black/80 via-black/40 to-transparent pb-4">
          {nav}
        </div>
      )}

      {!mounted ? (
        <div className="sticky top-0 h-screen w-full bg-black overflow-hidden" style={{ clipPath: initialClipPath }}>
          {backgrounds}

          {/* Warm dark overlay for better contrast */}
          <div className="absolute inset-0 bg-olive-950/40" />

          {/* Bottom fade into the page background for a seamless transition */}
          {fadeToColor && (
            <div
              className="absolute inset-x-0 bottom-0 h-40 z-10 pointer-events-none"
              style={{ backgroundImage: `linear-gradient(to top, ${fadeToColor}, transparent)` }}
            />
          )}

          {/* CTA Overlay (hidden until scroll, matching the animated starting state) */}
          <div className="absolute inset-0 flex items-center justify-center z-20" style={{ opacity: 0, transform: "translateY(50px)" }}>
            {children}
          </div>
        </div>
      ) : (
        <motion.div
          className="sticky top-0 h-screen w-full bg-black overflow-hidden"
          style={{
            clipPath,
            willChange: "transform",
          }}
        >
          <motion.div
            className="absolute inset-0 hidden md:block"
            style={{
              backgroundImage: `url(${desktopImage})`,
              backgroundSize,
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              scale,
            }}
          />
          <motion.div
            className="absolute inset-0 md:hidden"
            style={{
              backgroundImage: `url(${mobileImage})`,
              backgroundSize,
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              scale,
            }}
          />

          {/* Warm dark overlay for better contrast */}
          <div className="absolute inset-0 bg-olive-950/40" />

          {/* Bottom fade into the page background for a seamless transition */}
          {fadeToColor && (
            <div
              className="absolute inset-x-0 bottom-0 h-40 z-10 pointer-events-none"
              style={{ backgroundImage: `linear-gradient(to top, ${fadeToColor}, transparent)` }}
            />
          )}

          {/* CTA Overlay */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center z-20"
            style={{
              opacity: ctaOpacity,
              y: ctaY,
            }}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

export default SmoothScrollHero
