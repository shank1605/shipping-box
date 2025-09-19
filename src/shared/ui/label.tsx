import * as React from 'react'
const Label = ({ children, htmlFor, className }: { children: React.ReactNode; htmlFor?: string; className?: string }) => (
<label htmlFor={htmlFor} className={`block text-sm font-medium text-gray-700 ${className ?? ''}`}>{children}</label>
)
export { Label }