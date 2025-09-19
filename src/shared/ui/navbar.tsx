import type { ReactNode } from 'react'
export function Navbar({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <nav className="border-b bg-white">
      <div className="container max-w-5xl flex items-center justify-between py-3">
        <div className="font-semibold">{title}</div>
        <div className="flex gap-2">{children}</div>
      </div>
    </nav>
  )
}
