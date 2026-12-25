import s from "./lp.module.css"

export const LOGO_LEFT = "M58 0H116V402H58V61L1 102V42Z"
export const LOGO_RIGHT = "M416 0H467L517 42V102L467 61V402H416Z"
export const LOGO_PANES = [
  [180, 7],
  [267, 7],
  [180, 94],
  [267, 94],
]

export function Logo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 518 402" width="34" height="26.4" fill="currentColor">
      <path d={LOGO_LEFT} />
      <path d={LOGO_RIGHT} />
      {LOGO_PANES.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="70" height="70" />
      ))}
    </svg>
  )
}

export function Arrow({ external = false }: { external?: boolean }) {
  return (
    <svg
      className={s.arrow}
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d={external ? "M7 17L17 7M8 7H17V16" : "M4 12H19M13 6L19 12L13 18"} />
    </svg>
  )
}
