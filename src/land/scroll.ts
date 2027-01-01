import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

/** Smooth scrolling for the landing pages. Nested scrollers (menus, search) keep their own wheel. */
export function smoothScroll(): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  new Lenis({ autoRaf: true, anchors: true, allowNestedScroll: true })
}
