// A cell is taller than it is wide. Use the same dimensions for sampling and drawing.
export const CELL_WIDTH = 10
export const CELL_HEIGHT = 18
export const RAMP = '@#8GXwoxvcr+*;:-. '

const MAX_COLUMNS = 120
const MAX_ROWS = 90

export function getGridSize(width: number, height: number) {
  if (!(width > 0 && height > 0)) throw new RangeError('Expected a non-empty image')
  // Round the canvas and the character grid independently. Even a one-row
  // panorama should keep its source aspect ratio to the nearest output pixel.
  const scale = Math.min(MAX_COLUMNS * CELL_WIDTH / width, MAX_ROWS * CELL_HEIGHT / height)
  return {
    columns: Math.max(1, Math.round(width * scale / CELL_WIDTH)),
    rows: Math.max(1, Math.round(height * scale / CELL_HEIGHT)),
    outputWidth: Math.max(1, Math.round(width * scale)),
    outputHeight: Math.max(1, Math.round(height * scale)),
  }
}

// Input is one unpremultiplied RGBA sample per character, in row-major order.
export function pixelsToAscii(pixels: Uint8ClampedArray, columns: number): string[] {
  const lines: string[] = []
  const stride = columns * 4
  if (!Number.isInteger(columns) || columns < 1 || pixels.length % stride !== 0) {
    throw new RangeError('Expected complete RGBA rows')
  }
  for (let start = 0; start < pixels.length; start += stride) {
    let line = ''
    for (let i = start; i < start + stride; i += 4) {
      const luma = 0.2126 * pixels[i]! + 0.7152 * pixels[i + 1]! + 0.0722 * pixels[i + 2]!
      // Composite over white so a transparent pixel is always a space.
      const brightness = 255 - (255 - luma) * pixels[i + 3]! / 255
      line += RAMP[Math.round(brightness * (RAMP.length - 1) / 255)]
    }
    lines.push(line)
  }
  return lines
}
