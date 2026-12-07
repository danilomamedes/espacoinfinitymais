import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// A escala tipográfica do tema (src/styles/index.css) precisa ser conhecida pelo merge;
// senão "text-title" é tratado como cor e some quando aparece junto de "text-cream".
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [{ text: ['display', 'title', 'lead'] }],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
