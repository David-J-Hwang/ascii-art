import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, expect, test, vi } from 'vitest'
import { Header } from './Header'

afterEach(() => vi.unstubAllGlobals())

test.each([
  ['dark', '라이트 모드로 전환'],
  ['light', '다크 모드로 전환'],
  ['invalid', '다크 모드로 전환'],
  [null, '다크 모드로 전환'],
])('저장된 테마 %s에 맞춰 전환 버튼의 이름을 표시한다', (saved, label) => {
  const getItem = vi.fn(() => saved)
  vi.stubGlobal('localStorage', { getItem })
  const html = renderToStaticMarkup(<Header />)
  expect(getItem).toHaveBeenCalledWith('ascii-art:theme')
  expect(html).toContain(`aria-label="${label}"`)
})

test('저장소 접근이 차단돼도 테마 버튼을 표시한다', () => {
  vi.stubGlobal('localStorage', {
    getItem() { throw new DOMException('Access denied', 'SecurityError') },
  })
  expect(renderToStaticMarkup(<Header />)).toContain('aria-label="다크 모드로 전환"')
})
