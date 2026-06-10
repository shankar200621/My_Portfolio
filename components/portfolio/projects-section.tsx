"use client"

import { useEffect, useRef, useState, type MouseEvent } from "react"
import { ArrowUpRight, Github, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { FadeIn, StaggerContainer, StaggerItem, motion } from "./motion"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "ML Sentiment Analyzer",
    description:
      "A machine learning project that analyzes sentiment from social media text using NLP techniques and deep learning models.",
    tags: ["Python", "TensorFlow", "NLP", "Pandas"],
    github: "https://github.com/shankar200621",
    live: "https://github.com/shankar200621",
    highlights: [
      "Trained and evaluated sentiment model with clean preprocessing pipeline",
      "Built inference-ready workflow with reproducible experiments",
      "Focus on explainability and error analysis",
    ],
    color: "from-emerald-500/20 to-teal-500/20",
  },
  {
    title: "Data Visualization Dashboard",
    description:
      "Interactive dashboard for visualizing complex datasets with charts, filters, and real-time data processing capabilities.",
    tags: ["Python", "Plotly", "Streamlit", "SQL"],
    github: "https://github.com/shankar200621",
    live: "https://github.com/shankar200621",
    highlights: [
      "Interactive charts + slicing to explore KPIs",
      "Data pipeline optimized for fast iteration",
      "Designed for clear storytelling with visuals",
    ],
    color: "from-cyan-500/20 to-blue-500/20",
  },
  {
    title: "Stock Price Predictor",
    description:
      "LSTM-based neural network model for predicting stock prices using historical data and technical indicators.",
    tags: ["Python", "Keras", "Scikit-learn", "NumPy"],
    github: "https://github.com/shankar200621",
    live: "https://github.com/shankar200621",
    highlights: [
      "Feature engineering with indicators + normalization",
      "Time-series validation strategy to reduce leakage",
      "Model monitoring and backtesting workflow",
    ],
    color: "from-orange-500/20 to-amber-500/20",
  },
  {
    title: "Image Classification App",
    description:
      "Deep learning model for classifying images using CNN architecture, deployed as a web application with real-time predictions.",
    tags: ["PyTorch", "FastAPI", "React", "Docker"],
    github: "https://github.com/shankar200621",
    live: "https://github.com/shankar200621",
    highlights: [
      "End-to-end: training → API → UI",
      "Containerized deployment with Docker",
      "Latency-focused inference and caching",
    ],
    color: "from-pink-500/20 to-rose-500/20",
  },
]

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState("")
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 })
  const [interactiveTilt, setInteractiveTilt] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)")
    const sync = () => setInteractiveTilt(media.matches)
    sync()
    media.addEventListener?.("change", sync)
    return () => media.removeEventListener?.("change", sync)
  }, [])

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !interactiveTilt) return

    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = (y - centerY) / 15
    const rotateY = (centerX - x) / 15

    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`)
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.15,
    })
  }

  const handleMouseLeave = () => {
    if (!interactiveTilt) return
    setTransform("")
    setGlare({ x: 50, y: 50, opacity: 0 })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform, transition: "transform 0.18s ease-out" }}
      className={cn("relative overflow-hidden", className)}
    >
      {children}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,${glare.opacity}), transparent 50%)`,
          opacity: interactiveTilt ? 1 : 0,
        }}
      />
    </div>
  )
}

