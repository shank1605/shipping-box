import * as React from 'react'
import { cn } from '../utils'
export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
({ children, className, ...props }, ref) => (
<select ref={ref} className={cn('h-9 w-full rounded-md border px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2', className)} {...props}>
{children}
</select>
)
)
Select.displayName = 'Select'