import type { ReactNode } from 'react'
export function Card({ children }: { children: ReactNode }) { return <div className="bg-white rounded-2xl shadow border p-6">{children}</div> }
export function CardHeader({ children }: { children: ReactNode }) { return <div className="mb-4">{children}</div> }
export function CardTitle({ children }: { children: ReactNode }) { return <h3 className="text-xl font-semibold">{children}</h3> }
export function CardContent({ children }: { children: ReactNode }) { return <div className="space-y-4">{children}</div> }