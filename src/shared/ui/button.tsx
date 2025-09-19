import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils'

const buttonVariants = cva(
    'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:opacity-50 disabled:pointer-events-none h-9 px-4 py-2',
    { variants: { variant: { default: 'bg-blue-600 text-white hover:bg-blue-700', outline: 'border bg-white hover:bg-gray-50', ghost: 'hover:bg-gray-100' } }, defaultVariants: { variant: 'default' } }
);
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> { asChild?: boolean }
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return <Comp className={cn(buttonVariants({ variant }), className)} ref={ref} {...props} />
});
Button.displayName = 'Button'
export { Button, buttonVariants }