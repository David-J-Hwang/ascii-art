import { useEffect, useRef, useState, type DragEvent } from 'react'
import { Comparison } from './Comparison'
import { Header } from './Header'
import { Icon } from './Icons'
import { UploadArt } from './UploadArt'
import { ACCEPTED_IMAGES } from './imageFile'
import { useImageUpload } from './useImageUpload'

function fileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 ** 2) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / 1024 ** 2).toFixed(1)} MB`
}

function isFileDrag(event: DragEvent) {
  return event.dataTransfer.types.includes('Files')
}

export default function App() {
  const picker = useRef<HTMLInputElement>(null)
  const selectButton = useRef<HTMLButtonElement>(null)
  const [dragging, setDragging] = useState(false)
  const { preview, loading, error, upload, clear } = useImageUpload()

  // Keep keyboard focus in the workspace when the old controls disappear.
  const hasPreview = Boolean(preview)
  const hadPreview = useRef(false)
  useEffect(() => {
    if (hasPreview !== hadPreview.current && document.activeElement === document.body) {
      selectButton.current?.focus({ preventScroll: true })
    }
    hadPreview.current = hasPreview
  }, [hasPreview])

  function onDragOver(event: DragEvent) {
    if (!isFileDrag(event)) return
    event.preventDefault()
    event.dataTransfer.dropEffect = 'copy'
    setDragging(true)
  }

  function onDragLeave(event: DragEvent) {
    if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) return
    setDragging(false)
  }

  function onDrop(event: DragEvent) {
    event.preventDefault()
    setDragging(false)
    if (isFileDrag(event)) void upload(Array.from(event.dataTransfer.files))
  }

  function openPicker() {
    picker.current?.click()
  }

  return (
    <div className="page" onDragOver={event => event.preventDefault()} onDrop={event => event.preventDefault()}>
      <Header />
      <main className="workspace" onDragOver={onDragOver} onDragLeave={onDragLeave} onDrop={onDrop}>
        <section className={preview ? 'window has-result' : 'window'} aria-labelledby="window-title">
          <div className="title-bar">
            <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
            <h2 id="window-title">{preview ? '변환 결과' : '흑백 아스키 아트 변환기'}</h2>
            <span className="window-lines" aria-hidden="true" />
          </div>

          <input
            ref={picker}
            type="file"
            accept={ACCEPTED_IMAGES}
            hidden
            aria-label="이미지 파일"
            onChange={event => {
              const files = Array.from(event.currentTarget.files ?? [])
              event.currentTarget.value = ''
              if (files.length) void upload(files)
            }}
          />

          <div className="panel" aria-busy={loading}>
            {preview ? (
              <>
                <Comparison preview={preview} />
                {preview.art.lines.every(line => !line.trim()) && (
                  <p className="mt-4 text-sm text-stone-600">
                    이미지가 투명하거나 흰색에 가까워 결과가 모두 공백으로 표시돼요.
                  </p>
                )}
                <div className="file-bar">
                  <div className="flex min-w-0 items-center gap-3">
                    <Icon name="image" size={24} />
                    <div className="min-w-0">
                      <p className="truncate font-bold" title={preview.file.name}>{preview.file.name}</p>
                      <p className="mt-1 font-mono text-sm text-stone-600">
                        {preview.file.name.split('.').pop()?.toUpperCase()} · {fileSize(preview.file.size)}
                      </p>
                    </div>
                  </div>
                  <div className="actions">
                    <button type="button" className="action" onClick={clear}>
                      <Icon name="reset" size={18} />초기화
                    </button>
                    <button type="button" ref={selectButton} className="action primary" onClick={openPicker}>
                      <Icon name="upload" size={18} />이미지 변경
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <button
                type="button"
                ref={selectButton}
                className="dropzone"
                aria-label="파일 선택"
                aria-describedby="formats"
                onClick={openPicker}
              >
                <UploadArt />
                <span className="upload-title pointer-coarse:hidden">이미지를 끌어다 놓으세요</span>
                <span className="upload-title hidden pointer-coarse:inline">이미지를 선택하세요</span>
                <span id="formats">PNG, JPG, JPEG, WebP <span aria-hidden="true">·</span> 최대 10 MB</span>
                <span className="action primary"><Icon name="upload" size={21} />파일 선택</span>
              </button>
            )}

            {dragging && (
              <div className="drop-overlay">
                <Icon name="upload" size={38} />여기에 이미지를 놓으세요
              </div>
            )}
            {error && (
              <p className="error" role="alert"><Icon name="error" size={18} />{error}</p>
            )}
          </div>
        </section>
        <p role="status" className={loading ? 'status' : 'sr-only'}>
          {loading ? '아스키 아트로 변환하는 중…' : !error && preview && `${preview.file.name} 변환이 완료됐어요.`}
        </p>
        <p className="privacy">
          <Icon name="lock" size={16} />
          이미지는 브라우저에서만 처리돼요.
        </p>
      </main>
    </div>
  )
}
