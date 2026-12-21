import { useRef } from 'react'
import cat from '/favicon.svg'
import { GitHubIcon, Icon, Wordmark } from './Icons'

export function Header() {
  const help = useRef<HTMLDialogElement>(null)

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
        </nav>
      </div>

      <dialog ref={help} aria-labelledby="help-title" className="help-dialog" closedby="any">
        <div className="flex items-center justify-between">
          <h2 id="help-title" className="text-xl font-bold">사용 방법</h2>
          <button type="button" aria-label="닫기" onClick={() => help.current?.close()}>
            <Icon name="close" />
          </button>
        </div>
        <ol className="my-5 list-decimal space-y-3 pl-5">
          <li>파일 선택 버튼을 누르거나 이미지를 끌어다 놓으세요. PNG, JPG, JPEG, WebP 파일을 한 장씩, 최대 10 MB까지 불러올 수 있어요.</li>
          <li>원본과 흑백 아스키 아트를 비교하세요. 각각의 이미지를 누르면 확대되고, 실제 크기와 화면 맞춤을 전환할 수 있어요.</li>
          <li>배경색을 고르면 문자색이 자동으로 정해져요. 색상 코드를 눌러 원하는 색을 직접 고를 수도 있어요.</li>
          <li>PNG, JPG, JPEG, PDF 중 하나를 골라 다운로드하세요. 투명 배경은 PNG에서만 쓸 수 있어요.</li>
          <li>이미지 변경으로 다른 파일을 열거나 초기화로 처음 화면으로 돌아갈 수 있어요.</li>
        </ol>
        <p className="text-sm text-stone-600">
          어두운 곳은 촘촘한 문자로, 밝은 곳은 성긴 문자로 표현해요.
          투명한 부분은 공백으로 남기고, 움직이는 이미지는 첫 장면만 변환해요.
        </p>
      </dialog>
    </header>
  )
}
