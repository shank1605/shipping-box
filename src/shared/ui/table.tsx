import type { ReactNode } from 'react'
import { cn } from '../utils'
export function Table({ children }: { children: ReactNode }) { return <table className="min-w-full text-sm">{children}</table> }
export function THead(props: React.HTMLAttributes<HTMLTableSectionElement>) { return <thead {...props} className={cn('bg-gray-50 text-left', (props as any).className)} /> }
export function TBody(props: React.HTMLAttributes<HTMLTableSectionElement>) { return <tbody {...props} /> }
export function TR(props: React.HTMLAttributes<HTMLTableRowElement>) { return <tr {...props} className={cn('border-t', (props as any).className)} /> }
export function TH(props: React.ThHTMLAttributes<HTMLTableCellElement>) { return <th {...props} className={cn('px-4 py-3', (props as any).className)} /> }
export function TD(props: React.TdHTMLAttributes<HTMLTableCellElement>) { return <td {...props} className={cn('px-4 py-3', (props as any).className)} /> }