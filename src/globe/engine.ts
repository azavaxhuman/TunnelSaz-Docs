import {
  AdditiveBlending,
  BackSide,
  BufferAttribute,
  CanvasTexture,
  FrontSide,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  Group,
  Mesh,
  MeshBasicMaterial,
  NormalBlending,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  QuadraticBezierCurve3,
  TubeGeometry,
  RingGeometry,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
} from 'three'
import { landShapes, type Path } from './borders'
import { dotRows, lift, toVector } from './geo'
import { GLOBE_LOOKS, HALO_EDGE, HALO_RADIUS, type Mode } from './look'

const PACKETS_PER_ARC = 3
const DASHES = 16
const SWAY = 0.1
const SWAY_PERIOD = 9000

export interface Place {
  id: string
  lat: number
  lon: number
  color: string
}

export type ArcKind = 'live' | 'idle' | 'down'

export interface Arc {
  id: string
  from: Place
  to: Place
  kind: ArcKind
}

export interface Beat {
  at: number
  places?: Place[]
  arcs?: Arc[]
}

export interface SceneState {
  places: Place[]
  arcs: Arc[]
  facing: [number, number]
  frame: number
  beats?: Beat[]
}

interface Item {
  group: Group
  materials: { material: MeshBasicMaterial; opacity: number }[]
  tubes: TubeGeometry[]
  comets: { mesh: Mesh; curve: QuadraticBezierCurve3; offset: number }[]
  kind: 'place' | 'arc'
  born: number
  delay: number
  dying: number
}

const GROW = 750
const POP = 380
const LEAVE = 260
const ARC_GAP = 180

function clamp(x: number): number {
  return Math.min(1, Math.max(0, x))
}

function easeOut(x: number): number {
  return 1 - Math.pow(1 - x, 3)
}

function easeInOut(x: number): number {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
}

export interface Globe {
  show(state: SceneState, instant?: boolean): void
  lean(x: number, y: number): void
  start(): void
  stop(): void
  dispose(): void
}

export interface GlobeOptions {
  state: SceneState
  mode: Mode
  frozen?: boolean
}

const ARC_TOKEN: Record<ArcKind, string> = { live: '--globe-route', idle: '--globe-idle', down: '--globe-down' }

