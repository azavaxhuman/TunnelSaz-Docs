import { createStage, type NodeKind, type Stage, type StageLink, type StageNode, type Trip } from './stage'

type Say = string[]
export interface LabCopy {
  ui: Record<string, string>
  nodes: Record<string, string>
  say: Record<string, Say>
  [key: string]: unknown
}
export interface Kit {
  root: HTMLElement
  copy: LabCopy
  dir: 1 | -1
  still: boolean
  digits: (n: number | string) => string
  fill: (text: string, n: number | string) => string
  say: (key: string) => void
  clock: (text: string) => void
  button: (act: string, text: string, icon: string, off?: boolean) => void
  stage: (options: { width: number; height?: number; yaw?: number; pitch?: number }) => Stage
}
export interface Lab {
  mode?: (id: string) => void
  step?: (index: number) => void
  act?: (id: string) => void
  pick?: (id: string) => void
  first?: () => void
}

type Placed = StageNode & ReturnType<Stage['addNode']>
const clockText = (seconds: number) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

/** Users keep arriving while `route` gives them a way. */
function traffic(stage: Stage, every: number, route: () => (Trip[] & { color?: 'ink' | 'busy' | 'brand'; lost?: () => void }) | null, speed = 3.4) {
  let wait = 0.4
  stage.tick((dt) => {
    wait -= dt
    if (wait > 0) return
    wait = every
    const trips = route()
    if (trips) stage.send(trips, { color: trips.color, speed, lost: trips.lost })
  })
}

function failover(kit: Kit): Lab {
  const { dir, copy, fill, digits, still } = kit
  const stage = kit.stage({ width: 10, height: 5.6, yaw: 0.16 * dir, pitch: 0.6 })
  const users = stage.addNode('crowd', [-4 * dir, 0, 0.2], copy.nodes.users)
  const iran = stage.addNode('main', [-1 * dir, 0, 0], copy.nodes.iran, ':18080')
  const exits = [stage.addNode('server', [3.4 * dir, 0, -2.1], copy.nodes.exitA), stage.addNode('server', [3.4 * dir, 0, 1.9], copy.nodes.exitB)]
  const entry = stage.addLink('entry', users, iran, { lift: 0.6 })
  const tunnels = exits.map((exit, i) => stage.addLink(String(i), iran, exit, { lift: i ? 0.7 : 1.7, bend: i ? 0.9 : -0.6, pipe: true, pick: true, tagAt: i ? 0.62 : 0.5 }))
  entry.tone('live')
  users.lit(true)
  iran.lit(true)

  // The numbers are the panel's defaults: a check every 5 s, 3 misses, 2 answers, 300 s before going back.
  const open = [true, true]
  const healthy = [true, true]
  const tries = [0, 0]
  let on = 0, spent = [0, 0], calmFor = 0
  const named = (i: number) => fill(copy.ui.tunnel, i + 1)

  function paint() {
    tunnels.forEach((tunnel, i) => {
      const counting = open[i] !== healthy[i]
      tunnel.tone(!open[i] ? 'down' : !healthy[i] ? 'busy' : i === on ? 'live' : 'idle')
      const state = counting ? fill(open[i] ? copy.ui.heal : copy.ui.miss, tries[i]) : !healthy[i] ? copy.ui.down : i === on ? copy.ui.current : copy.ui.ok
      tunnel.tag(`${named(i)}  ${state}`, !open[i] ? 'down' : i === on ? 'live' : '')
      exits[i].lit(i === on && open[i])
      kit.button(`cut-${i}`, fill(open[i] ? copy.ui.cut : copy.ui.fix, i + 1), open[i] ? 'unplug' : 'plug')
    })
  }
  function settle(key: string) { kit.say(key); paint() }
  function choose() {
    const best = healthy.indexOf(true)
    if (best < 0) return settle('none')
    if (!healthy[on]) { on = best; return settle(best ? 'moved' : 'spare') }
    settle(healthy[1 - on] ? (on ? 'heal' : 'calm') : on === 0 ? 'spare' : 'moved')
  }
  function flip(i: number) {
    open[i] = !open[i]
    tries[i] = 0
    spent[i] = 0
    calmFor = 0
    if (still) {
      healthy[i] = open[i]
      if (healthy[0]) on = 0
      return choose()
    }
    if (!open[i] && i === on) kit.say('miss')
    paint()
  }
  const PACE = 5
  stage.tick((dt) => {
    let clock = ''
    for (const i of [0, 1]) {
      if (open[i] === healthy[i]) continue
      spent[i] += dt * PACE
      const now = Math.min(open[i] ? 2 : 3, Math.floor(spent[i] / 5))
      clock = clockText(spent[i])
      if (now !== tries[i]) {
        tries[i] = now
        paint()
        if (now === (open[i] ? 2 : 3)) { healthy[i] = open[i]; choose() }
      }
    }
    if (on === 1 && healthy[0]) {
      calmFor += dt * 75
      clock = clockText(calmFor)
      if (calmFor >= 300) { on = 0; calmFor = 0; settle('back') }
    }
    kit.clock(clock && digits(clock))
  })
  traffic(stage, 0.75, () => {
    const lost = open[on] ? undefined : () => undefined
    return Object.assign([{ link: entry }, { link: tunnels[on], wrap: true }], { lost })
  })
  return {
    first: () => settle('calm'),
    act: (id) => flip(Number(id.at(-1))),
    pick: (id) => flip(Number(id)),
  }
}

