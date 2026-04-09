import type { Metadata, Viewport } from 'next'
import { Providers } from './providers'
import '@fontsource-variable/inter'
import './globals.css'

export const metadata: Metadata = {
  title: 'Todo',
  description: 'A focused, minimal task manager',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
