export type Vec3 = [number, number, number]

export function toVector(lat: number, lon: number, radius = 1): Vec3 {
  const phi = ((90 - lat) * Math.PI) / 180
  const theta = ((lon + 180) * Math.PI) / 180
  return [-radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta)]
}

export function lift(a: Vec3, b: Vec3): number {
  const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
  const angle = Math.acos(Math.max(-1, Math.min(1, dot)))
  return 1.08 + angle * 0.9
}

export interface DotRow {
  lat: number
  lons: number[]
  stretch: number
}

export function dotRows(step: number): DotRow[] {
  const rows: DotRow[] = []
  for (let lat = -88; lat <= 88; lat += step) {
    const stretch = 1 / Math.max(0.12, Math.cos((lat * Math.PI) / 180))
    const count = Math.max(1, Math.round(360 / (step * stretch)))
    const gap = 360 / count
    const lons = Array.from({ length: count }, (_, i) => -180 + gap / 2 + i * gap)
    rows.push({ lat, lons, stretch })
  }
  return rows
}
