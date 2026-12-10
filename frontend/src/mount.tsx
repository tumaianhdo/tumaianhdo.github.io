import { createRoot } from 'react-dom/client'

import { GlassButton } from './components/liquid-glass/glass-button'

/**
 * Fallback tint if the mount container doesn't expose `--glass-info` (e.g. in a test
 * environment with no compiled Jekyll/Sass stylesheet loaded). On the real site this is
 * always overridden by the `--glass-info` custom property set from `$info` in
 * `_sass/elements.scss`, so the two stay in sync without duplicating the hex code here.
 */
const FALLBACK_TINT = '#308cbc'

function readTint(container: HTMLElement): string {
  const value = getComputedStyle(container).getPropertyValue('--glass-info').trim()
  return value || FALLBACK_TINT
}

/**
 * The one seam this feature adds: given a container holding the fallback "Download PDF"
 * anchor, read its `href`, `target`, `rel`, label text and icon class from the existing
 * markup, then render the real `GlassButton` (tinted glass) in its place over an anchor
 * carrying those same values. If the container holds no anchor, this is a no-op and the
 * container's existing content (the fallback) is left untouched.
 */
export function mountGlassDownloadButton(container: HTMLElement): void {
  const anchor = container.querySelector('a')
  if (!anchor) return

  const href = anchor.getAttribute('href') ?? ''
  const target = anchor.getAttribute('target') ?? undefined
  const rel = anchor.getAttribute('rel') ?? undefined
  const label = anchor.textContent?.trim() ?? ''
  const iconClassName = anchor.querySelector('i')?.getAttribute('class') ?? undefined

  const tint = readTint(container)

  createRoot(container).render(
    <GlassButton asChild material="tinted" pull>
      <a href={href} target={target} rel={rel} style={{ backgroundColor: tint }}>
        {iconClassName && <i className={iconClassName} aria-hidden="true" />}
        {label}
      </a>
    </GlassButton>,
  )
}
