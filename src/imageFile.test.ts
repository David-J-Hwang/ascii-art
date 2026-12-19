import { expect, test, vi } from 'vitest'
import { ACCEPTED_IMAGES, validateImageFiles } from './imageFile'

const png = Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10)
const jpeg = Uint8Array.of(255, 216, 255, 224)
const webp = 'RIFF....WEBP'
const maxBytes = 10 * 1024 * 1024

test.each([
  ['photo.png', 'image/png', png],
  ['photo.jpg', 'image/jpeg', jpeg],
  ['photo.JPEG', 'image/jpeg', jpeg],
  ['photo.webp', 'image/webp', webp],
  ['photo.v2.PNG', '', png],
] as const)('%s의 형식을 확인하고 원래 파일을 반환한다', async (name, type, bytes) => {
  const file = new File([bytes], name, { type })
  await expect(validateImageFiles([file])).resolves.toBe(file)
})

test('파일 선택기에 지원하는 확장자와 MIME 유형을 모두 제공한다', () => {
  expect(ACCEPTED_IMAGES.split(',').sort()).toEqual([
    '.jpeg', '.jpg', '.png', '.webp', 'image/jpeg', 'image/png', 'image/webp',
  ])
})

test('이미지는 한 번에 한 장만 받는다', async () => {
  const file = new File([png], 'photo.png')
  await expect(validateImageFiles([])).rejects.toThrow('한 장')
  await expect(validateImageFiles([file, file])).rejects.toThrow('한 장')
})

test.each([
  ['empty.png', 'image/png', '', '빈 파일'],
  ['photo.gif', 'image/gif', 'GIF89a', 'PNG'],
  ['photo.txt', '', png, 'PNG'],
  ['photo.png', 'image/jpeg', png, 'PNG'],
  ['fake.png', 'image/png', jpeg, '확장자'],
  ['short.jpg', '', jpeg.slice(0, 2), '확장자'],
  ['audio.webp', 'image/webp', 'RIFF....WAVE', '확장자'],
  ['fake.webp', '', 'xxxx....WEBP', '확장자'],
] as const)('%s 파일을 거부한다', async (name, type, bytes, reason) => {
  const file = new File([bytes], name, { type })
  await expect(validateImageFiles([file])).rejects.toThrow(reason)
})

test('10 MB까지는 앞부분만 읽고 초과하면 파일을 읽지 않는다', async () => {
  const file = new File([png, new Uint8Array(maxBytes - png.length)], 'photo.png')
  const slice = vi.spyOn(file, 'slice')
  await expect(validateImageFiles([file])).resolves.toBe(file)
  expect(slice).toHaveBeenCalledWith(0, 12)

  const tooLarge = new File([file, 'x'], 'large.png')
  const largeSlice = vi.spyOn(tooLarge, 'slice')
  await expect(validateImageFiles([tooLarge])).rejects.toThrow('10 MB')
  expect(largeSlice).not.toHaveBeenCalled()
})

test('파일을 읽지 못하면 다시 선택하도록 안내한다', async () => {
  const file = new File([png], 'photo.png')
  vi.spyOn(file, 'slice').mockImplementation(() => { throw new Error('NotReadableError') })
  await expect(validateImageFiles([file])).rejects.toThrow('다시 선택')
})
