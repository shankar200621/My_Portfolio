"use client"

import { useState } from "react"
import { Mail, MapPin, Send, Github, Linkedin, Twitter, Download, ArrowUp, CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { FadeIn, motion } from "./motion"

const OWNER_EMAIL = "shankar.sarkar@email.com"

export function ContactSection() {
  const currentYear = new Date().getFullYear()
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Small delay for UX feel, then open mailto
    await new Promise((resolve) => setTimeout(resolve, 600))

    const subject = encodeURIComponent(`Portfolio Contact from ${formState.name}`)
    const body = encodeURIComponent(
      `Hi Shankar,\n\n${formState.message}\n\nFrom: ${formState.name}\nEmail: ${formState.email}`
    )
    window.location.href = `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`

    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormState({ name: "", email: "", message: "" })
    setTimeout(() => setIsSubmitted(false), 4000)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <section id="contact" className="relative z-10 bg-background py-32">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn className="mb-20 text-center">
          <p className="mb-4 font-mono text-sm uppercase tracking-wider text-primary">
            Get in Touch
          </p>
          <h2 className="text-4xl font-bold text-foreground md:text-5xl">
            {"Let's Work Together"}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            {"Have a project in mind or just want to say hi? I'd love to hear from you."}
          </p>
        </FadeIn>

        <div className="grid items-start gap-12 lg:grid-cols-2">
          {/* Left — Contact info */}
          <FadeIn delay={0.1} direction="right">
            <div className="space-y-6">
              <div className="glass space-y-6 rounded-2xl p-8">
                <h3 className="text-xl font-semibold text-foreground">
                  Contact Information
                </h3>

                <div className="space-y-4">
                  <a
                    href={`mailto:${OWNER_EMAIL}`}
                    className="group flex items-center gap-4 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <div className="glass rounded-lg p-3 transition-colors group-hover:bg-primary/10">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Email</p>
                      <p className="text-sm text-foreground">{OWNER_EMAIL}</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 text-muted-foreground">
                    <div className="glass rounded-lg p-3">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Location</p>
                      <p className="text-sm text-foreground">India</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <p className="mb-4 text-sm text-muted-foreground">
                    Follow me on social media
                  </p>
                  <div className="flex items-center gap-3">
                    <a
                      href="https://github.com/shankar200621"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="glass rounded-full p-3 transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
                    >
                      <Github className="h-5 w-5" />
                    </a>
                    <a
                      href="https://linkedin.com/in/shankar-sarkar"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="glass rounded-full p-3 transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a
                      href="https://twitter.com/shankar_sarkar"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Twitter"
                      className="glass rounded-full p-3 transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
                    >
                      <Twitter className="h-5 w-5" />
                    </a>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <a
                    href="/resume.pdf"
                    download
                    className="glass flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 font-medium transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
                  >
                    <Download className="h-4 w-4" />
                    Download Resume
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Right — Contact form */}
          <FadeIn delay={0.2} direction="left">
            <form onSubmit={handleSubmit} className="glass space-y-5 rounded-2xl p-8">
              <div className="space-y-2">
                <label htmlFor="contact-name" className="text-sm font-medium text-foreground">
                  Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  required
                  className="w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="Your name"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-email" className="text-sm font-medium text-foreground">
                  Email
                </label>
                <input
                  type="email"
                  id="contact-email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  required
                  className="w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="your@email.com"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className="text-sm font-medium text-foreground">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  required
                  rows={5}
                  className="w-full resize-none rounded-xl border border-border bg-background/50 px-4 py-3 text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="Tell me about your project or just say hi!"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  "flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 font-medium transition-all duration-300",
                  isSubmitted
                    ? "bg-emerald-500 text-white"
                    : isSubmitting
                    ? "bg-primary/60 text-primary-foreground cursor-wait"
                    : "bg-primary text-primary-foreground hover:opacity-90 active:scale-[0.98]"
                )}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                    Opening email client…
                  </span>
                ) : isSubmitted ? (
                  <span className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4" />
                    Email client opened!
                  </span>
                ) : (
                  <>
                    Send Message
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>

              <p className="text-center text-xs text-muted-foreground">
                This will open your default email client.
              </p>
            </form>
          </FadeIn>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-32 border-t border-border pt-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground md:flex-row">
          <p>© {currentYear} Shankar Sarkar. All rights reserved.</p>
          <p>Crafted with care using Next.js &amp; Tailwind CSS</p>

          {/* Back to Top */}
          <motion.button
            onClick={scrollToTop}
            className="glass flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Back to top"
            data-cursor
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to top
          </motion.button>
        </div>
      </div>
    </section>
  )
}
