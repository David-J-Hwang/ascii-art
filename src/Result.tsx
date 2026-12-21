import { useState, type ReactNode } from 'react'
import { Comparison } from './Comparison'
import { Icon } from './Icons'
import { textColor } from './asciiCanvas'
import { downloadBlob, encodeCanvas, exportName, type ExportFormat } from './exportFile'
import type { Preview } from './useImageUpload'

const swatches = [
  ['흰색', '#ffffff'],
  ['먹색', '#24221f'],
  ['살구색', '#ffd6b6'],
  ['민트색', '#b4efda'],
  ['연보라색', '#d6cbff'],
] as const

interface ResultProps {
  preview: Preview
  loading: boolean
  children: ReactNode
}

export function Result({ preview, loading, children }: ResultProps) {
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null)
  const [color, setColor] = useState('#ffffff')
  const [transparent, setTransparent] = useState(false)
  const [format, setFormat] = useState<ExportFormat>('png')
  const [downloadState, setDownloadState] = useState<{ url: string, status: 'saving' | 'failed' } | null>(null)
  const status = downloadState?.url === preview.url ? downloadState.status : null
  const saving = status === 'saving'
  const background = transparent ? null : color

  function chooseColor(value: string) {
    setColor(value)
    setTransparent(false)
  }

  async function download() {
    if (!canvas || saving || loading) return
    setDownloadState({ url: preview.url, status: 'saving' })
    try {
      const blob = await encodeCanvas(canvas, format)
      // Resetting or replacing the image unmounts the captured canvas.
      if (!canvas.isConnected) return
      downloadBlob(blob, exportName(preview.file.name, format))
      setDownloadState(null)
    } catch {
      if (canvas.isConnected) setDownloadState({ url: preview.url, status: 'failed' })
    }
  }

  return (
    <>
      <Comparison key={preview.url} preview={preview} background={background} onReady={setCanvas} />
      {preview.art.lines.every(line => !line.trim()) && (
        <p className="mt-4 text-sm text-stone-600">
          이미지가 투명하거나 흰색에 가까워 결과가 모두 공백으로 표시돼요.
        </p>
      )}
      {children}
      <fieldset className="export-bar" disabled={saving}>
        <legend className="sr-only">저장 설정</legend>
        <div className="background-controls">
          <span>배경색</span>
          <div className="swatches">
            {swatches.map(([name, value]) => (
              <button
                type="button"
                key={value}
                title={name}
                aria-label={`${name} 배경`}
                aria-pressed={background === value}
                onClick={() => chooseColor(value)}
              >
                <span style={{ backgroundColor: value, color: textColor(value) }}>
                  {background === value && <Icon name="check" size={17} />}
                </span>
              </button>
            ))}
          </div>
          <label className="custom-color" title="배경색 직접 선택">
            <input
              type="color"
              aria-label="배경색 직접 선택"
              value={color}
              onChange={event => chooseColor(event.target.value)}
            />
            <span style={{ backgroundColor: color }} />
            {color.toUpperCase()}
          </label>
          <label className="transparency">
            <input
              type="checkbox"
              disabled={format !== 'png'}
              checked={transparent}
              onChange={event => setTransparent(event.target.checked)}
            />
            투명 배경 <span>(PNG)</span>
          </label>
        </div>
        <div className="save-controls">
          <label className="format">
            <select
              aria-label="저장 형식"
              value={format}
              onChange={event => {
                setFormat(event.target.value as ExportFormat)
                setTransparent(false)
              }}
            >
              <option value="png">PNG</option>
              <option value="jpg">JPG</option>
              <option value="jpeg">JPEG</option>
              <option value="pdf">PDF</option>
            </select>
            <Icon name="down" size={18} />
          </label>
          <button type="button" className="action primary" disabled={!canvas || loading || saving} onClick={download}>
            <Icon name="download" size={19} />
            {saving ? '저장 중…' : '다운로드'}
          </button>
        </div>
      </fieldset>
      {status === 'failed' && (
        <p className="error" role="alert">
          <Icon name="error" size={18} />파일을 저장할 수 없어요. 다시 시도하거나 다른 형식을 선택해 주세요.
        </p>
      )}
    </>
  )
}
