import { expect, test } from 'vitest'
import { CELL_HEIGHT, CELL_WIDTH, getGridSize, pixelsToAscii, RAMP } from './ascii'

test.each([[1600, 900], [900, 1600], [800, 800]])(
  '%i × %i 원본의 비율을 문자 칸의 반올림 오차 안에서 유지한다',
  (width, height) => {
    const { columns, rows } = getGridSize(width, height)
    const ratio = width / height
    const error = Math.abs(columns * CELL_WIDTH - rows * CELL_HEIGHT * ratio)
    expect(error).toBeLessThanOrEqual((CELL_WIDTH + CELL_HEIGHT * ratio) / 2)
  },
)

test.each([[1, 1], [1, 100_000], [100_000, 1], [100_000, 100_000]])(
  '%i × %i 원본에서도 문자 수를 120열, 90행 이내로 제한한다',
  (width, height) => {
    const { columns, rows } = getGridSize(width, height)
    expect(columns).toBeLessThanOrEqual(120)
    expect(rows).toBeLessThanOrEqual(90)
    for (const size of [columns, rows]) {
      expect(Number.isInteger(size)).toBe(true)
      expect(size).toBeGreaterThanOrEqual(1)
    }
  },
)

test.each([[5000, 100], [50, 4500], [1000, 1000], [397, 215]])(
  '%i × %i 이미지를 그릴 캔버스는 원본 비율을 한 픽셀 이내로 유지한다',
  (width, height) => {
    const { outputWidth, outputHeight } = getGridSize(width, height)
    const error = Math.abs(outputWidth * height - outputHeight * width)
    expect(error).toBeLessThanOrEqual(Math.max(width, height) / 2)
  },
)

test('비어 있는 이미지와 불완전한 RGBA 행을 거부한다', () => {
  expect(() => getGridSize(0, 5)).toThrow(RangeError)
  expect(() => pixelsToAscii(new Uint8ClampedArray(4), 0)).toThrow(RangeError)
  expect(() => pixelsToAscii(new Uint8ClampedArray(7), 2)).toThrow(RangeError)
})

test('원본의 검은 원은 문자 칸의 실제 너비와 높이로 그려도 둥글다', () => {
  const { columns, rows } = getGridSize(800, 600)
  const pixels = new Uint8ClampedArray(columns * rows * 4)
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const dx = (x + 0.5) * 800 / columns - 400
      const dy = (y + 0.5) * 600 / rows - 300
      if (Math.hypot(dx, dy) <= 240) pixels[(y * columns + x) * 4 + 3] = 255
    }
  }

  const widths = pixelsToAscii(pixels, columns).map(line => line.trim().length)
  const diameterX = Math.max(...widths) * CELL_WIDTH
  const diameterY = widths.filter(width => width > 0).length * CELL_HEIGHT
  expect(diameterX).toBeGreaterThan(0)
  expect(Math.abs(diameterX - diameterY)).toBeLessThanOrEqual(2 * (CELL_WIDTH + CELL_HEIGHT))
})

function shade(red: number, green: number, blue: number, alpha = 255) {
  const pixel = Uint8ClampedArray.of(red, green, blue, alpha)
  return RAMP.indexOf(pixelsToAscii(pixel, 1).join(''))
}

test('검정부터 흰색까지 256단계 회색을 밝기 순으로 변환한다', () => {
  expect(RAMP).toMatch(/^@[ -~]* $/)
  expect(new Set(RAMP).size).toBe(RAMP.length)
  const levels = Array.from({ length: 256 }, (_, i) => shade(i, i, i))
  expect(levels[0]).toBe(0)
  expect(levels.at(-1)).toBe(RAMP.length - 1)
  expect(levels).toEqual(levels.toSorted((a, b) => a - b))
})

test('초록은 빨강보다, 빨강은 파랑보다 밝게 표현한다', () => {
  const red = shade(255, 0, 0)
  expect(shade(0, 255, 0)).toBeGreaterThan(red)
  expect(red).toBeGreaterThan(shade(0, 0, 255))
})

test('반투명 검정을 흰 배경과 합성한 회색으로 변환한다', () => {
  expect(shade(0, 0, 0, 102)).toBe(shade(153, 153, 153))
})

test('투명 픽셀과 흰색을 공백으로 바꾸고 줄 끝과 빈 줄도 보존한다', () => {
  const black = [0, 0, 0, 255]
  const white = [255, 255, 255, 255]
  const clear = [255, 0, 0, 0]
  const pixels = [black, clear, white, clear, white, black, white, clear, clear]
  expect(pixelsToAscii(new Uint8ClampedArray(pixels.flat()), 3)).toEqual(['@  ', '  @', '   '])
})
