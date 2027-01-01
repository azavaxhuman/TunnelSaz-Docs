import { glide } from './glide'

const list = document.querySelector<HTMLElement>('.right-sidebar-panel starlight-toc nav > ul')
if (list) glide(list, 'a[aria-current="true"]', ['aria-current'], 'ts-toc-mark')

// The guide being read stays in sight in the menu.
const pane = document.querySelector<HTMLElement>('.sidebar-pane')
const row = pane?.querySelector<HTMLElement>('.ts-nav [aria-current="page"]')
if (pane && row) {
  requestAnimationFrame(() => {
    const at = row.getBoundingClientRect()
    const box = pane.getBoundingClientRect()
    if (at.top < box.top + 40 || at.bottom > box.bottom - 110) pane.scrollTop += at.top - box.top - box.height / 2.6
  })
}
