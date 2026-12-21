import { expect, test, vi } from 'vitest'
import { drawAscii, textColor } from './asciiCanvas'

test.each([
  ['#ffffff', '#000000'],
  ['#000000', '#ffffff'],
  ['#00ff00', '#000000'],
  ['#0000ff', '#ffffff'],
  ['#757575', '#ffffff'],
  ['#767676', '#000000'],
  [null, '#000000'],
])('배경 %s에서 읽기 쉬운 문자색을 고른다', (background, expected) => {
  expect(textColor(background)).toBe(expected)
})

const art = { columns: 2, rows: 1, outputWidth: 20, outputHeight: 18, lines: ['@ '] }

test('그리기 컨텍스트가 없으면 저장할 수 없는 상태를 알린다', () => {
  const canvas = { getContext: () => null } as unknown as HTMLCanvasElement
  expect(drawAscii(canvas, art, '#ffffff')).toBe(false)
})

test('배경을 바꿔도 같은 위치에 문자를 그리고 투명 배경에는 색을 채우지 않는다', () => {
  const context = {
    fillStyle: '',
    strokeStyle: '',
    fillRect: vi.fn(),
    fillText: vi.fn(),
    strokeText: vi.fn(),
    measureText: () => ({ width: 10 }),
    scale: vi.fn(),
  }
  const canvas = { getContext: () => context } as unknown as HTMLCanvasElement

  expect(drawAscii(canvas, art, '#123456')).toBe(true)
  expect(context.fillRect).toHaveBeenCalledWith(0, 0, 20, 18)
  expect(context.fillStyle).toBe('#ffffff')
  expect(context.strokeStyle).toBe('#ffffff')

  expect(drawAscii(canvas, art, null)).toBe(true)
  expect(context.fillRect).toHaveBeenCalledTimes(1)
  expect(context.fillStyle).toBe('#000000')
  expect(context.strokeStyle).toBe('#000000')
  expect(context.fillText.mock.calls).toEqual([['@ ', 0, 9], ['@ ', 0, 9]])
  expect(context.strokeText.mock.calls).toEqual([['@', 0, 9], ['@', 0, 9]])
})