function balance(kit: Kit): Lab {
  const { dir, copy, fill, digits } = kit
  const stage = kit.stage({ width: 9.8, height: 6.2, yaw: 0.14 * dir, pitch: 0.7 })
  const rows = [-2.3, 0, 2.3]
  const users = rows.map((z, i) => stage.addNode('user', [-4 * dir, 0, z * 0.85], fill(copy.ui.user, i + 1)))
  const iran = stage.addNode('main', [-0.9 * dir, 0, 0], copy.nodes.iran)
  const exits = rows.map((z, i) => stage.addNode('server', [3.4 * dir, 0, z], ''))
  const inlets = users.map((user, i) => stage.addLink(`in-${i}`, user, iran, { lift: 0.5 }))
  const tunnels = exits.map((exit, i) => stage.addLink(String(i), iran, exit, { lift: 0.7, bend: (i - 1) * 0.7, pipe: true, pick: true, tagAt: 0.62 }))
  const tints = ['ink', 'busy', 'brand'] as const
  const ms = [58, 42, 67]
  const open = [true, true, true]
  const home = [2, 0, 1]
  let mode = 'turn', next = 0, turn = 0
  ;[iran, ...users].forEach((node) => node.lit(true))
  inlets.forEach((link) => link.tone('live'))
  const up = () => open.flatMap((ok, i) => (ok ? [i] : []))
  const quickest = () => up().sort((a, b) => ms[a] - ms[b])[0]
  function paint() {
    tunnels.forEach((tunnel, i) => {
      const used = open[i] && (mode !== 'fast' || i === quickest())
      tunnel.tone(!open[i] ? 'down' : used ? 'live' : 'idle')
      tunnel.tag(`${fill(copy.ui.tunnel, i + 1)}  ${open[i] ? `\u2066${digits(ms[i])} ms\u2069` : copy.ui.down}`, !open[i] ? 'down' : used ? 'live' : '')
      exits[i].lit(used)
    })
    kit.button('cut-0', fill(open[0] ? copy.ui.cut : copy.ui.fix, 1), open[0] ? 'unplug' : 'plug')
    kit.button('cut-1', fill(open[1] ? copy.ui.cut : copy.ui.fix, 2), open[1] ? 'unplug' : 'plug')
  }
  function flip(i: number) {
    // One tunnel always stays, as in the panel nothing is spread when none is healthy.
    if (open[i] && up().length === 1) return
    open[i] = !open[i]
    kit.say(open.every(Boolean) ? mode : 'down')
    paint()
  }
  traffic(stage, 0.62, () => {
    const who = turn++ % 3
    const list = up()
    const to = mode === 'fast' ? quickest() : mode === 'sticky' ? (open[home[who]] ? home[who] : list[who % list.length]) : list[next++ % list.length]
    return Object.assign([{ link: inlets[who] }, { link: tunnels[to], wrap: true }], { color: tints[who] })
  }, 3.9)
  return {
    mode(id) { mode = id; next = 0; kit.say(open.every(Boolean) ? id : 'down'); paint() },
    act: (id) => flip(Number(id.at(-1))),
    pick: (id) => flip(Number(id)),
    first() { kit.say(mode); paint() },
  }
}