export function ProjectsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="projects" className="section-pad relative z-10">
      <div className="container-pad">
        <FadeIn className="mb-16 text-center md:mb-20">
          <p className="heading-kicker mb-4">Selected Work</p>
          <h2 className="heading-title">Featured Projects</h2>
          <p className="heading-subtitle">
            Interactive case studies with a focus on outcomes, clarity, and craft.
          </p>
        </FadeIn>

        <StaggerContainer staggerDelay={0.15} className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <StaggerItem key={index}>
              <TiltCard>
                <motion.div
                  className="group relative"
                  onHoverStart={() => setHoveredIndex(index)}
                  onHoverEnd={() => setHoveredIndex(null)}
                >
                  <div className="card-premium ring-glow overflow-hidden">
                    <div className={cn("relative h-48 bg-gradient-to-br", project.color)}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-6xl font-bold text-foreground/10">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <div
                        className={cn(
                          "absolute inset-0 hidden items-center justify-center gap-3 bg-background/80 backdrop-blur-sm transition-opacity duration-300 md:flex",
                          hoveredIndex === index ? "opacity-100" : "opacity-0"
                        )}
                      >
                        <Button
                          variant="default"
                          className="rounded-full"
                          onClick={() => setOpenIndex(index)}
                          data-cursor
                        >
                          <Sparkles className="mr-2 size-4" />
                          View details
                        </Button>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="card-premium ring-glow rounded-full p-3 hover:bg-primary/10"
                          aria-label="GitHub"
                          data-cursor
                        >
                          <Github className="h-5 w-5" />
                        </a>
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="card-premium ring-glow rounded-full p-3 hover:bg-primary/10"
                          aria-label="Live"
                          data-cursor
                        >
                          <ArrowUpRight className="h-5 w-5" />
                        </a>
                      </div>
                    </div>

                    <div className="space-y-4 p-6">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-xl font-semibold text-foreground transition-colors group-hover:text-primary">
                          {project.title}
                        </h3>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="rounded-full"
                          onClick={() => setOpenIndex(index)}
                          aria-label="Open project details"
                          data-cursor
                        >
                          <ArrowUpRight className="size-4" />
                        </Button>
                      </div>

                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="border-border/60 bg-card/40 text-muted-foreground"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center gap-3 pt-1 md:hidden">
                        <Button
                          variant="outline"
                          className="flex-1 rounded-full bg-card/40"
                          onClick={() => setOpenIndex(index)}
                          data-cursor
                        >
                          <Sparkles className="mr-2 size-4" />
                          Details
                        </Button>
                        <Button asChild variant="ghost" size="icon" className="rounded-full" data-cursor>
                          <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                            <Github className="size-4" />
                          </a>
                        </Button>
                        <Button asChild variant="ghost" size="icon" className="rounded-full" data-cursor>
                          <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label="Live project">
                            <ArrowUpRight className="size-4" />
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </TiltCard>

              <Dialog open={openIndex === index} onOpenChange={(open) => setOpenIndex(open ? index : null)}>
                <DialogContent className="overflow-hidden p-0 sm:max-w-2xl">
                  <div className={cn("relative h-44 bg-gradient-to-br md:h-52", project.color)}>
                    <div className="absolute inset-0 bg-background/35" />
                    <div className="absolute inset-0 flex items-end justify-between p-6">
                      <div className="space-y-1">
                        <DialogTitle className="text-2xl font-semibold tracking-tight">
                          {project.title}
                        </DialogTitle>
                        <DialogDescription className="text-foreground/80">
                          {project.description}
                        </DialogDescription>
                      </div>
                      <div className="hidden items-center gap-2 md:flex">
                        <Button asChild variant="outline" className="rounded-full bg-card/30" data-cursor>
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="mr-2 size-4" />
                            Code
                          </a>
                        </Button>
                        <Button asChild className="rounded-full" data-cursor>
                          <a href={project.live} target="_blank" rel="noopener noreferrer">
                            <ArrowUpRight className="mr-2 size-4" />
                            Live
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>

                  <DialogHeader className="p-6 pb-0">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="border-border/60 bg-card/40">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </DialogHeader>

                  <div className="space-y-4 p-6 pt-4">
                    <div>
                      <p className="mb-2 text-sm font-medium text-foreground">Highlights</p>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {project.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2">
                            <span className="mt-2 size-1.5 rounded-full bg-primary" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center gap-2 pt-2 md:hidden">
                      <Button asChild variant="outline" className="w-full rounded-full bg-card/30" data-cursor>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 size-4" />
                          Code
                        </a>
                      </Button>
                      <Button asChild className="w-full rounded-full" data-cursor>
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <ArrowUpRight className="mr-2 size-4" />
                          Live
                        </a>
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
