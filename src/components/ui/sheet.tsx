import * as React from 'react'
import * as SheetPrimitive from '@radix-ui/react-dialog'
import { cn } from '@/lib/utils'

const Sheet = SheetPrimitive.Root
const SheetTrigger = SheetPrimitive.Trigger
const SheetClose = SheetPrimitive.Close
const SheetPortal = SheetPrimitive.Portal
const SheetTitle = SheetPrimitive.Title
const SheetDescription = SheetPrimitive.Description

function SheetOverlay({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      data-lenis-prevent
      className={cn('fixed inset-0 z-(--z-float) bg-ink/75 backdrop-blur-md', className)}
      {...props}
    />
  )
}

function SheetContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content>) {
  return (
    <SheetPrimitive.Content
      data-slot="sheet-content"
      data-lenis-prevent
      className={cn(
        'fixed inset-y-0 right-0 z-(--z-float) flex h-full w-[min(24rem,92vw)] flex-col overflow-hidden border-l border-cream/10 bg-ink p-6 shadow-card sm:p-8',
        className,
      )}
      {...props}
    >
      {children}
    </SheetPrimitive.Content>
  )
}

export {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
  SheetTrigger,
}
