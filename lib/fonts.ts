import { Geist, Geist_Mono } from 'next/font/google'

// Self-hosted at build time by next/font (no requests to Google from visitors' browsers).
// Exposed as CSS variables used throughout app/globals.css.
export const fontSans = Geist({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
export const fontMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

export const fontVariables = `${fontSans.variable} ${fontMono.variable}`
