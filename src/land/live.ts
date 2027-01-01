const still = matchMedia('(prefers-reduced-motion: reduce)').matches
const EASE = 'cubic-bezier(.23,1,.32,1)'
const STEP = 6
const POINTS = 26

/** The sample panel on the home page breathes: delays move a little, and now and then tunnel 1 goes down and comes back. */
export function livePanel(panel: HTMLElement): void {
  const rows = [...panel.querySelectorAll<HTMLElement>('[data-route]')]
  const bubbles = [...panel.querySelectorAll<HTMLElement>('.ts-bubble')]
  const words = JSON.parse(panel.dataset.words!) as { live: string; spare: string; down: string }
  const persian = document.documentElement.lang === 'fa'
  const show = (n: number) => (persian ? String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]) : String(n)) + ' ms'
  const lines = rows.map((row) => {
    const base = Number(row.dataset.route)
    return { row, base, values: Array.from({ length: POINTS }, (_, i) => base + Math.sin(i * 1.7 + base) * 3 + Math.sin(i * 0.6) * 2) }
  })

  function draw({ row, base, values }: (typeof lines)[number]) {
    const path = row.querySelector('path')!
    path.setAttribute('d', values.map((v, i) => `${i ? 'L' : 'M'}${i * STEP} ${(16 - (v - base) * 1.1).toFixed(1)}`).join(''))
    if (!still) path.animate([{ transform: `translateX(${STEP}px)` }, { transform: 'none' }], { duration: 1000 })
  }
  function state(cut: boolean) {
    rows.forEach((row, i) => {
      const live = i === (cut ? 1 : 0)
      const down = cut && i === 0
      row.className = live ? 'is-live' : down ? 'is-down' : ''
      const label = row.querySelector<HTMLElement>('.ts-route-state')!
      const text = live ? words.live : down ? words.down : words.spare
      if (label.textContent === text) return
      label.textContent = text
      label.animate([{ opacity: 0, transform: 'translateY(5px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: EASE })
    })
  }
  const pop = (bubble: HTMLElement) => bubble.animate([{ opacity: 0, transform: 'translateY(10px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: EASE })

  lines.forEach(draw)
  if (still) return
  let seen = false
  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting }, { threshold: 0.3 }).observe(panel)
  let beat = 0
  let cut = false
  setInterval(() => {
    if (!seen || document.hidden) return
    beat++
    lines.forEach((line, i) => {
      const lost = cut && i === 0
      line.values.shift()
      line.values.push(lost ? line.base - 11 : line.base + (Math.random() - 0.5) * 9)
      draw(line)
      line.row.querySelector('.ts-route-ms')!.textContent = lost ? '—' : show(Math.round(line.values.at(-1)!))
    })
    if (beat % 12 === 4) { cut = true; state(true); bubbles[1].style.opacity = '0'; pop(bubbles[0]) }
    if (beat % 12 === 10) { cut = false; state(false); bubbles[1].style.opacity = ''; pop(bubbles[1]) }
  }, 1000)
}
