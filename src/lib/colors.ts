/**
 * Returns '#1a1a1a' (dark) or '#ffffff' (white) depending on
 * which has better contrast against the given hex background.
 */
export function getContrastText(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.55 ? '#1a1a1a' : '#ffffff'
}

/**
 * Returns a darkened version of the hex color for use as text
 * on light backgrounds (e.g. opleiding tags).
 */
export function getDarkerShade(hex: string, factor = 0.65): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  const dr = Math.round(r * factor).toString(16).padStart(2, '0')
  const dg = Math.round(g * factor).toString(16).padStart(2, '0')
  const db = Math.round(b * factor).toString(16).padStart(2, '0')
  return `#${dr}${dg}${db}`
}

/**
 * Returns a subtle but visible background tint for tags/badges.
 * Uses 18% opacity equivalent mixed with white.
 */
export function getTagBackground(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  const mix = 0.15
  const mr = Math.round(r * mix + 255 * (1 - mix))
  const mg = Math.round(g * mix + 255 * (1 - mix))
  const mb = Math.round(b * mix + 255 * (1 - mix))
  return `rgb(${mr}, ${mg}, ${mb})`
}