function chain(kit: Kit): Lab {
  const { dir, copy } = kit
  const stage = kit.stage({ width: 10.6, height: 5.2, yaw: 0.2 * dir, pitch: 0.5 })
  const users = stage.addNode('crowd', [-4.6 * dir, 0, 0.6], copy.nodes.users)
  const iran = stage.addNode('main', [-1.9 * dir, 0, 0.6], copy.nodes.iran, ':18080')
  const middle = stage.addNode('server', [1 * dir, 0, -2], copy.ui.middle, ':20000-29999')
  const exit = stage.addNode('server', [4 * dir, 0, 0.6], copy.ui.foreign, ':8080')
  const entry = stage.addLink('entry', users, iran, { lift: 0.5 })
  const direct = stage.addLink('direct', iran, exit, { lift: 0.5, bend: 0.9 })
  const hops = [stage.addLink('one', iran, middle, { lift: 0.8, pipe: true }), stage.addLink('two', middle, exit, { lift: 0.8, pipe: true })]
  entry.tone('live')
  ;[users, iran, exit].forEach((node) => node.lit(true))
  let mode = 'chain', count = 0
  function set(id: string) {
    mode = id
    const linked = id === 'chain'
    hops.forEach((hop) => { hop.show(linked); hop.tone(linked ? 'live' : 'idle') })
    middle.lit(linked)
    direct.tone(linked ? 'idle' : 'busy')
    kit.say(id)
  }
  traffic(stage, 0.85, () => (mode === 'chain'
    ? [{ link: entry }, { link: hops[0], wrap: true }, { link: hops[1], wrap: true }]
    : [{ link: entry }, { link: direct }]))
  // On the direct path every third parcel stays on the way.
  stage.tick((dt) => {
    if (mode !== 'direct') return
    count = (count + dt) % 3
    direct.tone(count > 2.1 ? 'down' : 'busy')
  })
  return { mode: set, first: () => set('chain') }
}

