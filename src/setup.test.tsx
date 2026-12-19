import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import App from './App'

test('React로 프로젝트 제목을 렌더링한다', () => {
  expect(renderToStaticMarkup(<App />)).toContain('ASCII Art')
})

test('jsPDF를 필요할 때 로드해 PDF를 생성한다', async () => {
  const { jsPDF } = await import('jspdf')
  const document = new jsPDF()
  expect(document.output().startsWith('%PDF-')).toBe(true)
})
