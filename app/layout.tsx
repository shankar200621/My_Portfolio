import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { GlowCursor, PremiumBackground } from '@/components/portfolio/site-effects'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shankar Sarkar | Data Science Student',
  description: 'Portfolio of Shankar Sarkar — 2nd Year Engineering Student specializing in Data Science, ML, and intelligent systems.',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
  openGraph: {
    title: 'Shankar Sarkar | Data Science Student',
    description: 'Portfolio of Shankar Sarkar — passionate about ML, data analysis, and building intelligent solutions.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <PremiumBackground />
        <GlowCursor />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
