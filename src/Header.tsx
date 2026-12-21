import { useRef } from 'react'
import cat from '/favicon.svg'
import { GitHubIcon, Icon, Wordmark } from './Icons'
import { useTheme } from './useTheme'

export function Header() {
  const help = useRef<HTMLDialogElement>(null)
  const { theme, toggleTheme } = useTheme()
  const themeAction = theme === 'light' ? '다크 모드로 전환' : '라이트 모드로 전환'

  return (
    <header className="site-header">
      <div className="header-content">
        <h1 className="flex items-center gap-2.5">
          <img src={cat} alt="" className="brand-cat" />
          <Wordmark />
          <span className="sr-only">ASCII Art</span>
        </h1>
        <nav className="flex items-center" aria-label="프로젝트">
          <button type="button" aria-label="사용 방법" onClick={() => help.current?.showModal()}>
            <Icon name="help" />
            <span className="hidden sm:inline">사용 방법</span>
          </button>
          <span className="divider" aria-hidden="true" />
          <a href="https://github.com/David-J-Hwang/ascii-art" aria-label="GitHub 저장소"
            target="_blank" rel="noreferrer">
            <GitHubIcon />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <button type="button" className="theme-toggle" aria-label={themeAction}
            title={themeAction} onClick={toggleTheme}>
            <Icon name={theme === 'light' ? 'moon' : 'sun'} size={21} />
          </button>
        </nav>
      </div>

      <dialog ref={help} aria-labelledby="help-title" className="help-dialog" closedby="any">
        <div className="help-heading flex items-center justify-between">
          <h2 id="help-title" className="text-xl font-bold">사용 방법</h2>
          <button type="button" aria-label="닫기" onClick={() => help.current?.close()}>
            <Icon name="close" />
          </button>
        </div>
        <ol className="my-4 list-decimal space-y-3 pl-5">
          <li>이미지를 선택하거나 끌어다 놓으세요. PNG, JPG, JPEG, WebP 파일을 한 장씩 최대 10 MB까지 열 수 있어요.</li>
          <li>원본이나 결과를 눌러 실제 크기 또는 화면 맞춤으로 보세요.</li>
          <li>배경색에 따라 문자색이 바뀌어요. 색상 코드를 누르면 배경색을 직접 고를 수 있어요.</li>
          <li>PNG, JPG, JPEG, PDF로 저장하세요. 투명 배경은 PNG만 지원해요.</li>
          <li>이미지 변경으로 다른 파일을 열거나 초기화로 처음 화면으로 돌아가세요.</li>
        </ol>
        <p className="text-sm muted">
          어두울수록 촘촘한 문자로 표현해요.
          투명한 부분은 공백으로 남기고, 움직이는 이미지는 첫 장면만 변환해요.
        </p>
        <p className="mt-2 text-sm muted">상단의 달이나 해 버튼으로 테마를 바꿔도 결과물의 색은 그대로예요.</p>
      </dialog>
    </header>
  )
}
