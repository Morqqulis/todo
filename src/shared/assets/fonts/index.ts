import { Geist, Geist_Mono } from 'next/font/google'

const primaryFont = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const secondaryFont = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export { primaryFont, secondaryFont }
