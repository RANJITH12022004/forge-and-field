import { useLayoutEffect, useRef } from 'react'
import type { DependencyList, RefObject } from 'react'
import { gsap, registerGsap } from '../lib/gsapSetup'

registerGsap()

/**
 * Creates a GSAP context scoped to the given ref; cleans up on unmount.
 */
export function useGsapContext(
  scope: RefObject<HTMLElement | null>,
  factory: () => void,
  deps: DependencyList = [],
) {
  const factoryRef = useRef(factory)
  factoryRef.current = factory

  useLayoutEffect(() => {
    if (!scope.current) return
    const ctx = gsap.context(() => {
      factoryRef.current()
    }, scope)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
