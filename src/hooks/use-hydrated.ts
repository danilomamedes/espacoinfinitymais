import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/** `false` no HTML pré-renderizado e na hidratação; `true` logo depois, já no navegador. */
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}