function finder(kit: Kit): Lab {
  const { dir, copy, fill, digits, still } = kit
  const stage = kit.stage({ width: 8.8, height: 5.9, yaw: 0.12 * dir, pitch: 0.58 })
  const iran = stage.addNode('main', [-3.3 * dir, 0, 0], copy.nodes.iran)
  const exit = stage.addNode('server', [3.3 * dir, 0, 0], copy.ui.foreign)
  const ways = [['Rathole / tcp', 94], ['Xray / reality', 88], ['GOST / ws', 81], ['Hysteria 2', 0]] as const
  const links = ways.map(([, score], i) => stage.addLink(ways[i][0], iran, exit, { lift: [3, 1.5, 0.3, 0.1][i], bend: [-3.4, -0.9, 1.9, 5][i], tagAt: 0.5, pipe: score === 94 }))
  let left = 0
  iran.lit(true)
  function idle() {
    links.forEach((link, i) => { link.tone('idle'); link.tag(ways[i][0]) })
    exit.lit(false)
  }
  function finish() {
    links.forEach((link, i) => {
      const score = ways[i][1]
      link.tone(!score ? 'down' : i ? 'idle' : 'live')
      link.tag(`${ways[i][0]}  ${score ? fill(copy.score as string, digits(score)) : copy.closed}`, !score ? 'down' : i ? '' : 'live')
    })
    exit.lit(true)
    kit.say('done')
    kit.button('run', copy.again as string, 'replay')
  }
  function run() {
    if (still) return finish()
    left = 4.2
    idle()
    links.forEach((link) => link.tone('busy'))
    kit.say('run')
    kit.button('run', copy.start as string, 'play', true)
  }
  let wait = 0, nth = 0
  stage.tick((dt) => {
    wait -= dt
    if (left > 0) {
      left -= dt
      if (left < 1.9) links[3].tone('down')
      if (left <= 0) return finish()
      if (wait <= 0) { wait = 0.24; const i = nth++ % 4; stage.send([{ link: links[i] }], { speed: 4.6 - i * 0.5 }) }
    } else if (exitLit() && wait <= 0) { wait = 0.9; stage.send([{ link: links[0], wrap: true }]) }
  })
  const exitLit = () => links[0].current === 'live'
  return { act: run, first() { idle(); kit.say('idle'); kit.button('run', copy.start as string, 'play') } }
}

function forward(kit: Kit): Lab {
  const { dir, copy } = kit
  const stage = kit.stage({ width: 9.6, height: 4, yaw: 0.2 * dir, pitch: 0.44 })
  const user = stage.addNode('user', [-4 * dir, 0, 0.2], copy.nodes.users)
  const iran = stage.addNode('main', [-0.7 * dir, 0, 0], copy.nodes.iran, ':18080')
  const exit = stage.addNode('server', [3.4 * dir, 0, 0], copy.ui.foreign, 'IP_KHAREJ:8080')
  const entry = stage.addLink('entry', user, iran, { lift: 0.5 })
  const plain = stage.addLink('plain', iran, exit, { lift: 0.7 })
  const tunnel = stage.addLink('tunnel', iran, exit, { lift: 0.7, pipe: true })
  let mode = 'forward'
  ;[user, iran, exit].forEach((node) => node.lit(true))
  entry.tone('live')
  function set(id: string) {
    mode = id
    plain.tone('live')
    tunnel.tone('live')
    plain.show(id === 'forward')
    tunnel.show(id === 'tunnel')
    kit.say(id)
  }
  traffic(stage, 1.15, () => [{ link: entry }, mode === 'tunnel' ? { link: tunnel, wrap: true } : { link: plain }], 2.7)
  return { mode: set, first: () => set('forward') }
}

/** The reverse tunnel of «what is a tunnel»: one parcel, one leg at a time. */
function tunnel(kit: Kit): Lab {
  const { dir, copy, still } = kit
  const stage = kit.stage({ width: 11.4, height: 4, yaw: 0.24 * dir, pitch: 0.42 })
  const kinds: NodeKind[] = ['user', 'main', 'server', 'app']
  const nodes = kinds.map((kind, i) => stage.addNode(kind, [(-4.8 + i * 3.2) * dir, 0, 0], copy.nodes[i]) as Placed)
  const [a, b, c] = [0, 1, 2].map((i) => stage.addLink(String(i), nodes[i], nodes[i + 1], { lift: 0.55, pipe: i === 1 }))
  let drop: (() => void) | undefined
  let mode = 'tunnel', at = 0
  const legs: { trips: Trip[]; lit: number[] }[] = [
    { trips: [{ link: b, back: true }], lit: [1, 2] },
    { trips: [{ link: a }], lit: [0, 1] },
    { trips: [{ link: b, wrap: true }], lit: [1, 2] },
    { trips: [{ link: c }], lit: [2, 3] },
    { trips: [{ link: c, back: true }, { link: b, back: true, wrap: true }, { link: a, back: true }], lit: [0, 1, 2, 3] },
  ]
  function play() {
    drop?.()
    const direct = mode === 'direct'
    const { trips, lit } = legs[at]
    const used = new Set<StageLink>(trips.map((trip) => trip.link))
    a.tone(direct ? 'down' : used.has(a) ? 'live' : 'idle')
    b.tone(direct ? 'idle' : 'live')
    c.tone(!direct && used.has(c) ? 'live' : 'idle')
    nodes.forEach((node, i) => { node.lit(!direct && lit.includes(i)); node.fail(direct && i === 0) })
    drop = direct ? stage.send([{ link: a }], { speed: 2 }) : stage.send(trips, { speed: 2.3, hold: true })
    kit.say(direct ? 'direct' : String(at))
  }
  let idle = 0
  stage.tick((dt) => {
    // Now and then the parcel sets off again, so the step can be seen more than once.
    if (still) return
    idle += dt
    if (idle > 4.6) { idle = 0; play() }
  })
  const go = () => { idle = 0; play() }
  return {
    mode(id) { mode = id; kit.root.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((b) => (b.disabled = id === 'direct')); go() },
    step(i) { at = i; go() },
    act: go,
    first: go,
  }
}

