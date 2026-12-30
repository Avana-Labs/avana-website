import { useId } from "react"
import type { AppLocale } from "@/i18n/locales"

/** A five-point star centred on (cx, cy) with outer radius r. */
function star(cx: number, cy: number, r: number): string {
  const points: string[] = []
  for (let i = 0; i < 10; i += 1) {
    const radius = i % 2 === 0 ? r : r * 0.4
    const angle = (Math.PI / 5) * i - Math.PI / 2
    points.push(`${(cx + radius * Math.cos(angle)).toFixed(2)} ${(cy + radius * Math.sin(angle)).toFixed(2)}`)
  }
  return `M${points.join("L")}Z`
}

function stripes(colors: readonly string[], vertical = false): React.JSX.Element {
  const size = 24 / colors.length
  return (
    <>
      {colors.map((fill, index) =>
        vertical ? (
          <rect key={index} x={index * size} width={size} height="24" fill={fill} />
        ) : (
          <rect key={index} y={index * size} width="24" height={size} fill={fill} />
        ),
      )}
    </>
  )
}

function UnitedStates(): React.JSX.Element {
  return (
    <>
      <rect width="24" height="24" fill="#fff" />
      {[0, 4, 8, 12, 16, 20].map((y) => (
        <rect key={y} y={y} width="24" height="2" fill="#d94b5a" />
      ))}
      <rect width="11" height="10" fill="#28407a" />
      {[2, 5, 8].flatMap((y) =>
        [2.2, 5.3, 8.4].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="0.55" fill="#fff" />),
      )}
    </>
  )
}

function Korea(): React.JSX.Element {
  const bars = (x: number, y: number, angle: number) => (
    <g transform={`rotate(${angle} ${x} ${y})`} stroke="#111827" strokeWidth="0.9">
      <path d={`M${x - 2} ${y - 1.3}h4M${x - 2} ${y}h4M${x - 2} ${y + 1.3}h4`} />
    </g>
  )
  return (
    <>
      <rect width="24" height="24" fill="#fff" />
      <path d="M8 12a4 4 0 0 1 8 0z" fill="#cd2e3a" />
      <path d="M8 12a4 4 0 0 0 8 0z" fill="#0047a0" />
      <circle cx="10" cy="12" r="2" fill="#cd2e3a" />
      <circle cx="14" cy="12" r="2" fill="#0047a0" />
      {bars(6.2, 6.6, -55)}
      {bars(17.8, 6.6, 55)}
      {bars(6.2, 17.4, 55)}
      {bars(17.8, 17.4, -55)}
    </>
  )
}

