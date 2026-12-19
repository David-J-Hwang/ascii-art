import { useEffect, useRef, useState } from 'react'
import { validateImageFiles } from './imageFile'

interface Preview {
  file: File
  url: string
  width: number
  height: number
}

export function useImageUpload() {
  const [preview, setPreview] = useState<Preview | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const pending = useRef<AbortController | null>(null)

  useEffect(() => () => pending.current?.abort(), [])

  useEffect(() => {
    if (preview) return () => URL.revokeObjectURL(preview.url)
  }, [preview])

  function clear() {
    pending.current?.abort()
    setPreview(null)
    setError('')
    setLoading(false)
  }

  async function upload(files: File[]) {
    pending.current?.abort()
    const controller = new AbortController()
    const { signal } = controller
    pending.current = controller
    setError('')
    setLoading(true)
    let url: string | undefined
    try {
      const file = await validateImageFiles(files)
      if (signal.aborted) return

      const image = new Image()
      url = URL.createObjectURL(file)
      image.src = url
      signal.addEventListener('abort', () => image.removeAttribute('src'), { once: true })
      await image.decode()

      if (signal.aborted) return
      setPreview({ file, url, width: image.naturalWidth, height: image.naturalHeight })
      url = undefined // The preview effect now owns this URL.
    } catch (cause) {
      if (!signal.aborted) {
        setError(!url && cause instanceof Error
          ? cause.message
          : '이미지를 열 수 없어요. 파일이 손상되지 않았는지 확인해 주세요.')
      }
    } finally {
      if (url) URL.revokeObjectURL(url)
      if (!signal.aborted) {
        pending.current = null
        setLoading(false)
      }
    }
  }

  return { preview, loading, error, upload, clear }
}
