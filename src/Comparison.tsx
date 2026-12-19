import { useId, useLayoutEffect, useRef, useState, type DragEvent, type ReactNode } from 'react'
import { drawAscii, type AsciiArt } from './asciiCanvas'
import { Icon } from './Icons'
import type { Preview } from './useImageUpload'

function AsciiCanvas({ art }: { art: AsciiArt }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    if (canvas.current) drawAscii(canvas.current, art)
  }, [art])

  return (
    <canvas ref={canvas} role="img" aria-label="흑백 아스키 아트">
      {art.lines.join('\n')}
    </canvas>
  )
}

interface ViewProps {
  title: string
  size: string
  children: ReactNode
}

function ignoreDrop(event: DragEvent) {
  event.preventDefault()
  event.stopPropagation()
}

function View({ title, size, children }: ViewProps) {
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
            {children}
          </div>
        )}
      </dialog>
    </>
  )
}

export function Comparison({ preview }: { preview: Preview }) {
  const { file, url, width, height, art } = preview
  return (
    <div className="comparison">
      <View title="원본 이미지" size={`${width} × ${height} px`}>
        <img src={url} alt={file.name} draggable="false" />
      </View>
      <View title="아스키 아트" size={`${art.columns}열 × ${art.rows}행`}>
        <AsciiCanvas art={art} />
      </View>
    </div>
  )
}
