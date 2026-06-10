"use client"

import { cn } from "@/lib/utils"
import {
  Code2,
  Database,
  Brain,
  BarChart3,
  GitBranch,
  Server,
  FileCode,
  Cpu,
} from "lucide-react"
import { FadeIn, StaggerContainer, StaggerItem } from "./motion"
import { motion } from "./motion"

const skillCategories = [
  {
    title: "Data Science",
    icon: Brain,
    color: "from-violet-500/20 to-purple-500/20",
    skills: [
      { name: "Machine Learning", value: 86 },
      { name: "Deep Learning", value: 74 },
      { name: "NLP", value: 70 },
      { name: "Computer Vision", value: 62 },
      { name: "Statistical Analysis", value: 78 },
    ],
  },
  {
    title: "Programming",
    icon: Code2,
    color: "from-blue-500/20 to-cyan-500/20",
    skills: [
      { name: "Python", value: 90 },
      { name: "SQL", value: 78 },
      { name: "R", value: 62 },
      { name: "JavaScript", value: 60 },
      { name: "C/C++", value: 58 },
    ],
  },
  {
    title: "Data Tools",
    icon: Database,
    color: "from-emerald-500/20 to-teal-500/20",
    skills: [
      { name: "Pandas", value: 86 },
      { name: "NumPy", value: 82 },
      { name: "Scikit-learn", value: 80 },
      { name: "TensorFlow", value: 72 },
      { name: "PyTorch", value: 66 },
    ],
  },
  {
    title: "Visualization",
    icon: BarChart3,
    color: "from-orange-500/20 to-amber-500/20",
    skills: [
      { name: "Matplotlib", value: 74 },
      { name: "Seaborn", value: 72 },
      { name: "Plotly", value: 66 },
      { name: "Power BI", value: 60 },
      { name: "Tableau", value: 58 },
    ],
  },
]

const technologies = [
  { name: "Python", icon: FileCode },
  { name: "TensorFlow", icon: Brain },
  { name: "SQL", icon: Database },
  { name: "Pandas", icon: BarChart3 },
  { name: "Scikit-learn", icon: Cpu },
  { name: "Git", icon: GitBranch },
  { name: "Docker", icon: Server },
  { name: "R", icon: Code2 },
]

export function SkillsSection() {
  return (
    <section id="skills" className="section-pad relative z-10">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10" />

      <div className="container-pad relative">
        <FadeIn className="text-center mb-16 md:mb-20">
          <p className="heading-kicker mb-4">Expertise</p>
          <h2 className="heading-title">Skills &amp; Technologies</h2>
          <p className="heading-subtitle">
            A practical toolkit across modeling, data engineering, and shipping usable interfaces.
          </p>
        </FadeIn>

        {/* Tech icons row */}
        <StaggerContainer staggerDelay={0.08} className="flex flex-wrap justify-center gap-6 mb-20">
          {technologies.map((tech) => (
            <StaggerItem key={tech.name}>
              <div
                className={cn(
                  "card-premium ring-glow p-4 rounded-2xl flex flex-col items-center gap-2 hover:scale-110 hover:bg-primary/10 cursor-pointer transition-transform duration-200"
                )}
                data-cursor
              >
                <tech.icon className="w-8 h-8 text-primary" />
                <span className="text-xs text-muted-foreground">{tech.name}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Skill categories — ALL skills shown with bars */}
        <StaggerContainer staggerDelay={0.1} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category) => (
            <StaggerItem key={category.title}>
              <div className="card-premium ring-glow p-6 h-full">
                {/* Category header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className={cn("p-2 rounded-lg bg-gradient-to-br", category.color)}>
                    <category.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground tracking-tight">
                    {category.title}
                  </h3>
                </div>

                {/* All skills with animated progress bars */}
                <div className="space-y-3.5">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm text-muted-foreground">{skill.name}</span>
                        <span className="text-xs font-mono text-muted-foreground/80">
                          {skill.value}%
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-border/50 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.value}%` }}
                          viewport={{ once: true, margin: "-100px" }}
                          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
