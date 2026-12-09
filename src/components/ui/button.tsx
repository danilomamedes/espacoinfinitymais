import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const sheen = [
  'relative isolate overflow-hidden',
  'before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:skew-x-[-20deg]',
  'before:bg-linear-to-r before:from-transparent before:via-cream/40 before:to-transparent',
  'before:transition-transform before:duration-700 before:ease-brand hover:before:translate-x-full',
]

const buttonVariants = cva(
  [
    'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full text-center leading-snug font-semibold text-balance select-none',
    'transition-[translate,scale,transform,background-color,color,box-shadow,border-color,filter] duration-300 ease-brand',
    'active:scale-[0.97] motion-reduce:hover:translate-y-0 disabled:pointer-events-none disabled:opacity-50',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-300 [&_svg]:ease-brand hover:[&_svg]:scale-110',
  ],
  {
    variants: {
      variant: {
        primary: [
          ...sheen,
          'bg-gold text-ink shadow-glow hover:-translate-y-0.5 hover:bg-cream-deep hover:shadow-glow-hover',
        ],
        outline:
          'border border-cream/25 text-cream hover:-translate-y-0.5 hover:border-gold hover:bg-gold/10 hover:text-gold',
        'outline-dark':
          'border border-ink/20 text-ink hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-cream hover:shadow-card',
        ghost: 'text-cream hover:bg-cream/10',
        whatsapp: [
          ...sheen,
          'bg-whatsapp text-white hover:-translate-y-0.5 hover:brightness-105 hover:shadow-card',
        ],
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
