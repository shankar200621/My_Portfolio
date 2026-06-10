'use client'

import { useEffect, useMemo, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { cn } from '@/lib/utils'

function useReducedMotionPreference() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener?.('change', update)
    return () => mq.removeEventListener?.('change', update)
  }, [])
  return reduced
}

export function PremiumBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(1200px_800px_at_20%_10%,color-mix(in_oklch,var(--color-primary)_18%,transparent),transparent_60%),radial-gradient(900px_600px_at_80%_30%,color-mix(in_oklch,var(--color-accent)_14%,transparent),transparent_60%),radial-gradient(800px_600px_at_50%_90%,color-mix(in_oklch,var(--color-chart-2)_10%,transparent),transparent_55%)]" />
      <div className="absolute inset-0 opacity-[0.22] [background-image:linear-gradient(to_right,color-mix(in_oklch,var(--color-border)_55%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklch,var(--color-border)_55%,transparent)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(60%_50%_at_50%_20%,black,transparent)]" />
      <motion.div
        className="absolute -inset-[30%] opacity-20"
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        style={{
          background:
            'conic-gradient(from 180deg at 50% 50%, color-mix(in oklch, var(--color-primary) 18%, transparent), transparent 25%, color-mix(in oklch, var(--color-accent) 14%, transparent), transparent 60%, color-mix(in oklch, var(--color-chart-2) 12%, transparent))',
          filter: 'blur(28px)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/30 to-background" />
    </div>
  )
}

export function GlowCursor() {
  const reducedMotion = useReducedMotionPreference()
  const x = useMotionValue(-999)
  const y = useMotionValue(-999)

  const sx = useSpring(x, { stiffness: 220, damping: 40, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 220, damping: 40, mass: 0.6 })

  const [variant, setVariant] = useState<'default' | 'hover'>('default')
  const size = useMemo(() => (variant === 'hover' ? 220 : 160), [variant])
  const opacity = useMemo(() => (variant === 'hover' ? 0.26 : 0.18), [variant])

  const tx = useTransform(sx, (v) => v - size / 2)
  const ty = useTransform(sy, (v) => v - size / 2)

  useEffect(() => {
    if (reducedMotion) return

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }

    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return
      const interactive = target.closest?.(
        'a,button,[role="button"],input,textarea,select,[data-cursor]'
      )
      setVariant(interactive ? 'hover' : 'default')
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
    }
  }, [reducedMotion, size, x, y])

  if (reducedMotion) return null

  return (
    <motion.div
      aria-hidden
      className={cn(
        'pointer-events-none fixed left-0 top-0 z-[70] mix-blend-screen will-change-transform',
      )}
      style={{
        x: tx,
        y: ty,
        width: size,
        height: size,
        borderRadius: 9999,
        background:
          'radial-gradient(circle at 30% 30%, color-mix(in oklch, var(--color-primary) 70%, white 0%), transparent 55%), radial-gradient(circle at 70% 70%, color-mix(in oklch, var(--color-accent) 60%, white 0%), transparent 60%)',
        filter: 'blur(10px)',
        opacity,
      }}
      transition={{ type: 'spring', stiffness: 200, damping: 30 }}
    />
  )
}

export function PageEnter({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

