import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import world from 'world-atlas/countries-110m.json'

export type Path = [number, number][]

const topology = world as unknown as Topology<{ countries: GeometryCollection; land: GeometryCollection }>

function rings(geometry: GeoJSON.Geometry | null): Path[] {
  if (!geometry) return []
  if (geometry.type === 'Polygon') return geometry.coordinates as Path[]
  if (geometry.type === 'MultiPolygon') return geometry.coordinates.flat() as Path[]
  return []
}

export function landShapes(): Path[] {
  const land = feature(topology, topology.objects.land) as GeoJSON.FeatureCollection | GeoJSON.Feature
  const features = 'features' in land ? land.features : [land]
  return features.flatMap((f) => rings(f.geometry))
}
