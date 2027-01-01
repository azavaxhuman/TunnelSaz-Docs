import {
  AdditiveBlending, BoxGeometry, CanvasTexture, Color, DirectionalLight, DoubleSide, Group, HemisphereLight,
  Mesh, MeshBasicMaterial, MeshStandardMaterial, NormalBlending, PerspectiveCamera, PlaneGeometry, QuadraticBezierCurve3,
  Raycaster, Scene, ShaderMaterial, SphereGeometry, TubeGeometry, Vector2, Vector3, WebGLRenderer,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export type NodeKind = 'server' | 'main' | 'user' | 'crowd' | 'app'
export type Tone = 'live' | 'idle' | 'down' | 'busy'
type Role = 'body' | 'edge' | 'panel' | 'brand' | 'down' | 'idle' | 'busy' | 'ink' | 'led'
type P3 = [number, number, number]

const ROLES: Role[] = ['body', 'edge', 'panel', 'brand', 'down', 'idle', 'busy', 'ink', 'led']
const TONE: Record<Tone, Role> = { live: 'brand', idle: 'idle', down: 'down', busy: 'busy' }
const HEIGHT: Record<NodeKind, number> = { server: 1.24, main: 1.62, user: 0.95, crowd: 0.95, app: 1.3 }

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const easeOut = (x: number) => 1 - Math.pow(1 - x, 4)

export interface StageNode {
  show(on: boolean, now?: boolean): void
  lit(on: boolean): void
  fail(on: boolean): void
  tag(name: string, note?: string): void
}

export interface StageLink {
  id: string
  tone(tone: Tone): void
  show(on: boolean, now?: boolean): void
  tag(text: string, tone?: Tone | ''): void
  current: Tone
}

export interface Trip {
  link: StageLink
  back?: boolean
  wrap?: boolean
}

export interface StageOptions {
  width: number
  height?: number
  yaw?: number
  pitch?: number
  still: boolean
  pick?: (id: string) => void
}

export type Stage = ReturnType<typeof createStage>

const LINK_VERTEX = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }'
const LINK_FRAGMENT = `
uniform vec3 color; uniform vec3 ink;
uniform float grow, dashed, broken, flow, alpha, time, len, hover;
varying vec2 vUv;
void main() {
  float u = vUv.x;
  if (u > grow) discard;
  float a = alpha;
  float dash = smoothstep(.42, .5, abs(fract(u * len * 1.7 - time * flow * .9) - .5) * 2.0);
  a *= mix(1.0, dash, dashed);
  a *= mix(1.0, smoothstep(.05, .09, abs(u - .5)), broken);
  float wave = pow(fract(time * .45 * flow - u * len * .16), 9.0) * flow * (1.0 - dashed);
  gl_FragColor = vec4(mix(color, ink, clamp(wave * .8 + hover * .35, 0.0, 1.0)), a);
  #include <colorspace_fragment>
}`
const PIPE_FRAGMENT = `
uniform vec3 color; uniform float grow, alpha;
varying vec2 vUv; varying vec3 vN; varying vec3 vE;
void main() {
  if (vUv.x > grow) discard;
  float rim = pow(1.0 - abs(dot(normalize(vN), normalize(vE))), 1.6);
  float ends = smoothstep(0.0, .12, vUv.x) * smoothstep(0.0, .12, 1.0 - vUv.x);
  gl_FragColor = vec4(color, (rim * .5 + .05) * alpha * ends);
  #include <colorspace_fragment>
}`
const PIPE_VERTEX = `
varying vec2 vUv; varying vec3 vN; varying vec3 vE;
void main() { vUv = uv; vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vE = -p.xyz; gl_Position = projectionMatrix * p; }`
const FLOOR_FRAGMENT = `
uniform vec3 color; uniform float alpha; varying vec2 vUv;
void main() {
  vec2 p = (vUv - .5) * 26.0;
  vec2 g = abs(fract(p - .5) - .5) / fwidth(p);
  float line = 1.0 - min(min(g.x, g.y), 1.0);
  float fade = 1.0 - smoothstep(.12, .46, length((vUv - .5) * vec2(1.0, 1.5)));
  gl_FragColor = vec4(color, line * fade * alpha);
  #include <colorspace_fragment>
}`

