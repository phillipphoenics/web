type Point = { x: number; y: number }

const ridges = [
  { x: 0.14, y: 0.22, width: 0.29, height: 0.63, elevation: 1.65 },
  { x: 0.49, y: 0.73, width: 0.27, height: 0.55, elevation: 1.4 },
  { x: 0.86, y: 0.07, width: 0.25, height: 0.57, elevation: 1.8 },
  { x: 1.06, y: 0.91, width: 0.33, height: 0.48, elevation: 1.6 },
]

function elevation(x: number, y: number): number {
  const offsetX = x + 0.035 * Math.sin(y * 10 + x * 25)
  const offsetY = y + 0.06 * Math.sin(x * 13 + y * 3)
  return ridges.reduce((sum, ridge) => {
    const horizontal = (offsetX - ridge.x) / ridge.width
    const vertical = (offsetY - ridge.y) / ridge.height
    return sum + ridge.elevation * Math.exp(-(horizontal ** 2) - vertical ** 2)
  }, 0)
}

function drawContours(context: CanvasRenderingContext2D, width: number, height: number, colour: string) {
  const columns = Math.ceil(width / 8)
  const rows = Math.ceil(height / 8)
  const dx = width / columns
  const dy = height / rows
  const heights = Array.from({ length: rows + 1 }, (_, row) =>
    Array.from({ length: columns + 1 }, (_, column) => elevation(column / columns, row / rows)),
  )
  context.lineWidth = 0.8
  context.strokeStyle = colour
  for (let band = 0; band < 34; band++) {
    const level = 0.29 + band * 0.047
    context.globalAlpha = band % 5 === 0 ? 0.23 : 0.13
    context.beginPath()
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const x = column * dx
        const y = row * dy
        const corners = [
          { x, y, value: heights[row][column] },
          { x: x + dx, y, value: heights[row][column + 1] },
          { x: x + dx, y: y + dy, value: heights[row + 1][column + 1] },
          { x, y: y + dy, value: heights[row + 1][column] },
        ]
        let entry: Point | undefined
        for (let edge = 0; edge < 4; edge++) {
          const start = corners[edge]
          const end = corners[(edge + 1) % 4]
          if ((start.value < level) === (end.value < level)) continue
          const share = (level - start.value) / (end.value - start.value)
          const crossing = { x: start.x + share * (end.x - start.x), y: start.y + share * (end.y - start.y) }
          if (entry) {
            context.moveTo(entry.x, entry.y)
            context.lineTo(crossing.x, crossing.y)
            entry = undefined
          } else entry = crossing
        }
      }
    }
    context.stroke()
  }
  context.globalAlpha = 1
}

function drawRoute(context: CanvasRenderingContext2D, points: Point[], reached: number, active: string, locked: string) {
  for (let index = 1; index < points.length; index++) {
    const from = points[index - 1]
    const to = points[index]
    const horizontal = Math.abs(to.x - from.x) > Math.abs(to.y - from.y)
    const middle = horizontal ? (from.x + to.x) / 2 : (from.y + to.y) / 2
    const open = index <= reached
    context.strokeStyle = open ? active : locked
    context.lineWidth = open ? 2 : 1.5
    context.lineCap = 'round'
    context.setLineDash(open ? [] : [2, 7])
    context.beginPath()
    context.moveTo(from.x, from.y)
    if (horizontal) context.bezierCurveTo(middle, from.y, middle, to.y, to.x, to.y)
    else context.bezierCurveTo(from.x, middle, to.x, middle, to.x, to.y)
    context.stroke()
  }
  context.setLineDash([])
}

export function paintMap(canvas: HTMLCanvasElement, markers: HTMLElement[], reached: number) {
  const bounds = canvas.getBoundingClientRect()
  if (!bounds.width || !bounds.height) return
  const resolution = Math.min(devicePixelRatio, 2)
  canvas.width = Math.round(bounds.width * resolution)
  canvas.height = Math.round(bounds.height * resolution)
  const context = canvas.getContext('2d')
  if (!context) return
  const styles = getComputedStyle(canvas)

  context.scale(resolution, resolution)
  drawContours(context, bounds.width, bounds.height, styles.getPropertyValue('--map-contours').trim())
  const points = markers.map((marker) => {
    const box = marker.getBoundingClientRect()
    return { x: box.x - bounds.x + box.width / 2, y: box.y - bounds.y + box.height / 2 }
  })
  drawRoute(context, points, reached, styles.getPropertyValue('--map-trail').trim(), styles.getPropertyValue('--map-trail-locked').trim())
}
