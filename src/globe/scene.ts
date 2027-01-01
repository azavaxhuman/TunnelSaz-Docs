import { createGlobe, type Arc, type ArcKind, type Globe, type Place, type SceneState } from './engine'
import type { Mode } from './look'

const ENTRY = '--globe-entry'
const EXIT = '--globe-exit'

const iran: Place = { id: 'iran', lat: 35.7, lon: 51.4, color: ENTRY }
const finland: Place = { id: 'finland', lat: 60.2, lon: 24.9, color: EXIT }
const germany: Place = { id: 'germany', lat: 50.1, lon: 8.7, color: EXIT }
const netherlands: Place = { id: 'netherlands', lat: 52.4, lon: 4.9, color: EXIT }
const turkey: Place = { id: 'turkey', lat: 41, lon: 29, color: EXIT }

function arc(id: string, to: Place, kind: ArcKind = 'live'): Arc {
  return { id, from: iran, to, kind }
}

const calm: SceneState = { places: [iran, finland, germany], arcs: [arc('a', finland), arc('b', germany)], facing: [30, 40], frame: 1.3 }

export const LOOP: SceneState[] = [
  calm,
  {
    places: [iran, finland, germany],
    arcs: [arc('a', finland, 'down'), arc('b', germany)],
    facing: [31, 37],
    frame: 1.28,
  },
  {
    places: [iran, finland, germany, turkey],
    arcs: [arc('a', finland, 'idle'), arc('b', germany), arc('c', turkey, 'idle')],
    facing: [29, 36],
    frame: 1.32,
    beats: [{ at: 1500, arcs: [arc('a', finland), arc('b', germany), arc('c', turkey)] }],
  },
  {
    places: [iran, finland, germany, netherlands, turkey],
    arcs: [arc('a', finland), arc('b', germany), arc('c', netherlands), arc('d', turkey)],
    facing: [28, 32],
    frame: 1.42,
  },
]

export function showGlobe(host: HTMLElement, mode: Mode, frozen = false, state: SceneState = calm): Globe {
  const globe = createGlobe(host, { state, mode, frozen })
  globe.start()
  return globe
}
