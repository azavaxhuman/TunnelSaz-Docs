export type Mode = 'dark' | 'light'

export interface GlobeLook {
  halo: 'glow' | 'veil'
  haloColor: string
  haloStrength: number
  haloOffset: number
  shade: number
  stars: number
}

export const GLOBE_LOOKS: Record<Mode, GlobeLook> = {
  dark: { halo: 'glow', haloColor: '--space-grid', haloStrength: 0.25, haloOffset: 0, shade: 0.7, stars: 0.4 },
  light: { halo: 'veil', haloColor: '--space-veil', haloStrength: 0.08, haloOffset: -0.05, shade: 0.35, stars: 0 },
}

export const HALO_RADIUS = 1.18
export const HALO_EDGE = Math.sqrt(1 - 1 / (HALO_RADIUS * HALO_RADIUS))

export function haloAt(facing: number, look: GlobeLook): number {
  const depth = Math.min(1, Math.max(0, facing / HALO_EDGE))
  return Math.pow(depth, 1.6) * look.haloStrength
}
