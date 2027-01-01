const still = matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * What is still below the fold comes in once, when it is reached; its [data-i] parts follow one another.
 * Only the script hides anything, so without it the page is simply all there.
 */
export function reveal(root: ParentNode = document): void {
  const parts = [...root.querySelectorAll<HTMLElement>('[data-reveal]')]
  if (still) return
  const watch = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue
      watch.unobserve(target)
      target.removeAttribute('data-wait')
      target.setAttribute('data-seen', '')
      target.querySelectorAll<HTMLElement>('[data-count]').forEach(count)
    }
  }, { rootMargin: '0px 0px -12% 0px' })
  for (const part of parts) {
    if (part.getBoundingClientRect().top > innerHeight * 0.88) part.setAttribute('data-wait', '')
    watch.observe(part)
  }
}

/** A number counts up to where it already stands. */
function count(el: HTMLElement) {
  const text = el.textContent ?? ''
  const digits = text.match(/[۰-۹]+|\d+/)?.[0]
  if (!digits) return
  const persian = /[۰-۹]/.test(digits)
  const end = Number(digits.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))))
  const start = performance.now()
  const step = (now: number) => {
    const k = Math.min(1, (now - start) / 900)
    const value = String(Math.round(end * (1 - Math.pow(1 - k, 4))))
    el.textContent = text.replace(digits, persian ? value.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]) : value)
    if (k < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}
