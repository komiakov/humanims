import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import "@fontsource-variable/inter";
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: 'human.ims',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