export function createGlobe(host: HTMLElement, options: GlobeOptions): Globe {
  const { mode, frozen = false } = options

  let frame = 0
  let observer: ResizeObserver | null = null
  const scene = new Scene()
  const camera = new PerspectiveCamera(40, 1, 0.1, 100)
  const world = new Group()
  const sky = new Group()
  const twinkles: PointsMaterial[] = []
  const dynamic = new Group()
  const items = new Map<string, Item>()
  let beatTimers: number[] = []
  let shadeMaterial: ShaderMaterial
  let glowMaterial: ShaderMaterial
  let halo: Mesh | null = null
  let starAlpha = 1
  let landTexture: CanvasTexture | null = null
  let shapes: { land: Path[] } = { land: [] }
  let target = { yaw: 0, tilt: 0, frame: options.state.frame }
  let frameRadius = options.state.frame
  const leaning = { x: 0, y: 0, wantX: 0, wantY: 0 }
  let lastFrame = 0

  function css(name: string): string {
    return getComputedStyle(host).getPropertyValue(name).trim() || 'gray'
  }

  function token(name: string): Color {
    return new Color(css(name))
  }

  const MAP_WIDTH = 4096
  const MAP_HEIGHT = 2048
  const MASK_WIDTH = 1440
  const MASK_HEIGHT = 720
  const DOT_STEP = 1.6

  function drawMap() {
    const canvas = landTexture?.image as HTMLCanvasElement
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.fillStyle = css('--space-ocean')
    ctx.fillRect(0, 0, MAP_WIDTH, MAP_HEIGHT)
    ctx.strokeStyle = css('--space-grid')
    ctx.globalAlpha = 0.35
    ctx.lineWidth = 2
    ctx.beginPath()
    for (let lon = 0; lon <= 360; lon += 30) {
      ctx.moveTo((lon / 360) * MAP_WIDTH, 0)
      ctx.lineTo((lon / 360) * MAP_WIDTH, MAP_HEIGHT)
    }
    for (let lat = 30; lat < 180; lat += 30) {
      ctx.moveTo(0, (lat / 180) * MAP_HEIGHT)
      ctx.lineTo(MAP_WIDTH, (lat / 180) * MAP_HEIGHT)
    }
    ctx.stroke()
    ctx.globalAlpha = 1
    drawDots(ctx)
    if (landTexture) landTexture.needsUpdate = true
  }

  let landPixels: Uint8ClampedArray | null = null

  function landMask(): Uint8ClampedArray | null {
    if (landPixels) return landPixels
    const canvas = document.createElement('canvas')
    canvas.width = MASK_WIDTH
    canvas.height = MASK_HEIGHT
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return null
    ctx.scale(MASK_WIDTH / MAP_WIDTH, MASK_HEIGHT / MAP_HEIGHT)
    ctx.fillStyle = css('--space-fg')
    ctx.beginPath()
    for (const ring of shapes.land) traceRing(ctx, ring)
    ctx.fill('evenodd')
    landPixels = ctx.getImageData(0, 0, MASK_WIDTH, MASK_HEIGHT).data
    return landPixels
  }

  function onLand(mask: Uint8ClampedArray, lon: number, lat: number): boolean {
    const x = Math.min(MASK_WIDTH - 1, Math.max(0, Math.floor(((lon + 180) / 360) * MASK_WIDTH)))
    const y = Math.min(MASK_HEIGHT - 1, Math.max(0, Math.floor(((90 - lat) / 180) * MASK_HEIGHT)))
    return mask[(y * MASK_WIDTH + x) * 4 + 3] > 127
  }

  function drawDots(ctx: CanvasRenderingContext2D) {
    const mask = landMask()
    if (!mask) return
    ctx.fillStyle = css('--space-dot')
    const radius = (DOT_STEP / 360) * MAP_WIDTH * 0.28
    for (const row of dotRows(DOT_STEP)) {
      const rx = radius * row.stretch
      ctx.beginPath()
      for (const lon of row.lons) {
        if (!onLand(mask, lon, row.lat)) continue
        ctx.moveTo(mapX(lon) + rx, mapY(row.lat))
        ctx.ellipse(mapX(lon), mapY(row.lat), rx, radius, 0, 0, Math.PI * 2)
      }
      ctx.fill()
    }
  }

  function mapX(lon: number): number {
    return ((lon + 180) / 360) * MAP_WIDTH
  }

  function mapY(lat: number): number {
    return ((90 - lat) / 180) * MAP_HEIGHT
  }

  function traceRing(ctx: CanvasRenderingContext2D, ring: Path) {
    let offset = 0
    const unwrapped = ring.map(([lon, lat], i) => {
      if (i && Math.abs(lon - ring[i - 1][0]) > 180) offset += lon < ring[i - 1][0] ? 360 : -360
      return [lon + offset, lat] as [number, number]
    })
    for (const shift of [0, 360, -360]) {
      unwrapped.forEach(([lon, lat], i) => (i ? ctx.lineTo(mapX(lon + shift), mapY(lat)) : ctx.moveTo(mapX(lon + shift), mapY(lat))))
      ctx.closePath()
    }
  }

  function paint() {
    drawMap()
    const look = GLOBE_LOOKS[mode]
    shadeMaterial.uniforms.shade.value = token('--space-shade')
    shadeMaterial.uniforms.strength.value = look.shade
    glowMaterial.uniforms.glow.value = token(look.haloColor)
    glowMaterial.uniforms.strength.value = look.haloStrength
    glowMaterial.blending = look.halo === 'glow' ? AdditiveBlending : NormalBlending
    glowMaterial.needsUpdate = true
    if (halo) halo.position.y = look.haloOffset
    starAlpha = look.stars
    for (const layer of sky.children) {
      const material = (layer as Points).material as PointsMaterial
      material.color = token('--space-star')
      material.opacity = starAlpha
    }
    play(options.state, true)
  }

  function seeded(seed: number): () => number {
    let state = seed
    return () => (state = (state * 16807) % 2147483647) / 2147483647
  }

  function starLayer(count: number, size: number, seed: number): Points {
    const random = seeded(seed)
    const positions = new Float32Array(count * 3)
    const shades = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const u = random() * 2 - 1
      const angle = random() * Math.PI * 2
      const radius = 30 + random() * 25
      const ring = Math.sqrt(1 - u * u) * radius
      positions.set([ring * Math.cos(angle), u * radius, ring * Math.sin(angle)], i * 3)
      const b = 0.25 + Math.pow(random(), 2.5) * 0.75
      shades.set([b, b, b], i * 3)
    }
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new BufferAttribute(positions, 3))
    geometry.setAttribute('color', new BufferAttribute(shades, 3))
    const material = new PointsMaterial({ size: size * renderer.getPixelRatio(), sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false })
    return new Points(geometry, material)
  }

  function buildSky() {
    sky.add(starLayer(1800, 1.1, 11))
    sky.add(starLayer(420, 1.8, 29))
    const bright = starLayer(70, 2.8, 47)
    twinkles.push(bright.material as PointsMaterial)
    sky.add(bright)
    scene.add(sky)
  }

  function v(lat: number, lon: number, r = 1): Vector3 {
    return new Vector3(...toVector(lat, lon, r))
  }

  function disposeGroup(group: Group) {
    group.traverse((o) => {
      if (o instanceof Mesh) {
        o.geometry.dispose()
        ;(Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose())
      }
    })
    group.clear()
  }

  function makeItem(kind: Item['kind'], born: number, delay: number): Item {
    const group = new Group()
    dynamic.add(group)
    return { group, materials: [], tubes: [], comets: [], kind, born, delay, dying: 0 }
  }

  function paintable(item: Item, color: Color, opacity: number, side = FrontSide): MeshBasicMaterial {
    const material = new MeshBasicMaterial({ color, transparent: true, opacity, side })
    item.materials.push({ material, opacity })
    return material
  }

  function placeItem(place: Place, born: number): Item {
    const item = makeItem('place', born, 0)
    const at = v(place.lat, place.lon, 1.005)
    const color = token(place.color)
    item.group.position.copy(at)
    item.group.add(new Mesh(new SphereGeometry(0.02, 16, 16), paintable(item, color, 1)))
    const ring = new Mesh(new RingGeometry(0.03, 0.038, 32), paintable(item, color, 0.55, BackSide))
    ring.lookAt(at.clone().multiplyScalar(2))
    item.group.add(ring)
    return item
  }

  function arcItem(arc: Arc, nth: number, index: number, born: number, delay: number): Item {
    const item = makeItem('arc', born, delay)
    const a = v(arc.from.lat, arc.from.lon)
    const b = v(arc.to.lat, arc.to.lon)
    const side = new Vector3().crossVectors(a, b).normalize().multiplyScalar((nth % 2 ? 1 : -1) * Math.ceil(nth / 2) * 0.16)
    const mid = a.clone().add(b).normalize().multiplyScalar(lift(a.toArray(), b.toArray()) + nth * 0.05).add(side)
    const curve = new QuadraticBezierCurve3(a, mid, b)
    const color = token(ARC_TOKEN[arc.kind])
    const tube = (path: QuadraticBezierCurve3 | CatmullRomCurve3, segments: number, radius: number, opacity: number) => {
      const geometry = new TubeGeometry(path, segments, radius, 6)
      item.tubes.push(geometry)
      item.group.add(new Mesh(geometry, paintable(item, color, opacity)))
    }
    if (arc.kind === 'live') {
      tube(curve, 64, 0.0055, 0.95)
      for (let k = 0; k < PACKETS_PER_ARC; k++) {
        const comet = new Mesh(new SphereGeometry(0.017 - k * 0.003, 12, 12), paintable(item, color, 1 - k * 0.25))
        comet.visible = false
        item.group.add(comet)
        item.comets.push({ mesh: comet, curve, offset: index * 0.37 + k / PACKETS_PER_ARC })
      }
    } else if (arc.kind === 'idle') {
      tube(curve, 64, 0.0035, 0.7)
    } else {
      for (let k = 0; k < DASHES; k++) {
        const from = k / DASHES
        const to = from + 0.55 / DASHES
        tube(new CatmullRomCurve3([0, 0.5, 1].map((f) => curve.getPoint(from + (to - from) * f))), 6, 0.0045, 0.95)
      }
    }
    return item
  }

  function arcKeys(arcs: Arc[]): { arc: Arc; key: string; nth: number }[] {
    const pairs: Record<string, number> = {}
    return arcs.map((arc) => {
      const pair = [arc.from.id, arc.to.id].sort().join()
      const nth = pairs[pair] ?? 0
      pairs[pair] = nth + 1
      return { arc, key: `a:${pair}:${nth}:${arc.kind}`, nth }
    })
  }

  function apply(nextPlaces: Place[], nextArcs: Arc[], now: number, instant = false) {
    const born = frozen || instant ? -Infinity : now
    const wanted = new Set<string>()
    for (const place of nextPlaces) {
      const key = 'p:' + place.id
      wanted.add(key)
      const kept = items.get(key)
      if (kept && !kept.dying) continue
      if (kept) retire(key, kept)
      items.set(key, placeItem(place, born))
    }
    let fresh = 0
    arcKeys(nextArcs).forEach(({ arc, key, nth }, index) => {
      wanted.add(key)
      const kept = items.get(key)
      if (kept && !kept.dying) return
      if (kept) retire(key, kept)
      items.set(key, arcItem(arc, nth, index, born, POP * 0.4 + fresh++ * ARC_GAP))
    })
    for (const [key, item] of items) if (!wanted.has(key) && !item.dying) item.dying = frozen || instant ? -Infinity : now
    if (frozen || instant) for (const [key, item] of items) if (item.dying) retire(key, item)
  }

  function retire(key: string, item: Item) {
    disposeGroup(item.group)
    item.group.removeFromParent()
    if (items.get(key) === item) items.delete(key)
  }

  function animateItems(now: number, t: number) {
    for (const [key, item] of items) {
      const grown = clamp((now - item.born - item.delay) / (item.kind === 'place' ? POP : GROW))
      const fading = item.dying ? clamp((now - item.dying) / LEAVE) : 0
      if (fading >= 1) {
        retire(key, item)
        continue
      }
      const show = 1 - fading
      if (item.kind === 'place') {
        item.group.scale.setScalar(Math.max(0.001, easeOut(grown)))
      } else if (item.tubes.length > 1) {
        item.tubes.forEach((g, k) => g.setDrawRange(0, k / item.tubes.length < easeInOut(grown) ? Infinity : 0))
      } else {
        const g = item.tubes[0]
        const full = g.index ? g.index.count : 0
        g.setDrawRange(0, Math.floor((full / 36) * easeInOut(grown)) * 36)
      }
      const comets = clamp((now - item.born - item.delay - GROW) / POP)
      for (const c of item.comets) {
        c.mesh.visible = comets > 0
        c.mesh.position.copy(c.curve.getPoint((t * 0.35 + c.offset) % 1))
      }
      for (const { material, opacity } of item.materials) material.opacity = opacity * show
      item.comets.forEach((c) => ((c.mesh.material as MeshBasicMaterial).opacity *= comets))
    }
  }

  function play(state: SceneState, instant = false) {
    beatTimers.forEach(clearTimeout)
    beatTimers = []
    let current = { places: state.places, arcs: state.arcs }
    const beats = state.beats ?? []
    if (frozen || instant) {
      for (const beat of beats) current = { places: beat.places ?? current.places, arcs: beat.arcs ?? current.arcs }
      apply(current.places, current.arcs, 0, true)
      return
    }
    apply(current.places, current.arcs, performance.now())
    for (const beat of beats) {
      beatTimers.push(
        window.setTimeout(() => {
          current = { places: beat.places ?? current.places, arcs: beat.arcs ?? current.arcs }
          apply(current.places, current.arcs, performance.now())
        }, beat.at),
      )
    }
  }

  function aim(facing: [number, number]) {
    const [x, , z] = toVector(facing[0], facing[1])
    let yaw = -Math.atan2(x, z)
    const now = world.rotation.y
    while (yaw - now > Math.PI) yaw -= Math.PI * 2
    while (yaw - now < -Math.PI) yaw += Math.PI * 2
    return { yaw, tilt: (facing[0] * Math.PI) / 180 }
  }

  function buildStatic() {
    shapes = { land: landShapes() }
    const canvas = document.createElement('canvas')
    canvas.width = MAP_WIDTH
    canvas.height = MAP_HEIGHT
    landTexture = new CanvasTexture(canvas)
    landTexture.colorSpace = SRGBColorSpace
    landTexture.anisotropy = 4
    world.add(new Mesh(new SphereGeometry(0.995, 96, 96), new MeshBasicMaterial({ map: landTexture })))
    shadeMaterial = new ShaderMaterial({
      uniforms: { shade: { value: new Color() }, strength: { value: 0.3 } },
      vertexShader: 'varying vec3 vNormal; void main() { vNormal = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform vec3 shade; uniform float strength; varying vec3 vNormal; void main() { float edge = pow(1.0 - clamp(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 2.4); gl_FragColor = vec4(shade, edge * strength); }',
      side: FrontSide,
      transparent: true,
    })
    scene.add(new Mesh(new SphereGeometry(1.002, 64, 64), shadeMaterial))
    glowMaterial = new ShaderMaterial({
      uniforms: { glow: { value: new Color() }, strength: { value: 1 }, edge: { value: HALO_EDGE } },
      vertexShader: 'varying vec3 vNormal; void main() { vNormal = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader:
        'uniform vec3 glow; uniform float strength; uniform float edge; varying vec3 vNormal; void main() { float d = clamp(-dot(vNormal, vec3(0.0, 0.0, 1.0)) / edge, 0.0, 1.0); gl_FragColor = vec4(glow, pow(d, 1.6) * strength); }',
      side: BackSide,
      blending: AdditiveBlending,
      transparent: true,
      depthWrite: false,
    })
    halo = new Mesh(new SphereGeometry(HALO_RADIUS, 64, 64), glowMaterial)
    scene.add(halo)
    world.add(dynamic)
    scene.add(world)
    buildSky()
    camera.position.set(0, 0, 3.05)
    const first = aim(options.state.facing)
    target = { ...first, frame: options.state.frame }
    world.rotation.y = first.yaw
    world.rotation.x = first.tilt
    sky.rotation.y = world.rotation.y * 0.06
    sky.rotation.x = world.rotation.x * 0.06
  }

  function resize() {
    const { clientWidth: w, clientHeight: h } = host
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.fov = fittedFov(camera.aspect)
    camera.updateProjectionMatrix()
  }

  function fittedFov(aspect: number): number {
    const half = frameRadius / camera.position.z / Math.min(1, aspect)
    return (2 * Math.atan(half) * 180) / Math.PI
  }

  function settle(dt: number, time: number) {
    const ease = frozen ? 1 : 1 - Math.pow(1 - 0.06, dt / 16)
    const lean = frozen ? 1 : 1 - Math.pow(1 - 0.05, dt / 16)
    leaning.x += (leaning.wantX - leaning.x) * lean
    leaning.y += (leaning.wantY - leaning.y) * lean
    const sway = frozen ? 0 : Math.sin(time / SWAY_PERIOD) * SWAY
    world.rotation.y += (target.yaw + sway + leaning.x - world.rotation.y) * ease
    world.rotation.x += (target.tilt + leaning.y - world.rotation.x) * ease
    sky.rotation.y = world.rotation.y * 0.06
    sky.rotation.x = world.rotation.x * 0.06
    const before = frameRadius
    frameRadius += (target.frame - frameRadius) * ease
    if (Math.abs(before - frameRadius) > 1e-5) {
      camera.fov = fittedFov(camera.aspect)
      camera.updateProjectionMatrix()
    }
  }

  function draw(time: number) {
    const dt = Math.min(64, lastFrame ? time - lastFrame : 16)
    lastFrame = time
    settle(dt, time)
    const t = frozen ? 0 : time / 1000
    animateItems(frozen ? 0 : performance.now(), t)
    twinkles.forEach((m, i) => (m.opacity = starAlpha * (frozen ? 1 : 0.7 + 0.3 * Math.sin(t * 1.3 + i))))
    world.updateMatrixWorld()
    renderer.render(scene, camera)
  }

  function tick(time: number) {
    draw(time)
    if (!frozen) frame = requestAnimationFrame(tick)
  }

  function start() {
    if (frame) return
    host.prepend(renderer.domElement)
    resize()
    observer = new ResizeObserver(() => {
      resize()
      if (frozen) draw(0)
    })
    observer.observe(host)
    frame = requestAnimationFrame(tick)
  }

  function stop() {
    cancelAnimationFrame(frame)
    frame = 0
    observer?.disconnect()
    observer = null
  }

  const renderer = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: frozen })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  buildStatic()
  paint()

  return {
    show(state, instant = false) {
      play(state, instant)
      target = { ...aim(state.facing), frame: state.frame }
      if (instant) {
        world.rotation.y = target.yaw
        world.rotation.x = target.tilt
        frameRadius = target.frame
        resize()
      }
      if (frozen) draw(0)
    },
    lean(x, y) {
      leaning.wantX = x * 0.22
      leaning.wantY = y * 0.12
    },
    start,
    stop,
    dispose() {
      stop()
      beatTimers.forEach(clearTimeout)
      disposeGroup(world)
      scene.traverse((o) => {
        if (o instanceof Mesh || o instanceof Points) {
          o.geometry.dispose()
          ;(o.material as MeshBasicMaterial).dispose()
        }
      })
      landTexture?.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    },
  }
}
