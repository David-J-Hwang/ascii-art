import { expect, test, vi } from 'vitest'
import { encodeCanvas, exportName } from './exportFile'

test('원래 이름의 마지막 확장자만 바꾸고 한글과 중간 점은 유지한다', () => {
  expect(exportName('봄.풍경.01.JPG', 'pdf')).toBe('봄.풍경.01_ascii.pdf')
  expect(exportName('그림', 'png')).toBe('그림_ascii.png')
})

function canvasWith(blob: Blob | null, width = 300, height = 150) {
  const toBlob = vi.fn((callback: BlobCallback) => callback(blob))
  return { width, height, toBlob } as unknown as HTMLCanvasElement
}

test.each([
  ['png', 'image/png', undefined],
  ['jpg', 'image/jpeg', 0.95],
  ['jpeg', 'image/jpeg', 0.95],
] as const)('%s 확장자에 맞게 이미지 형식과 품질을 지정한다', async (format, type, quality) => {
  const blob = new Blob(['image'], { type })
  const canvas = canvasWith(blob)
  expect(exportName('원본.webp', format)).toBe(`원본_ascii.${format}`)
  await expect(encodeCanvas(canvas, format)).resolves.toBe(blob)
  expect(canvas.toBlob).toHaveBeenCalledWith(expect.any(Function), type, quality)
})

test('인코딩에 실패하거나 JPEG 대신 PNG가 반환되면 저장을 중단한다', async () => {
  const png = new Blob(['image'], { type: 'image/png' })
  await expect(encodeCanvas(canvasWith(null), 'png')).rejects.toThrow()
  await expect(encodeCanvas(canvasWith(png), 'jpg')).rejects.toThrow()
})

// Solid black PNGs let jsPDF embed real image data without a browser canvas.
test.each([
  [300, 150, 'iVBORw0KGgoAAAANSUhEUgAAASwAAACWAQAAAABMIIh/AAAAHUlEQVR4nO3BAQ0AAADCoPdPbQ43oAAAAAAA4MkAFtoAAQ7zQtYAAAAASUVORK5CYII='],
  [150, 300, 'iVBORw0KGgoAAAANSUhEUgAAAJYAAAEsAQAAAAAJXHfoAAAAHUlEQVR4nO3BMQEAAADCoPVPbQhfoAAAAAAAgNcAF3AAARtSNzYAAAAASUVORK5CYII='],
] as const)('%i × %i 이미지를 PDF 한 페이지에 여백 없이 담는다', async (width, height, data) => {
  const bytes = Uint8Array.from(atob(data), char => char.charCodeAt(0))
  const canvas = canvasWith(new Blob([bytes], { type: 'image/png' }), width, height)
  const pdf = await encodeCanvas(canvas, 'pdf')
  const text = await pdf.text()
  expect(pdf.type).toBe('application/pdf')
  expect(text).toMatch(/^%PDF-/)
  expect(text.match(/\/Type \/Page\b/g)).toHaveLength(1)
  expect(text).toContain('/Subtype /Image')

  const w = width * 72 / 150
  const h = height * 72 / 150
  const page = text.match(/\/MediaBox\s*\[(.*?)\]/)?.[1]
  const transform = text.match(/^([\d. -]+) cm$/m)?.[1]
  expect(page?.trim().split(/\s+/).map(Number)).toEqual([0, 0, w, h])
  expect(transform?.trim().split(/\s+/).map(Number)).toEqual([w, 0, 0, h, 0, 0])
})
