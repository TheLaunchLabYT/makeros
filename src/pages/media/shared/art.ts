/** Lightweight generated artwork (inline SVG data URIs). No network, no image files. */
const cache = new Map<string, string>()

export function makeArt(hue: number, variant = 0, ratio: 'square' | 'wide' = 'square'): string {
  const key = `${hue}:${variant}:${ratio}`
  const hit = cache.get(key)
  if (hit) return hit
  const w = ratio === 'square' ? 200 : 320
  const h = ratio === 'square' ? 200 : 180
  const bg = `hsl(${hue} 32% 24%)`
  const mid = `hsl(${(hue + 24) % 360} 40% 38%)`
  const hi = `hsl(${(hue + 340) % 360} 55% 62%)`
  const shapes = [
    `<circle cx="${w * 0.62}" cy="${h * 0.4}" r="${h * 0.3}" fill="${mid}"/><circle cx="${w * 0.36}" cy="${h * 0.7}" r="${h * 0.14}" fill="${hi}"/>`,
    `<rect x="${w * 0.18}" y="${h * 0.2}" width="${w * 0.4}" height="${h * 0.6}" rx="10" fill="${mid}"/><rect x="${w * 0.46}" y="${h * 0.36}" width="${w * 0.36}" height="${h * 0.4}" rx="10" fill="${hi}" opacity=".85"/>`,
    `<path d="M0 ${h * 0.75} Q ${w * 0.3} ${h * 0.35} ${w * 0.6} ${h * 0.7} T ${w} ${h * 0.5} V ${h} H0Z" fill="${mid}"/><circle cx="${w * 0.74}" cy="${h * 0.26}" r="${h * 0.12}" fill="${hi}"/>`,
    `<polygon points="${w * 0.15},${h * 0.85} ${w * 0.45},${h * 0.2} ${w * 0.75},${h * 0.85}" fill="${mid}"/><polygon points="${w * 0.42},${h * 0.85} ${w * 0.7},${h * 0.35} ${w * 0.95},${h * 0.85}" fill="${hi}" opacity=".8"/>`,
  ]
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${bg}"/>${shapes[variant % shapes.length]}</svg>`
  const uri = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
  cache.set(key, uri)
  return uri
}
