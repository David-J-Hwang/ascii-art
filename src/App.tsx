const cat = String.raw`      /\_____/\
     /  .   .  \
    ( ==  ^  == )    __
     )         (    (  )
    (           )  /  /
   ( (  )   (  ) )/  /
  (__(__)___(__)__)_/`

export default function App() {
  return (
    <main className="grid min-h-dvh place-items-center bg-stone-50 px-6 py-12 text-center text-stone-950">
      <div>
        <pre
          aria-hidden="true"
          className="mx-auto w-fit text-left font-mono text-base leading-tight font-bold text-teal-700 sm:text-xl"
        >
          {cat}
        </pre>
        <h1 className="mt-8 font-mono text-5xl font-bold tracking-tight sm:text-6xl">
          ASCII Art
        </h1>
        <p className="mt-4 text-pretty break-keep text-stone-600">
          이미지를 문자로 그리는 변환기를 준비하고 있어요.
        </p>
        <a
          href="https://github.com/David-J-Hwang/ascii-art#readme"
          className="mt-8 inline-block rounded-sm text-sm font-semibold underline underline-offset-4 hover:text-teal-700 focus-visible:outline-offset-4"
        >
          GitHub에서 개발 계획 보기 <span aria-hidden="true">↗</span>
        </a>
      </div>
    </main>
  )
}
