"use client"

import { FadeIn, motion } from "./motion"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const journeyItems = [
  {
    year: "2023 – Present",
    title: "2nd Year B.Tech Student",
    company: "Data Science Engineering",
    description:
      "Currently pursuing my engineering degree with a focus on Data Science. Learning machine learning, deep learning, and data analytics through coursework and self-driven projects.",
    skills: ["Python", "Machine Learning", "Data Analysis", "Statistics"],
  },
  {
    year: "2023",
    title: "Data Science Intern",
    company: "Tech Company",
    description:
      "Worked on real-world data projects, analyzing datasets and building predictive models. Gained hands-on experience with industry tools and agile workflows.",
    skills: ["Pandas", "NumPy", "Scikit-learn", "SQL"],
  },
  {
    year: "2022 – 2023",
    title: "1st Year Engineering",
    company: "University",
    description:
      "Completed foundational courses in programming, mathematics, and computer science fundamentals. Built the base for deeper exploration in data and AI.",
    skills: ["C/C++", "Mathematics", "Problem Solving"],
  },
  {
    year: "2022",
    title: "Higher Secondary (12th)",
    company: "Science Stream",
    description:
      "Completed higher secondary education with a focus on Physics, Chemistry, and Mathematics. Developed a growing interest in technology and data-driven thinking.",
    skills: ["Physics", "Mathematics", "Computer Science"],
  },
]

export function JourneySection() {
  return (
    <section id="journey" className="section-pad relative z-10">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border/70 to-transparent" />

      <div className="container-pad">
        <FadeIn className="mb-16 text-center md:mb-20">
          <p className="heading-kicker mb-4">My Journey</p>
          <h2 className="heading-title">Experience &amp; Education</h2>
          <p className="heading-subtitle">
            A narrative timeline of how I&apos;ve grown from fundamentals to building real-world ML projects.
          </p>
        </FadeIn>

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="pointer-events-none absolute bottom-2 left-4 top-2 w-px bg-gradient-to-b from-transparent via-border/70 to-transparent md:left-1/2" />

          <ol className="space-y-10 md:space-y-14">
            {journeyItems.map((item, index) => {
              const isLeft = index % 2 === 0
              return (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-120px" }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 top-7 size-4 -translate-x-1/2 rounded-full bg-background ring-2 ring-primary/60 md:left-1/2">
                    <div className="absolute inset-0 m-auto size-2 rounded-full bg-primary" />
                  </div>

                  <div className="grid gap-6 md:grid-cols-2 md:gap-10">
                    {/* Left column (desktop only) — shows year for even-indexed items */}
                    <div className={cn("hidden md:block", isLeft ? "text-right md:pr-10" : "")}>
                      {isLeft && (
                        <div className="inline-flex items-center justify-end gap-2 font-mono text-xs tracking-wide text-muted-foreground">
                          <span className="h-px w-10 bg-border/80" />
                          <span>{item.year}</span>
                        </div>
                      )}
                    </div>

                    {/* Card column */}
                    <div
                      className={cn(
                        "pl-10 md:pl-0",
                        isLeft ? "" : "md:col-start-2 md:pl-10"
                      )}
                    >
                      {/* Desktop year label for odd-indexed items */}
                      {!isLeft && (
                        <div className="mb-3 hidden items-center gap-2 font-mono text-xs tracking-wide text-muted-foreground md:inline-flex">
                          <span>{item.year}</span>
                          <span className="h-px w-10 bg-border/80" />
                        </div>
                      )}

                      <div className="card-premium ring-glow p-7 md:p-8">
                        <div className="flex flex-col gap-2">
                          {/* Year label — always visible on mobile */}
                          <div className="font-mono text-xs tracking-wide text-primary md:hidden">
                            {item.year}
                          </div>
                          <h3 className="text-xl font-semibold tracking-tight text-foreground">
                            {item.title}
                          </h3>
                          <p className="font-medium text-primary">{item.company}</p>
                        </div>

                        <p className="mt-4 leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {item.skills.map((skill) => (
                            <Badge
                              key={skill}
                              variant="outline"
                              className="border-border/60 bg-card/40 text-muted-foreground"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
