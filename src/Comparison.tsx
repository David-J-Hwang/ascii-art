import { useCallback, useId, useLayoutEffect, useRef, useState, type DragEvent, type ReactNode } from 'react'
import { drawAscii, type AsciiArt } from './asciiCanvas'
import { Icon } from './Icons'
import type { Preview } from './useImageUpload'

interface CanvasProps {
  background: string | null
  onReady?: (canvas: HTMLCanvasElement | null) => void
}

function AsciiCanvas({ art, background, onReady }: CanvasProps & { art: AsciiArt }) {
  const [failed, setFailed] = useState(false)
  const paint = useCallback((canvas: HTMLCanvasElement | null) => {
    if (!canvas) return
    if (!drawAscii(canvas, art, background)) {
      setFailed(true)
      return
    }
    onReady?.(canvas)
    return () => onReady?.(null)
  }, [art, background, onReady])

  if (failed) {
    return <span role="alert" className="error">결과를 표시할 수 없어요. 이미지를 다시 불러와 주세요.</span>
  }

  return (
    <canvas ref={paint} role="img" aria-label="흑백 아스키 아트" data-transparent={background === null}>
      {art.lines.join('\n')}
    </canvas>
  )
}

interface ViewProps {
  title: string
  size: string
  children: ReactNode
  detail?: ReactNode
}

function ignoreDrop(event: DragEvent) {
  event.preventDefault()
  event.stopPropagation()
}

function View({ title, size, children, detail = children }: ViewProps) {
  const sizeId = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState<'fit' | 'actual' | null>(null)

  useLayoutEffect(() => {
    const area = viewport.current
    if (!area || zoom !== 'actual') return
    area.scrollLeft = (area.scrollWidth - area.clientWidth) / 2
    area.scrollTop = (area.scrollHeight - area.clientHeight) / 2
  }, [zoom])

  return (
    <>
      <button
        type="button"
        className="comparison-view"
        aria-label={`${title} 확대`}
        aria-describedby={sizeId}
        aria-haspopup="dialog"
        onClick={() => {
          setZoom('fit')
          dialog.current?.showModal()
        }}
      >
        <span className="view-header">
          <strong>{title}</strong>
          <span className="view-size" id={sizeId}>{size}</span>
          <Icon name="expand" size={18} />
        </span>
        <span className="image-stage">{children}</span>
      </button>
      <dialog
        ref={dialog}
        aria-label={`${title} 확대`}
        closedby="any"
        className="detail-dialog"
        onClose={() => setZoom(null)}
        onDragOver={ignoreDrop}
        onDrop={ignoreDrop}
      >
        <div className="view-header">
          <strong>{title}</strong>
          <span className="view-size">{size}</span>
          <button type="button" className="zoom-toggle"
            onClick={() => setZoom(zoom === 'fit' ? 'actual' : 'fit')}>
            {zoom === 'fit' ? '실제 크기' : '화면 맞춤'}
          </button>
          <button type="button" aria-label="닫기" onClick={() => dialog.current?.close()}>
            <Icon name="close" />
          </button>
        </div>
        {zoom && (
          <div ref={viewport} className={`detail-image ${zoom}`} tabIndex={zoom === 'actual' ? 0 : undefined}>
            {detail}
          </div>
        )}
      </dialog>
    </>
  )
}

export function Comparison({ preview, background, onReady }: CanvasProps & { preview: Preview }) {
  const { file, url, width, height, art } = preview
  return (
    <div className="comparison">
      <View title="원본 이미지" size={`${width} × ${height} px`}>
        <img src={url} alt={file.name} draggable="false" />
      </View>
      <View
        title="아스키 아트"
        size={`${art.columns}열 × ${art.rows}행`}
        detail={<AsciiCanvas art={art} background={background} />}
      >
        <AsciiCanvas art={art} background={background} onReady={onReady} />
      </View>
    </div>
  )
}
