const maxBytes = 10 * 1024 * 1024
const formats = [
  {
    type: 'image/png',
    extensions: ['.png'],
    matches: (header: string) => header.startsWith('\x89PNG\r\n\x1a\n'),
  },
  {
    type: 'image/jpeg',
    extensions: ['.jpg', '.jpeg'],
    matches: (header: string) => header.startsWith('\xff\xd8\xff'),
  },
  {
    type: 'image/webp',
    extensions: ['.webp'],
    matches: (header: string) => header.startsWith('RIFF') && header.startsWith('WEBP', 8),
  },
]

export const ACCEPTED_IMAGES = formats.flatMap(({ type, extensions }) => [type, ...extensions]).join(',')

export async function validateImageFiles(files: File[]): Promise<File> {
  const [file] = files
  if (!file || files.length !== 1) {
    throw new Error('이미지 한 장만 선택해 주세요.')
  }
  if (file.size === 0) {
    throw new Error('빈 파일이에요. 다른 이미지를 선택해 주세요.')
  }
  if (file.size > maxBytes) {
    throw new Error('10 MB 이하의 이미지를 선택해 주세요.')
  }

  const name = file.name.toLowerCase()
  const format = formats.find(({ extensions }) => extensions.some(ext => name.endsWith(ext)))
  if (!format || (file.type && file.type !== format.type)) {
    throw new Error('PNG, JPG, JPEG 또는 WebP 이미지를 선택해 주세요.')
  }

  let header: string
  try {
    const bytes = await file.slice(0, 12).arrayBuffer()
    header = String.fromCharCode(...new Uint8Array(bytes))
  } catch {
    throw new Error('파일을 읽을 수 없어요. 다시 선택해 주세요.')
  }
  if (!format.matches(header)) {
    throw new Error('파일 내용과 확장자가 일치하지 않아요. 다른 이미지를 선택해 주세요.')
  }
  return file
}
