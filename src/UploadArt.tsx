import cat from '/favicon.svg'

export function UploadArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 108 68"
      shapeRendering="crispEdges"
      className="upload-art"
      fill="#241f1c"
    >
      {/* Shadow and folder back */}
      <path fill="var(--folder-shadow)" d="M22 59h63v1h5v2h-5v1H21v-1h-5v-2h6z" />
      <path d="M21 20h2v-2h21v2h3v2h2v1h33v2h2v28H24v-9h-1V33h-1v-7h-1z" />
      <path fill="#71bca6" d="M23 20h20v2h3v2h2v1h34v25H26v-8h-1V31h-1v-6h-1z" />
      <path fill="#aeefd0" d="M23 20h20v2H23z" />
      <image href={cat} x="35" y="2" width="38" height="32" />

      {/* Folder front */}
      <path d="M20 29h2v-2h64v2h2v7h-1v6h-1v6h-1v6h-1v5h-2v2H26v-2h-2v-5h-1v-6h-1v-6h-1v-6h-1z" />
      <path fill="#86ddbe" d="M22 29h64v6h-1v6h-1v6h-1v6h-1v5h-1v1H27v-1h-1v-5h-1v-6h-1v-6h-1v-6h-1z" />
      <path fill="#caffdf" d="M22 29h64v2H22zm0 2h2v4h-2zm1 4h2v6h-2zm1 6h2v6h-2z" />
      <path fill="#5ab59e" d="M84 34h2v1h-1v6h-1v6h-1v6h-1v5h-1v1H27v-2h52v-5h1v-5h1v-6h1v-6h2z" />
      <path fill="#aeefd0" d="M29 51h2v3h-2zm1-3h2v2h-2zm47-13h3v2h-3z" />

      {/* Photo label */}
      <path d="M43 37h22v17H43z" />
      <path fill="#fffbef" d="M44 38h20v15H44z" />
      <path fill="#8ac8eb" d="M46 40h16v11H46z" />
      <path fill="#fff49a" d="M56 41h3v3h-3z" />
      <path fill="#418d7d" d="M46 49h2v-2h2v-2h2v-2h2v2h2v2h2v2h2v2H46z" />
      <path fill="#236559" d="M54 51v-2h2v-1h2v-2h2v-1h2v6z" />

      {/* Paws */}
      {[34, 62].map(x => (
        <g key={x} transform={`translate(${x} 24)`}>
          <path fill="#62bca4" d="M2 7h11v4H3v-1H2z" />
          <path d="M0 2h2V0h8v2h2v6h-2v2H2V8H0z" />
          <path fill="#fff2da" d="M2 2h8v6H2z" />
          <path fill="#ecac6f" d="M2 2h8v2H2zm2 4h1v2H4zm3 0h1v2H7z" />
        </g>
      ))}

      {/* Pixel cursor */}
      <path fill="#241f1c" d="M75 42h2v2h2v2h2v2h2v2h2v2h2v2h2v2h-6v2h1v2h1v2h1v2h-3v1h-3v-2h-1v-2h-1v-2h-1v1h-2z" />
      <path fill="#fffdf6" d="M77 47h1v1h2v2h2v2h2v2h-4v3h1v2h1v2h1v2h-2v-2h-1v-2h-1v-2h-2z" />

      {/* Sparkles */}
      {[[8, 11], [88, 5], [94, 35]].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M5 0h2v3h2v2h3v2H9v2H7v3H5V9H3V7H0V5h3V3h2z" />
          <path fill="#ffbf40" d="M5 3h2v2h2v2H7v2H5V7H3V5h2z" />
        </g>
      ))}
      <path d="M8 38h2v3h3v2h-3v3H8v-3H5v-2h3zm9 12h2v2h-2zm63-32h2v2h-2zm19 8h2v2h-2z" />
    </svg>
  )
}
