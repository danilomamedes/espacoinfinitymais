import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  [
    'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full text-center leading-snug font-semibold text-balance select-none',
    'transition-[transform,background-color,color,box-shadow,border-color] duration-(--duration-fast) ease-brand',
    'active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        primary: 'bg-gold text-ink shadow-glow hover:-translate-y-px hover:bg-cream-deep',
        outline: 'border border-cream/25 text-cream hover:border-gold hover:text-gold',
        'outline-dark': 'border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-cream',
        ghost: 'text-cream hover:bg-cream/10',
        whatsapp: 'bg-whatsapp text-ink hover:-translate-y-px hover:brightness-105',
      },
      size: {
        md: 'min-h-11 px-5 py-2.5 text-sm [&_svg]:size-4',
        lg: 'min-h-14 px-7 py-3 text-base [&_svg]:size-5',
        icon: 'size-11 [&_svg]:size-5',
      },
    },
    defaultVariants: { variant: 'primary', size: 'lg' },
  },
)

type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button'
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />
}

export { Button, buttonVariants, type ButtonProps }
