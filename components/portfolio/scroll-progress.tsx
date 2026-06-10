"use client"

import { useEffect, useState } from "react"
import { motion, useSpring, useTransform } from "framer-motion"

export function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  const smooth = useSpring(0, { stiffness: 180, damping: 30, mass: 0.5 })
  const width = useTransform(smooth, (v) => `${v}%`)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPosition = window.scrollY
      const currentProgress = totalHeight > 0 ? (scrollPosition / totalHeight) * 100 : 0
      setProgress(currentProgress)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    smooth.set(Math.min(100, Math.max(0, progress)))
  }, [progress, smooth])

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-1 bg-border/30">
      <motion.div
        className="h-full bg-gradient-to-r from-primary via-accent to-primary"
        style={{ width }}
      />
    </div>
  )
}
