export type ExportFormat = 'png' | 'jpg' | 'jpeg' | 'pdf'

export function exportName(sourceName: string, format: ExportFormat): string {
  const dot = sourceName.lastIndexOf('.')
  const stem = dot > 0 ? sourceName.slice(0, dot) : sourceName
  return `${stem}_ascii.${format}`
}

export function downloadBlob(blob: Blob, name: string) {
  const link = document.createElement('a')
  link.download = name
  const url = URL.createObjectURL(blob)
  try {
    link.href = url
    document.body.append(link)
    link.click()
  } finally {
    link.remove()
    // Let the browser start reading the URL before releasing it.
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
}

export async function encodeCanvas(canvas: HTMLCanvasElement, format: ExportFormat): Promise<Blob> {
  const { width, height } = canvas
  const jpeg = format === 'jpg' || format === 'jpeg'
  const mime = jpeg ? 'image/jpeg' : 'image/png'
  const image = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(blob => {
      // Browsers can return PNG when the requested encoder is unavailable.
      if (!blob?.size || blob.type !== mime) {
        reject(new Error('이미지를 저장할 수 없어요. 다른 형식으로 다시 시도해 주세요.'))
      } else {
        resolve(blob)
      }
    }, mime, jpeg ? 0.95 : undefined)
  })
  if (format !== 'pdf') return image

  const { jsPDF } = await import('jspdf')
  // At 150 pixels per inch, the largest 1200 × 1620 canvas fills an 8 × 10.8 inch page.
  const pointsPerPixel = 72 / 150
  const pageWidth = width * pointsPerPixel
  const pageHeight = height * pointsPerPixel
  const pdf = new jsPDF({
    unit: 'pt',
    format: [pageWidth, pageHeight],
    orientation: width > height ? 'landscape' : 'portrait',
    putOnlyUsedFonts: true,
  })
  const png = new Uint8Array(await image.arrayBuffer())
  pdf.addImage(png, 'PNG', 0, 0, pageWidth, pageHeight, undefined, 'FAST')
  return pdf.output('blob')
}
