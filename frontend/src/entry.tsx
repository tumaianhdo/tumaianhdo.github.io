import './index.css'

import { mountGlassDownloadButton } from './mount'

/** Matches the `data-glass-mount` attribute the résumé page's mount container carries. */
const MOUNT_SELECTOR = '[data-glass-mount="download-pdf"]'

function mountAll(): void {
  document.querySelectorAll<HTMLElement>(MOUNT_SELECTOR).forEach(mountGlassDownloadButton)
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountAll)
} else {
  mountAll()
}
