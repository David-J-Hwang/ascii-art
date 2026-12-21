const paths = {
  moon: 'M20.8 13.3A9 9 0 0 1 10.7 3.2a9 9 0 1 0 10.1 10.1Z',
  sun: 'M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
  check: 'M4 12l5 5L20 6',
  down: 'm6 9 6 6 6-6',
  expand: 'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4.8 2.4C12.6 12.2 12 12.5 12 14m0 3h.01',
  upload: 'M12 15V3m-5 5 5-5 5 5M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5',
  lock: 'M7 10V7a5 5 0 0 1 10 0v3M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Zm6 5v2',
  close: 'M6 6l12 12M18 6 6 18',
  reset: 'M3 5v6h6M3 11a9 9 0 1 1 2 7',
  error: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 7v6m0 4h.01',
  image: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM3 17l5-5 4 4 4-5 5 6M10 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z',
}

export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg
      aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}

export function Wordmark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 8" fill="currentColor" className="wordmark">
      <path id="letter-a" fillRule="evenodd" d="M0 8V2h1V1h1V0h3v1h1v1h1v6H5V6H2v2zm2-4h3V2H2z" />
      <path d="M9 0h5v1h1v1h-5v1h4v1h1v3h-1v1H9V7H8V6h5V5H9V4H8V1h1zM17 0h5v1h1v2h-2V2h-3v4h3V5h2v2h-1v1h-5V7h-1V1h1z" />
      <path id="letter-i" d="M24 0h6v2h-2v4h2v2h-6V6h2V2h-2z" />
      <use href="#letter-i" x="7" />
      <use href="#letter-a" x="41" />
      <path d="M49 2h2v1h1V2h3v2h-3v1h-1v3h-2zM56 0h2v2h2v2h-2v2h2v2h-3V7h-1z" />
    </svg>
  )
}

export function GitHubIcon() {
  return (
    <svg aria-hidden="true" width="21" height="21" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.88.31-1.6.82-2.16-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.16 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  )
}
