// The sea's surface, as Port's app draws it (Views/Components.swift, Wave): a swell whose
// crests are a little sharper than its troughs, from a second harmonic that moves with the first.

type Point = [number, number]

/** The surface at `level`, from one wavelength before 0 to `width`, `step` units apart. The extra
 * wavelength is what slides into view as the wave rolls right. */
function surface(amplitude: number, wavelength: number, phase: number, level: number, width: number, step: number): Point[] {
  const points: Point[] = []
  for (let x = -wavelength; x <= width + 0.01; x += step) {
    const u = (x / wavelength) * 2 * Math.PI + phase
    points.push([x, level - amplitude * (Math.cos(u) + 0.18 * Math.cos(2 * u))])
  }
  return points
}

const format = ([x, y]: Point) => `${x.toFixed(0)} ${y.toFixed(1)}`

/** The water between the surface and `edge`: below it when `edge` is under the surface, above it
 * when it's over. */
export function filledWave(amplitude: number, wavelength: number, phase: number, level: number, edge: number, width: number, step = 4) {
  const points = surface(amplitude, wavelength, phase, level, width, step)
  return `M${-wavelength} ${edge}L${points.map(format).join('L')}L${width} ${edge}Z`
}

/** Just the surface line, for the glint along a crest. */
export function waveLine(amplitude: number, wavelength: number, phase: number, level: number, width: number, step = 4) {
  return `M${surface(amplitude, wavelength, phase, level, width, step).map(format).join('L')}`
}

/** The app icon's two waves (Debug/PreviewRenderer.swift), on its 1024 grid. */
export function iconWave(baseline: number, amplitude: number, wavelength: number, phase: number) {
  const points: string[] = []
  for (let x = 80; x <= 944; x += 8) {
    points.push(`${x} ${(baseline + amplitude * Math.sin((x / wavelength) * 2 * Math.PI + phase)).toFixed(1)}`)
  }
  return `M80 960L${points.join('L')}L944 960Z`
}
