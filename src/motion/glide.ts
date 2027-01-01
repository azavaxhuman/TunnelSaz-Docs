/** One mark that slides under whichever item is picked, instead of going out in one place and lighting up in another. */
export function glide(holder: HTMLElement, picked: string, watch: string[], className = 'ts-glide'): void {
  const mark = document.createElement('span')
  mark.className = className
  mark.setAttribute('aria-hidden', 'true')
  holder.prepend(mark)
  let placed = false
  function place() {
    const item = [...holder.querySelectorAll<HTMLElement>(picked)].at(-1)
    mark.toggleAttribute('data-on', !!item?.offsetWidth)
    if (!item?.offsetWidth) return
    const a = item.getBoundingClientRect()
    const b = holder.getBoundingClientRect()
    if (!placed) mark.style.transition = 'none'
    mark.style.translate = `${a.left - b.left - holder.clientLeft + holder.scrollLeft}px ${a.top - b.top - holder.clientTop + holder.scrollTop}px`
    mark.style.inlineSize = `${a.width}px`
    mark.style.blockSize = `${a.height}px`
    if (!placed) { void mark.offsetWidth; mark.style.transition = '' }
    placed = true
  }
  holder.dataset.glide = ''
  place()
  new MutationObserver(place).observe(holder, { subtree: true, attributes: true, attributeFilter: watch })
  new ResizeObserver(place).observe(holder)
  document.fonts?.ready.then(place)
}
