"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowDown, Github, Linkedin, Twitter, Download, Sparkles, ArrowUpRight } from "lucide-react"
import { FadeIn, Float, ScaleIn, motion } from "./motion"
import { Button } from "@/components/ui/button"

const titles = [
  "Data Science Student",
  "ML Enthusiast",
  "Problem Solver",
  "Future Data Scientist",
]

const stats = [
  { label: "Projects Built", value: 10, suffix: "+" },
  { label: "Skills Mastered", value: 20, suffix: "+" },
  { label: "Year of Study", value: 2, suffix: "nd" },
]

/** Counts up from 0 to `target` when the element enters viewport */
function useCountUp(target: number, duration = 1200) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const start = performance.now()
          const tick = (now: number) => {
            const elapsed = now - start
            const progress = Math.min(elapsed / duration, 1)
            // ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.round(eased * target))
            if (progress < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return { count, ref }
}

function StatItem({ label, value, suffix }: { label: string; value: number; suffix: string }) {
  const { count, ref } = useCountUp(value)
  return (
    <div className="flex flex-col items-center gap-1 min-w-[72px]">
      <span ref={ref} className="text-3xl font-bold text-foreground tabular-nums">
        {count}
        <span className="text-primary">{suffix}</span>
      </span>
      <span className="text-xs text-muted-foreground text-center leading-tight">{label}</span>
    </div>
  )
}

export function HeroSection() {
  const [titleIndex, setTitleIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentTitle = titles[titleIndex]
    const delay = !isDeleting && displayText.length === currentTitle.length ? 1800 : isDeleting ? 45 : 90

    const timeout = window.setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentTitle.length) {
          setDisplayText(currentTitle.slice(0, displayText.length + 1))
        } else {
          setIsDeleting(true)
        }
      } else if (displayText.length > 0) {
        setDisplayText(currentTitle.slice(0, displayText.length - 1))
      } else {
        setIsDeleting(false)
        setTitleIndex((prev) => (prev + 1) % titles.length)
      }
    }, delay)

    return () => window.clearTimeout(timeout)
  }, [displayText, isDeleting, titleIndex])

  return (
    <section
      id="about"
      className="relative z-10 flex min-h-screen items-center justify-center"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(900px 650px at 20% 20%, color-mix(in oklch, var(--color-primary) 22%, transparent), transparent 60%), radial-gradient(900px 650px at 80% 30%, color-mix(in oklch, var(--color-accent) 16%, transparent), transparent 60%), radial-gradient(700px 600px at 50% 90%, color-mix(in oklch, var(--color-chart-2) 12%, transparent), transparent 55%)",
        }}
      />

      <div className="container-pad grid items-center gap-14 pb-24 pt-28 md:pb-32 md:pt-32 lg:grid-cols-2">
        <div className="space-y-8">
          <FadeIn delay={0.1}>
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/40 px-4 py-2 text-xs text-muted-foreground ring-glow">
                <Sparkles className="size-3.5 text-primary" />
                <span className="font-mono tracking-wide">Data Science | ML | Product-minded</span>
              </div>

              <h1 className="text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl">
                <span className="text-gradient">Shankar</span>
                <br />
                <span className="text-foreground">Sarkar</span>
              </h1>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="flex h-12 items-end">
              <p className="text-2xl text-muted-foreground md:text-3xl">
                <span className="text-foreground/90">I am a </span>
                <span className="text-primary">{displayText}</span>
                <span className="ml-1 inline-block w-[10px] animate-pulse text-primary/80">|</span>
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
              A passionate 2nd year Engineering student specializing in Data Science.
              I love exploring machine learning, data analysis, and building
              intelligent solutions that make a real difference.
            </p>
          </FadeIn>

          {/* Stats row */}
          <FadeIn delay={0.35}>
            <div className="flex items-center gap-8 py-2">
              {stats.map((s, i) => (
                <StatItem key={i} {...s} />
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="rounded-full ring-glow" data-cursor>
                  <Link href="#projects">
                    View work <ArrowUpRight className="ml-1.5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full bg-card/40"
                  data-cursor
                >
                  <Link href="#contact">Let&apos;s talk</Link>
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://github.com/shankar200621"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-premium ring-glow rounded-full p-3 hover:bg-primary/10"
                  aria-label="GitHub"
                  data-cursor
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href="https://linkedin.com/in/shankar-sarkar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-premium ring-glow rounded-full p-3 hover:bg-primary/10"
                  aria-label="LinkedIn"
                  data-cursor
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="https://twitter.com/shankar_sarkar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-premium ring-glow rounded-full p-3 hover:bg-primary/10"
                  aria-label="Twitter"
                  data-cursor
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a
                  href="/resume.pdf"
                  download
                  className="card-premium ring-glow flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium hover:bg-primary/10"
                  data-cursor
                >
                  <Download className="h-4 w-4" />
                  Resume
                </a>
              </div>
            </div>
          </FadeIn>
        </div>

        <ScaleIn delay={0.3} className="hidden justify-center lg:flex">
          <div className="relative">
            <Float intensity={12} duration={7} delay={0.2}>
              <div className="glass-strong ring-glow flex h-80 w-80 items-center justify-center rounded-full overflow-hidden">
                <img
                  src="/profile.png"
                  alt="Shankar Sarkar"
                  className="w-full h-full object-cover"
                />
              </div>
            </Float>

            {/* Floating badge — label is INSIDE the Float wrapper so it animates together */}
            <Float intensity={8} duration={5.5} delay={0.6} className="absolute -right-6 -top-6">
              <div className="card-premium ring-glow flex flex-col items-center justify-center h-28 w-28 rounded-2xl bg-card/50 gap-1">
                <span className="text-3xl font-semibold">2nd</span>
                <p className="text-xs text-muted-foreground">Year Student</p>
              </div>
            </Float>
          </div>
        </ScaleIn>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-xs text-muted-foreground">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  )
}
