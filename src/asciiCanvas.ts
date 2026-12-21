import { CELL_HEIGHT, getGridSize, pixelsToAscii, RAMP } from './ascii'

export function convertImage(image: HTMLImageElement) {
  const grid = getGridSize(image.naturalWidth, image.naturalHeight)
  const { columns, rows } = grid
  const samples = document.createElement('canvas')
  samples.width = columns
  samples.height = rows
  const context = samples.getContext('2d')
  if (!context) throw new Error('Canvas is unavailable')

  // Let the browser filter down to one sample per cell before reading pixels into JS.
  context.imageSmoothingQuality = 'high'
  context.drawImage(image, 0, 0, columns, rows)
  const { data } = context.getImageData(0, 0, columns, rows)
  return { ...grid, lines: pixelsToAscii(data, columns) }
}

export type AsciiArt = ReturnType<typeof convertImage>

// Compare the contrast ratios of black and white against an sRGB background.
export function textColor(background: string | null) {
  if (!background) return '#000000'
  function linear(value: number) {
    const channel = value / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  }
  const rgb = parseInt(background.slice(1), 16)
  const luminance = 0.2126 * linear(rgb >> 16)
    + 0.7152 * linear((rgb >> 8) & 255)
    + 0.0722 * linear(rgb & 255)
  return (luminance + 0.05) / 0.05 >= 1.05 / (luminance + 0.05) ? '#000000' : '#ffffff'
}

export function drawAscii(canvas: HTMLCanvasElement, art: AsciiArt, background: string | null) {
  const context = canvas.getContext('2d')
  if (!context) return false

  canvas.width = art.outputWidth
  canvas.height = art.outputHeight
  if (background) {
    context.fillStyle = background
    context.fillRect(0, 0, canvas.width, canvas.height)
  }
  context.fillStyle = context.strokeStyle = textColor(background)
  context.font = 'bold 17px "DejaVu Sans Mono", monospace'
  context.textBaseline = 'middle'
  // Keep each column the same width even when the system monospace font changes.
  const advance = context.measureText('M').width
  context.scale(canvas.width / (art.columns * advance), canvas.height / (art.rows * CELL_HEIGHT))
  context.lineJoin = 'round'
  const midpoint = (RAMP.length - 1) / 2
  art.lines.forEach((line, row) => {
    const y = (row + 0.5) * CELL_HEIGHT
    context.fillText(line, 0, y)
    // Thicken the darkest glyphs slightly so shadows survive downscaling.
    for (let column = 0; column < line.length; column++) {
      const glyph = line[column]!
      const level = RAMP.indexOf(glyph)
      if (level >= midpoint) continue
      context.lineWidth = 1 - level / midpoint
      context.strokeText(glyph, column * advance, y)
    }
  })
  return !context.isContextLost?.()
}
