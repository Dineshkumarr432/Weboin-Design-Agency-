import { Playfair_Display, DM_Sans } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata = {
  title: 'FORMA Studio — Design That Moves',
  description:
    'We craft digital experiences that leave an impression. UI/UX design, web development, branding, and digital marketing for brands that want to stand out.',
  keywords: ['design agency', 'UI UX', 'web development', 'branding', 'digital marketing'],
  openGraph: {
    title: 'FORMA Studio — Design That Moves',
    description: 'We craft digital experiences that leave an impression.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.variable} ${dmSans.variable} font-body`}>
        {children}
      </body>
    </html>
  )
}
