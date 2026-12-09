import { type MotionValue, useReducedMotion, useTransform } from 'motion/react'

/**
 * useTransform que respeita prefers-reduced-motion: com a preferência ligada, o valor fica
 * parado no primeiro ponto da saída (a posição de repouso).
 */
export function useScrollTransform<T extends number | string>(
  progress: MotionValue<number>,
  input: number[],
  output: T[],
) {
  const reduce = useReducedMotion()
  return useTransform(progress, input, reduce ? output.map(() => output[0]) : output)
}
