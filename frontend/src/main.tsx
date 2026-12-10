import { StrictMode, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'
import { mountGlassDownloadButton } from './mount'

/**
 * Local dev preview only (`npm run dev`): renders the same fallback markup the résumé page
 * ships, then upgrades it the same way `entry.tsx` does on the real site, so the glass look
 * can be eyeballed without a Jekyll build.
 */
function Preview() {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (ref.current) mountGlassDownloadButton(ref.current)
  }, [])

  return (
    <div style={{ padding: '4rem', background: '#1f2430' }}>
      <span className="glass-download-mount" data-glass-mount="download-pdf" ref={ref}>
        <a className="btn zoombtn" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
          <i className="fa fa-fw fa-download" aria-hidden="true" /> Download PDF
        </a>
      </span>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Preview />
  </StrictMode>,
)