/** Each language's flag, drawn round like the app's language menu (English shows the US flag). */
const FLAGS: Record<AppLocale, () => React.JSX.Element> = {
  en: UnitedStates,
  "zh-CN": () => (
    <>
      <rect width="24" height="24" fill="#de1f3f" />
      <path d={star(7, 8.6, 3)} fill="#f6d04d" />
    </>
  ),
  "zh-TW": () => (
    <>
      <rect width="24" height="24" fill="#de1f3f" />
      <rect width="12.5" height="12" fill="#1f2f9a" />
      <circle cx="6.8" cy="6.6" r="2.9" fill="#fff" />
      <circle cx="6.8" cy="6.6" r="2" fill="#1f2f9a" />
      <circle cx="6.8" cy="6.6" r="1.6" fill="#fff" />
    </>
  ),
  hi: () => (
    <>
      {stripes(["#f59e42", "#fff", "#1f8b3c"])}
      <circle cx="12" cy="12" r="1.7" fill="none" stroke="#2451b2" strokeWidth="1" />
    </>
  ),
  es: () => (
    <>
      <rect width="24" height="24" fill="#c60b1e" />
      <rect y="6" width="24" height="12" fill="#ffc400" />
    </>
  ),
  ar: () => (
    <>
      <rect width="24" height="24" fill="#006c35" />
      <rect x="6" y="9" width="12" height="1.4" rx="0.7" fill="#fff" />
      <rect x="6" y="14" width="11" height="1" rx="0.5" fill="#fff" />
      <rect x="16.5" y="13.4" width="1" height="2.2" fill="#fff" />
    </>
  ),
  fr: () => stripes(["#1f4ba5", "#fff", "#e1343f"], true),
  bn: () => (
    <>
      <rect width="24" height="24" fill="#006a4e" />
      <circle cx="10.8" cy="12" r="4.8" fill="#f42a41" />
    </>
  ),
  pt: () => (
    <>
      <rect width="24" height="24" fill="#da291c" />
      <rect width="9.6" height="24" fill="#046a38" />
      <circle cx="9.6" cy="12" r="3.2" fill="#ffe000" />
      <circle cx="9.6" cy="12" r="1.9" fill="#da291c" />
    </>
  ),
  ru: () => stripes(["#fff", "#1c57a7", "#d52b1e"]),
  ur: () => (
    <>
      <rect width="24" height="24" fill="#01411c" />
      <rect width="6" height="24" fill="#fff" />
      <circle cx="14.6" cy="12.4" r="4.6" fill="#fff" />
      <circle cx="16" cy="11.2" r="4" fill="#01411c" />
      <path d={star(17.4, 9.6, 1.5)} fill="#fff" />
    </>
  ),
  id: () => stripes(["#e11d2e", "#fff"]),
  de: () => stripes(["#1f1f1f", "#dd2c2c", "#f5c518"]),
  ja: () => (
    <>
      <rect width="24" height="24" fill="#fff" />
      <circle cx="12" cy="12" r="4.1" fill="#d61f2c" />
    </>
  ),
  fa: () => (
    <>
      {stripes(["#239f40", "#fff", "#da0000"])}
      <circle cx="12" cy="12" r="1.8" fill="none" stroke="#da0000" strokeWidth="0.9" />
    </>
  ),
  sw: () => (
    <>
      {stripes(["#1f1f1f", "#bb0000", "#006600"])}
      <rect y="7.6" width="24" height="0.8" fill="#fff" />
      <rect y="15.6" width="24" height="0.8" fill="#fff" />
      <ellipse cx="12" cy="12" rx="2.6" ry="5" fill="#bb0000" />
      <ellipse cx="12" cy="12" rx="1" ry="3.6" fill="#1f1f1f" />
    </>
  ),
  vi: () => (
    <>
      <rect width="24" height="24" fill="#da251d" />
      <path d={star(12, 12.4, 5)} fill="#ffcd00" />
    </>
  ),
  tr: () => (
    <>
      <rect width="24" height="24" fill="#e30a17" />
      <circle cx="10" cy="12" r="5" fill="#fff" />
      <circle cx="11.3" cy="12" r="4" fill="#e30a17" />
      <path d={star(17.2, 12, 2.4)} fill="#fff" transform="rotate(-18 17.2 12)" />
    </>
  ),
  ko: Korea,
  ha: () => stripes(["#008751", "#fff", "#008751"], true),
  it: () => stripes(["#009246", "#fff", "#ce2b37"], true),
  th: () => (
    <>
      <rect width="24" height="24" fill="#a51931" />
      <rect y="4" width="24" height="16" fill="#f4f5f8" />
      <rect y="8" width="24" height="8" fill="#2d2a4a" />
    </>
  ),
  pl: () => stripes(["#fff", "#dc143c"]),
  uk: () => stripes(["#0057b7", "#ffd700"]),
  nl: () => stripes(["#ae1c28", "#fff", "#21468b"]),
  he: () => (
    <>
      <rect width="24" height="24" fill="#fff" />
      <rect y="3.4" width="24" height="2.6" fill="#0038b8" />
      <rect y="18" width="24" height="2.6" fill="#0038b8" />
      <path
        d="M12 8.2l3.3 5.7H8.7zM12 15.8l-3.3-5.7h6.6z"
        fill="none"
        stroke="#0038b8"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
    </>
  ),
}

export function LanguageFlag({ code, className = "size-4" }: { code: AppLocale; className?: string }): React.JSX.Element {
  // Its own clip id, so two menus on one page never share one.
  const clip = `lang-flag-${code}-${useId().replace(/:/g, "")}`
  const Flag = FLAGS[code]
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <defs>
        <clipPath id={clip}>
          <circle cx="12" cy="12" r="10" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <Flag />
      </g>
      {/* Keeps the white flags (Japan, Poland, Israel) round on a white menu. */}
      <circle cx="12" cy="12" r="10" fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="1" />
    </svg>
  )
}
