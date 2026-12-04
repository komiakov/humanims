import type { ReactNode } from 'react'
import Header from '@/components/protected/header/header'

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
    </>
  )
}
