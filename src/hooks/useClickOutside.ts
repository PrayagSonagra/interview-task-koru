import { useEffect, type RefObject } from 'react'

/**
 * Fires `handler` whenever a pointerdown event occurs outside all of the
 * provided refs. Pass multiple refs to treat a group of elements as a single
 * "inside" region (e.g. a toggle button + its dropdown panel).
 */
export function useClickOutside<T extends HTMLElement>(
  refs: RefObject<T | null> | RefObject<T | null>[],
  handler: () => void,
  enabled = true,
): void {
  useEffect(() => {
    if (!enabled) return

    const refsArray = Array.isArray(refs) ? refs : [refs]

    const listener = (event: PointerEvent) => {
      const target = event.target as Node
      const isInside = refsArray.some(ref => ref.current?.contains(target))
      if (!isInside) handler()
    }

    document.addEventListener('pointerdown', listener)
    return () => document.removeEventListener('pointerdown', listener)
  }, [refs, handler, enabled])
}