/** A small world of servers, devices and tunnels. The scenes in scenes.ts tell it what to do. */
export function createStage(host: HTMLElement, options: StageOptions) {
  const { still, width, height = 4.6 } = options
  const scene = new Scene()
  const camera = new PerspectiveCamera(30, 1, 0.1, 100)
  const renderer = new WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  const canvas = renderer.domElement
  const names = document.createElement('div')
  names.className = 'lab-names'
  names.setAttribute('aria-hidden', 'true')
  host.append(canvas, names)

  const colors = Object.fromEntries(ROLES.map((role) => [role, new Color()])) as Record<Role, Color>
  const probe = document.createElement('i')
  probe.hidden = true
  host.append(probe)
  let light = false
  const repaints: (() => void)[] = []
  function readColors() {
    light = document.documentElement.dataset.theme === 'light'
    for (const role of ROLES) {
      probe.style.color = `var(--lab-${role})`
      colors[role].set(getComputedStyle(probe).color)
    }
    repaints.forEach((run) => run())
    wake()
  }

  const sky = new HemisphereLight(0xffffff, 0x223344, 1.5)
  const sun = new DirectionalLight(0xffffff, 2.2)
  sun.position.set(-3, 7, 6)
  const rim = new DirectionalLight(0x0edb7b, 1.6)
  rim.position.set(4, 3, -6)
  scene.add(sky, sun, rim)
  repaints.push(() => {
    sky.intensity = light ? 2.4 : 1.5
    sky.groundColor.set(light ? 0xc9d6d0 : 0x182530)
    sun.intensity = light ? 1.7 : 2.2
    rim.intensity = light ? 0.4 : 1.8
  })

  const solid = (role: Role, roughness = 0.5, metalness = 0.15) => {
    const material = new MeshStandardMaterial({ roughness, metalness })
    repaints.push(() => material.color.copy(colors[role]))
    return material
  }
  const body = solid('body')
  const edge = solid('edge', 0.4)
  const panel = solid('panel', 0.7, 0)

  const floorMaterial = new ShaderMaterial({
    uniforms: { color: { value: colors.edge }, alpha: { value: 0.5 } },
    vertexShader: LINK_VERTEX, fragmentShader: FLOOR_FRAGMENT, transparent: true, depthWrite: false,
  })
  repaints.push(() => (floorMaterial.uniforms.alpha.value = light ? 0.38 : 0.2))
  const floor = new Mesh(new PlaneGeometry(26, 26), floorMaterial)
  floor.rotation.x = -Math.PI / 2
  floor.position.y = -0.01
  scene.add(floor)

  const spot = document.createElement('canvas')
  spot.width = spot.height = 128
  const ink = spot.getContext('2d')!
  const fall = ink.createRadialGradient(64, 64, 4, 64, 64, 64)
  fall.addColorStop(0, 'rgba(255,255,255,1)')
  fall.addColorStop(0.45, 'rgba(255,255,255,.42)')
  fall.addColorStop(1, 'rgba(255,255,255,0)')
  ink.fillStyle = fall
  ink.fillRect(0, 0, 128, 128)
  const spotMap = new CanvasTexture(spot)
  const flat = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2)

  interface Live { step(dt: number, time: number): boolean }
  const live = new Set<Live>()
  const labels: { el: HTMLElement; at: () => Vector3; shown: () => number }[] = []
  const targets: { mesh: Mesh; id: string; hover: (on: boolean) => void }[] = []

  function label(className: string, at: () => Vector3, shown: () => number) {
    const el = document.createElement('div')
    el.className = className
    names.append(el)
    labels.push({ el, at, shown })
    return el
  }

  function rack(slabs: number, w: number, group: Group, leds: MeshBasicMaterial[]) {
    const h = 0.36
    group.add(new Mesh(new RoundedBoxGeometry(w + 0.16, 0.09, w + 0.02, 3, 0.04), edge).translateY(0.045))
    for (let i = 0; i < slabs; i++) {
      const y = 0.12 + h / 2 + i * (h + 0.04)
      const slab = new Mesh(new RoundedBoxGeometry(w, h, w * 0.88, 4, 0.06), body)
      slab.position.y = y
      group.add(slab)
      const front = w * 0.44 + 0.001
      const vent = new Mesh(new BoxGeometry(w * 0.44, 0.13, 0.012), panel)
      vent.position.set(w * 0.16, y, front)
      group.add(vent)
      for (let n = 0; n < 5; n++) {
        const slat = new Mesh(new BoxGeometry(0.018, 0.13, 0.02), edge)
        slat.position.set(w * 0.16 - w * 0.17 + n * w * 0.085, y, front)
        group.add(slat)
      }
      for (let n = 0; n < 2; n++) {
        const led = new MeshBasicMaterial()
        const dot = new Mesh(new SphereGeometry(0.034, 12, 10), led)
        dot.position.set(-w * 0.36 + n * 0.12, y, front + 0.005)
        group.add(dot)
        leds.push(led)
      }
    }
  }

  function laptop(group: Group, screens: MeshBasicMaterial[], x: number, z: number, size: number, turn: number) {
    const one = new Group()
    one.add(new Mesh(new RoundedBoxGeometry(0.86, 0.05, 0.56, 3, 0.02), body).translateY(0.03))
    const lid = new Group()
    lid.add(new Mesh(new RoundedBoxGeometry(0.86, 0.56, 0.04, 3, 0.02), body).translateY(0.28))
    const glass = new MeshBasicMaterial()
    lid.add(new Mesh(new PlaneGeometry(0.76, 0.46), glass).translateY(0.29).translateZ(0.022))
    screens.push(glass)
    lid.position.set(0, 0.05, -0.27)
    lid.rotation.x = -0.24
    one.add(lid)
    one.position.set(x, 0, z)
    one.rotation.y = turn
    one.scale.setScalar(size)
    group.add(one)
  }

  function addNode(kind: NodeKind, at: P3, name: string, note = ''): StageNode & { top: Vector3; anchor: Vector3 } {
    const group = new Group()
    const leds: MeshBasicMaterial[] = []
    const screens: MeshBasicMaterial[] = []
    let spinner: Mesh | null = null
    if (kind === 'server') rack(2, 1.1, group, leds)
    if (kind === 'main') rack(3, 1.24, group, leds)
    if (kind === 'user') laptop(group, screens, 0, 0, 1, 0.25)
    if (kind === 'crowd') {
      laptop(group, screens, 0.1, 0.62, 0.95, 0.3)
      laptop(group, screens, -0.55, -0.35, 0.82, 0.12)
      laptop(group, screens, 0.55, -0.62, 0.82, 0.42)
    }
    if (kind === 'app') {
      group.add(new Mesh(new RoundedBoxGeometry(1.15, 0.09, 1.0, 3, 0.04), edge).translateY(0.045))
      spinner = new Mesh(new RoundedBoxGeometry(0.62, 0.62, 0.62, 4, 0.1), body)
      spinner.position.y = 0.68
      const face = new MeshBasicMaterial()
      for (let side = 0; side < 4; side++) {
        const plate = new Mesh(new RoundedBoxGeometry(0.3, 0.3, 0.02, 2, 0.01), face)
        plate.position.set(Math.sin((side * Math.PI) / 2) * 0.312, 0, Math.cos((side * Math.PI) / 2) * 0.312)
        plate.rotation.y = (side * Math.PI) / 2
        spinner.add(plate)
      }
      screens.push(face)
      group.add(spinner)
    }
    const shade = new MeshBasicMaterial({ map: spotMap, transparent: true, depthWrite: false })
    const shadow = new Mesh(flat, shade)
    shadow.scale.setScalar(kind === 'crowd' ? 3.4 : 2.9)
    const glow = new MeshBasicMaterial({ map: spotMap, transparent: true, depthWrite: false, opacity: 0 })
    const halo = new Mesh(flat, glow)
    halo.scale.setScalar(kind === 'crowd' ? 4.4 : 3.8)
    halo.position.y = 0.004
    group.add(shadow, halo)
    group.position.set(...at)
    scene.add(group)

    let want = 1, have = still ? 1 : 0, on = 0, wantLit = 0, bad = false
    const top = new Vector3(at[0], HEIGHT[kind] + 0.34, at[2])
    const anchor = new Vector3(at[0], kind === 'main' ? 0.95 : kind === 'server' ? 0.72 : kind === 'app' ? 0.68 : 0.45, at[2])
    const el = label('lab-name', () => top, () => have)
    const strong = document.createElement('strong')
    const small = document.createElement('small')
    small.dir = 'ltr'
    el.append(strong, small)
    function tag(text: string, detail = '') {
      strong.textContent = text
      el.hidden = !text
      small.textContent = detail
      small.hidden = !detail
    }
    tag(name, note)

    const paint = () => {
      const tone = bad ? colors.down : colors.brand
      shade.color.set(light ? 0x5a6b63 : 0x000000)
      shade.opacity = light ? 0.32 : 0.5
      glow.color.copy(tone)
      glow.blending = light ? NormalBlending : AdditiveBlending
      glow.opacity = on * (light ? 0.26 : 0.17)
      leds.forEach((led, i) => led.color.copy(colors.led).lerp(tone, i % 2 && !bad ? on * 0.55 : bad ? 1 : on))
      screens.forEach((glass) => glass.color.copy(colors.panel).lerp(tone, bad ? 0.9 : 0.25 + on * 0.6))
      const e = easeOut(clamp(have))
      group.scale.setScalar(Math.max(0.001, 0.82 + 0.18 * e))
      group.position.y = (1 - e) * -0.35
      group.visible = have > 0.01
    }
    repaints.push(paint)
    live.add({
      step(dt, time) {
        const before = have + on * 10
        have = still ? want : clamp(have + Math.sign(want - have) * dt * 2.4)
        on += (wantLit - on) * (still ? 1 : 1 - Math.exp(-dt * 7))
        if (Math.abs(wantLit - on) < 0.002) on = wantLit
        if (Math.abs(before - have - on * 10) > 1e-4) paint()
        if (still) return false
        if (spinner) {
          spinner.rotation.y = time * 0.5
          spinner.position.y = 0.68 + Math.sin(time * 1.3) * 0.035
        }
        leds.forEach((led, i) => {
          if (i % 2) led.color.copy(colors.led).lerp(bad ? colors.down : colors.brand, on * (Math.sin(time * (5 + i * 1.7) + i * 2.1 + at[2]) > 0.1 ? 0.9 : 0.25))
        })
        return true
      },
    })
    return {
      top, anchor, tag,
      show(state, now = false) { want = state ? 1 : 0; if (now) { have = want; paint() } wake() },
      lit(state) { wantLit = state ? 1 : 0; wake() },
      fail(state) { bad = state; el.toggleAttribute('data-down', state); paint(); wake() },
    }
  }

  function addLink(id: string, from: { anchor: Vector3 }, to: { anchor: Vector3 }, setup: { lift?: number; bend?: number; pipe?: boolean; pick?: boolean; tagAt?: number } = {}): StageLink & { curve: QuadraticBezierCurve3 } {
    const { lift = 0.9, bend = 0, pipe = false, pick = false, tagAt = 0.5 } = setup
    const mid = from.anchor.clone().add(to.anchor).multiplyScalar(0.5).add(new Vector3(0, lift, bend))
    const curve = new QuadraticBezierCurve3(from.anchor, mid, to.anchor)
    const len = curve.getLength()
    const color = new Color()
    const uniforms = {
      color: { value: color }, ink: { value: colors.ink }, grow: { value: still ? 1 : 0 }, dashed: { value: 0 }, broken: { value: 0 },
      flow: { value: 0 }, alpha: { value: 1 }, time: { value: 0 }, len: { value: len }, hover: { value: 0 },
    }
    const tube = new Mesh(
      new TubeGeometry(curve, 72, 0.034, 10),
      new ShaderMaterial({ uniforms, vertexShader: LINK_VERTEX, fragmentShader: LINK_FRAGMENT, transparent: true }),
    )
    scene.add(tube)
    let sleeve: ShaderMaterial | null = null
    if (pipe) {
      sleeve = new ShaderMaterial({
        uniforms: { color: { value: color }, grow: uniforms.grow, alpha: { value: 1 } },
        vertexShader: PIPE_VERTEX, fragmentShader: PIPE_FRAGMENT, transparent: true, depthWrite: false, side: DoubleSide,
      })
      scene.add(new Mesh(new TubeGeometry(curve, 72, 0.21, 24), sleeve))
    }
    const place = curve.getPoint(tagAt).add(new Vector3(0, 0.36, 0))
    let tagged = false
    const el = label('lab-tag', () => place, () => (tagged ? clamp(uniforms.grow.value * 2 - 1) : 0))
    let kind: Tone = 'idle', want = 1, shown = 1, over = 0
    const aim = { dashed: 0, broken: 0, flow: 0, alpha: 1 }
    function setTone(tone: Tone) {
      kind = tone
      self.current = tone
      aim.dashed = tone === 'live' ? 0 : 1
      aim.broken = tone === 'down' ? 1 : 0
      aim.flow = tone === 'live' ? 1 : tone === 'busy' ? 1.6 : 0
      aim.alpha = tone === 'idle' ? 0.75 : 1
      wake()
    }
    if (pick) {
      const mesh = new Mesh(new TubeGeometry(curve, 24, 0.3, 6), new MeshBasicMaterial({ visible: false }))
      scene.add(mesh)
      targets.push({ mesh, id, hover: (state) => { over = state ? 1 : 0; wake() } })
    }
    repaints.push(() => color.copy(colors[TONE[kind]]))
    live.add({
      step(dt, time) {
        const k = still ? 1 : 1 - Math.exp(-dt * 9)
        color.lerp(colors[TONE[kind]], k)
        for (const key of ['dashed', 'broken', 'flow', 'alpha'] as const) uniforms[key].value += (aim[key] - uniforms[key].value) * k
        uniforms.hover.value += (over - uniforms.hover.value) * k
        shown = still ? want : clamp(shown + Math.sign(want - shown) * dt * 1.5)
        uniforms.grow.value = want ? easeOut(shown) : shown
        uniforms.time.value = still ? 0.3 : time
        return !still
      },
    })
    const self: StageLink & { curve: QuadraticBezierCurve3 } = {
      id, curve, current: 'idle',
      tone: setTone,
      show(state, now = false) { want = state ? 1 : 0; if (now) shown = want; else if (state && !still) shown = Math.min(shown, 0.999); wake() },
      tag(text, tone = '') {
        tagged = !!text
        if (el.textContent !== text) {
          el.textContent = text
          if (!still) el.animate?.([{ opacity: 0.2 }, { opacity: 1 }], { duration: 220, easing: 'cubic-bezier(.23,1,.32,1)' })
        }
        el.dataset.tone = tone
        wake()
      },
    }
    if (!still) shown = 0
    setTone('idle')
    return self
  }

  const parcel = new RoundedBoxGeometry(0.2, 0.2, 0.2, 3, 0.045)
  const cover = new RoundedBoxGeometry(0.42, 0.34, 0.34, 4, 0.08)
  const trips = new Set<Live>()
  /** Sends a parcel over the links in turn. `wrap` puts it in an outer cover while it is on that link. */
  function send(route: Trip[], setup: { color?: Role; speed?: number; hold?: boolean; done?: () => void; lost?: () => void } = {}) {
    const { color = 'ink', speed = 3.4, hold = false, done, lost } = setup
    if (still && !hold) { done?.(); return () => undefined }
    const box = new Group()
    const inner = new MeshBasicMaterial({ transparent: true })
    inner.color.copy(colors[color])
    const outer = new MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    outer.color.copy(colors.brand)
    box.add(new Mesh(parcel, inner), new Mesh(cover, outer))
    scene.add(box)
    let leg = 0, at = still ? 0.5 : 0, fade = 0, over = false
    const trip: Live = {
      step(dt, time) {
        const part = route[leg] as Trip & { link: { curve: QuadraticBezierCurve3 } }
        if (over) {
          fade += dt * 3
          inner.opacity = 1 - fade
          outer.opacity = Math.min(outer.opacity, 1 - fade)
          box.position.y -= dt * 0.6
          if (fade >= 1) end()
          return true
        }
        if (!still) at += (dt * speed) / part.link.curve.getLength()
        if (part.link.current === 'down' && at > 0.44) { over = true; inner.color.copy(colors.down); lost?.(); return true }
        if (at >= 1) {
          if (leg === route.length - 1) {
            if (hold) at = 1
            else { end(); done?.(); return true }
          } else { leg++; at = 0 }
        }
        const now = route[leg] as Trip & { link: { curve: QuadraticBezierCurve3 } }
        const u = clamp(at)
        now.link.curve.getPoint(now.back ? 1 - u : u, box.position)
        box.rotation.y = time * 1.4
        const edgeIn = Math.min(1, u * 7, (1 - u) * 7)
        outer.opacity = now.wrap ? 0.42 * edgeIn : 0
        box.children[1].scale.setScalar(now.wrap ? 0.6 + 0.4 * edgeIn : 0.01)
        const first = leg === 0 ? clamp(at * 8) : 1
        box.scale.setScalar(still ? 1 : 0.4 + 0.6 * first)
        return !still
      },
    }
    function end() { scene.remove(box); inner.dispose(); outer.dispose(); trips.delete(trip) }
    trips.add(trip)
    wake()
    return end
  }

  // The view: dragged by hand, it keeps to a range where every label can be read.
  const rest = { yaw: options.yaw ?? 0, pitch: options.pitch ?? 0.5 }
  const view = { yaw: rest.yaw - (still ? 0 : 0.35), pitch: rest.pitch + (still ? 0 : 0.18) }
  const aim = { ...rest }
  const zoom = { now: 1, want: 1 }
  let hand: { x: number; y: number; yaw: number; pitch: number; moved: boolean } | null = null
  let far = 12
  const center = new Vector3(0, 0.72, 0.25)
  function settle(dt: number, time: number) {
    const k = still ? 1 : 1 - Math.exp(-dt * 6)
    const sway = still || hand ? 0 : Math.sin(time * 0.35) * 0.035
    view.yaw += (aim.yaw + sway - view.yaw) * k
    view.pitch += (aim.pitch - view.pitch) * k
    zoom.now += (zoom.want - zoom.now) * (still ? 1 : 1 - Math.exp(-dt * 3.5))
    camera.position.set(Math.sin(view.yaw) * Math.cos(view.pitch), Math.sin(view.pitch), Math.cos(view.yaw) * Math.cos(view.pitch)).multiplyScalar(far * zoom.now).add(center)
    camera.lookAt(center)
  }
  function fit() {
    const w = host.clientWidth, h = host.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    const tan = Math.tan((camera.fov * Math.PI) / 360)
    far = Math.max(width / 2 / (tan * camera.aspect), height / 2 / tan) + 0.6
    camera.updateProjectionMatrix()
    wake()
  }

  const ray = new Raycaster()
  let hovered: (typeof targets)[number] | null = null
  function under(event: PointerEvent) {
    const r = canvas.getBoundingClientRect()
    ray.setFromCamera(new Vector2(((event.clientX - r.left) / r.width) * 2 - 1, -((event.clientY - r.top) / r.height) * 2 + 1), camera)
    const hit = ray.intersectObjects(targets.map((t) => t.mesh))[0]
    return targets.find((t) => t.mesh === hit?.object) ?? null
  }
  canvas.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button) return
    hand = { x: event.clientX, y: event.clientY, yaw: aim.yaw, pitch: aim.pitch, moved: false }
    canvas.setPointerCapture(event.pointerId)
  })
  canvas.addEventListener('pointermove', (event) => {
    if (!hand) {
      const next = targets.length ? under(event) : null
      if (next !== hovered) {
        hovered?.hover(false)
        next?.hover(true)
        hovered = next
        canvas.style.cursor = next ? 'pointer' : ''
      }
      return
    }
    if (Math.hypot(event.clientX - hand.x, event.clientY - hand.y) > 5) { hand.moved = true; host.dataset.moved = '' }
    if (!hand.moved) return
    aim.yaw = clamp(hand.yaw - (event.clientX - hand.x) * 0.007, -0.95, 0.95)
    aim.pitch = clamp(hand.pitch + (event.clientY - hand.y) * 0.005, 0.16, 1.15)
    wake()
  })
  canvas.addEventListener('pointerup', (event) => {
    const click = hand && !hand.moved
    hand = null
    const hit = click && under(event)
    if (hit) options.pick?.(hit.id)
  })
  for (const type of ['pointercancel', 'lostpointercapture'] as const) canvas.addEventListener(type, () => { hand = null })
  canvas.addEventListener('pointerleave', () => { hovered?.hover(false); hovered = null })
  canvas.addEventListener('keydown', (event) => {
    const move: Record<string, [number, number]> = { ArrowRight: [0.14, 0], ArrowLeft: [-0.14, 0], ArrowUp: [0, 0.1], ArrowDown: [0, -0.1] }
    const by = move[event.key]
    if (!by) return
    event.preventDefault()
    aim.yaw = clamp(aim.yaw + by[0], -0.95, 0.95)
    aim.pitch = clamp(aim.pitch + by[1], 0.16, 1.15)
    wake()
  })

  const spotAt = new Vector3()
  function placeLabels() {
    const w = host.clientWidth, h = host.clientHeight
    for (const item of labels) {
      const shown = item.shown()
      item.el.style.opacity = String(shown)
      if (!shown) continue
      spotAt.copy(item.at()).project(camera)
      const half = item.el.offsetWidth / 2 + 4
      const x = clamp((spotAt.x * 0.5 + 0.5) * w, half, Math.max(half, w - half))
      item.el.style.transform = `translate(${x.toFixed(1)}px, ${((-spotAt.y * 0.5 + 0.5) * h).toFixed(1)}px) translate(-50%, -100%)`
    }
  }

  const ticks = new Set<(dt: number) => void>()
  let frame = 0, last = 0, clock = 0, visible = false
  function run(now: number) {
    frame = 0
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016
    last = now
    clock += dt
    let more = false
    ticks.forEach((tick) => tick(dt))
    live.forEach((item) => { more = item.step(dt, clock) || more })
    trips.forEach((item) => { more = item.step(dt, clock) || more })
    settle(dt, clock)
    renderer.render(scene, camera)
    placeLabels()
    if (more || !still) wake()
  }
  function wake() {
    if (visible && !frame) frame = requestAnimationFrame(run)
  }
  function sleep() {
    cancelAnimationFrame(frame)
    frame = 0
    last = 0
  }

  readColors()
  new ResizeObserver(fit).observe(host)
  new MutationObserver(readColors).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) wake()
    else sleep()
  }).observe(host)

  return {
    canvas, addNode, addLink, send,
    clear() { [...trips].forEach((trip) => trips.delete(trip)); scene.children.filter((c) => c instanceof Group && c.children[0] instanceof Mesh && c.children[0].geometry === parcel).forEach((c) => scene.remove(c)) },
    tick(run: (dt: number) => void) { ticks.add(run) },
    turn(yaw: number, pitch = rest.pitch, near = 1) { aim.yaw = yaw; aim.pitch = pitch; zoom.want = near; wake() },
    home() { Object.assign(aim, rest); delete host.dataset.moved; wake() },
    refresh() { repaints.forEach((paint) => paint()); wake() },
  }
}