/** The four steps of the home page: a server, more servers, the finder, and users who never notice a cut. */
function journey(kit: Kit): Lab {
  const { dir, copy } = kit
  const stage = kit.stage({ width: 10, height: 5.9, yaw: 0.2 * dir, pitch: 0.5 })
  const users = stage.addNode('crowd', [-4 * dir, 0, 0.2], copy.nodes.users)
  const iran = stage.addNode('main', [-0.9 * dir, 0, 0], copy.nodes.iran, '')
  const exits = [stage.addNode('server', [3.3 * dir, 0, -2.1], copy.nodes.exitA), stage.addNode('server', [3.3 * dir, 0, 1.9], copy.nodes.exitB)]
  const entry = stage.addLink('entry', users, iran, { lift: 0.6 })
  const links = exits.map((exit, i) => stage.addLink(String(i), iran, exit, { lift: 1.1, bend: i ? 0.3 : -0.3, pipe: true }))
  let step = 0, time = 0
  function set(i: number, now = false) {
    step = i
    time = 0
    users.show(i === 3, now)
    entry.show(i === 3, now)
    entry.tone('live')
    users.lit(true)
    iran.lit(true)
    exits.forEach((exit) => { exit.show(i > 0, now); exit.lit(i > 2) })
    links.forEach((link) => { link.show(i > 0, now); link.tag('') })
    links.forEach((link, n) => link.tone(i === 2 ? 'busy' : i === 3 ? (n ? 'idle' : 'live') : 'idle'))
    stage.turn([0.42, 0.1, -0.12, 0.2][i] * dir, [0.34, 0.5, 0.62, 0.5][i], [0.6, 0.9, 0.92, 1][i])
  }
  let wait = 0, n = 0
  stage.tick((dt) => {
    time += dt
    wait -= dt
    const cut = step === 3 && time % 7 > 3.2
    if (step === 2 && time > 2 && links[0].current === 'busy') { links[0].tone('live'); links[1].tone('idle'); exits[0].lit(true) }
    if (step === 3) {
      links[0].tone(cut ? 'down' : 'live')
      links[1].tone(cut ? 'live' : 'idle')
      exits[0].lit(!cut)
      exits[1].lit(cut)
    }
    if (wait > 0) return
    wait = step === 2 ? 0.45 : 0.75
    if (step === 2) stage.send([{ link: links[time > 2 ? 0 : n++ % 2], wrap: time > 2 }])
    if (step === 3 && time > 0.8) stage.send([{ link: entry }, { link: links[cut ? 1 : 0], wrap: true }])
  })
  return { step: (i) => set(i), first: () => set(0, true) }
}

export const LABS: Record<string, (kit: Kit) => Lab> = { failover, balance, chain, finder, forward, tunnel, journey }
export { createStage }
