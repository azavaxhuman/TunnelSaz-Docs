import type { Kit, Lab, LabCopy } from './scenes'
import type { Stage } from './stage'
import { glide } from '../motion/glide'

const still = matchMedia('(prefers-reduced-motion: reduce)').matches

function canDraw(): boolean {
  try {
    const probe = document.createElement('canvas')
    return !!(probe.getContext('webgl2') || probe.getContext('webgl'))
  } catch {
    return false
  }
}

async function mount(root: HTMLElement) {
  const host = root.querySelector<HTMLElement>('[data-stage]')!
  const fallback = root.querySelector<HTMLElement>('.lab-fallback')
  if (!canDraw()) {
    root.dataset.flat = ''
    if (fallback) fallback.hidden = false
    return
  }
  const [{ LABS }, { createStage }] = await Promise.all([import('./scenes'), import('./stage')])
  const copy: LabCopy = JSON.parse(root.querySelector('script[data-copy]')!.textContent!)
  const persian = document.documentElement.lang === 'fa'
  const digits = (n: number | string) => (persian ? String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]) : String(n))
  const box = root.querySelector<HTMLElement>('[data-say]')
  const clock = root.querySelector<HTMLElement>('[data-clock]')
  let stage: Stage | undefined
  let lab: Lab
  let said = ''

  const kit: Kit = {
    root, copy, still, digits,
    dir: getComputedStyle(root).direction === 'rtl' ? -1 : 1,
    fill: (text, n) => text.replace('{n}', digits(n)),
    say(key) {
      if (!box || said === key) return
      said = key
      const [title, text, cover = '', load = ''] = copy.say[key]
      box.querySelector('strong')!.textContent = title
      box.querySelector('p')!.textContent = text
      const inside = root.querySelector<HTMLElement>('[data-inside]')
      if (inside) {
        inside.querySelector('span')!.textContent = cover
        inside.querySelector('code')!.textContent = load
        inside.toggleAttribute('data-wrapped', !!cover)
      }
      if (!still) box.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.23,1,.32,1)' })
    },
    clock(text) {
      if (!clock) return
      clock.toggleAttribute('data-on', !!text)
      const time = clock.querySelector('time')!
      if (text && time.textContent !== text) time.textContent = text
    },
    button(act, text, icon, off = false) {
      const button = root.querySelector<HTMLButtonElement>(`[data-act="${act}"]`)
      if (!button) return
      button.querySelector('span')!.textContent = text
      button.dataset.icon = icon
      button.disabled = off
    },
    stage(options) {
      stage = createStage(host, { ...options, still, pick: (id) => lab.pick?.(id) })
      stage.canvas.tabIndex = 0
      stage.canvas.setAttribute('role', 'img')
      stage.canvas.setAttribute('aria-label', String(copy.label))
      return stage
    },
  }
  lab = LABS[root.dataset.lab!](kit)
  lab.first?.()
  stage!.refresh()
  root.dataset.ready = ''

  const press = (name: 'mode' | 'step', button: HTMLElement) => {
    root.querySelectorAll<HTMLElement>(`[data-${name}]`).forEach((one) => one.setAttribute('aria-pressed', String(one === button)))
    if (name === 'mode') lab.mode?.(button.dataset.mode!)
    else lab.step?.(Number(button.dataset.step))
  }
  let touched = false
  root.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>('button')
    if (!button || button.disabled) return
    touched = true
    if (button.dataset.mode) press('mode', button)
    else if (button.dataset.step) press('step', button)
    else if (button.dataset.act) lab.act?.(button.dataset.act)
    else if ('home' in button.dataset) stage!.home()
  })

  // Steps that play by themselves stop for good once someone picks one.
  const every = Number(root.dataset.play ?? 0)
  if (!every || still) return
  const steps = [...root.querySelectorAll<HTMLElement>('[data-step]')]
  let at = 0
  let seen = false
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !seen) press('step', steps[at])
    seen = entry.isIntersecting
    root.toggleAttribute('data-playing', seen && !touched)
  }, { threshold: 0.35 }).observe(root)
  steps.forEach((button) => button.addEventListener('animationend', (event) => {
    if (event.animationName !== 'ts-step-run' || touched || !seen) return
    at = (at + 1) % steps.length
    press('step', steps[at])
  }))
  root.addEventListener('click', () => { if (touched) root.removeAttribute('data-playing') })
}

const near = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue
    near.unobserve(entry.target)
    mount(entry.target as HTMLElement).catch((error) => {
      console.error(error)
      const flat = (entry.target as HTMLElement).querySelector<HTMLElement>('.lab-fallback')
      if (flat) flat.hidden = false
    })
  }
}, { rootMargin: '400px 0px' })
document.querySelectorAll<HTMLElement>('[data-lab]').forEach((root) => near.observe(root))
document.querySelectorAll<HTMLElement>('.lab-tabs, .lab-steps').forEach((row) => glide(row, '[aria-pressed="true"]', ['aria-pressed']))
