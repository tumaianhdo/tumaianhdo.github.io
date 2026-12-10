import { screen } from '@testing-library/dom'
import { describe, expect, it } from 'vitest'

import { mountGlassDownloadButton } from './mount'

function renderFallback(html: string): HTMLElement {
  const container = document.createElement('div')
  container.innerHTML = html
  document.body.appendChild(container)
  return container
}

describe('mountGlassDownloadButton', () => {
  it('preserves href, target, rel and label from the fallback anchor', () => {
    const container = renderFallback(
      '<a href="/assets/resume.pdf" target="_blank" rel="noopener noreferrer">' +
        '<i class="fa fa-fw fa-download" aria-hidden="true"></i> Download PDF</a>',
    )

    mountGlassDownloadButton(container)

    const link = screen.getByRole('link', { name: 'Download PDF' })
    expect(link).toHaveAttribute('href', '/assets/resume.pdf')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('preserves a different href/target/label unchanged', () => {
    const container = renderFallback('<a href="https://example.com/other.pdf" target="_self">Other Label</a>')

    mountGlassDownloadButton(container)

    const link = screen.getByRole('link', { name: 'Other Label' })
    expect(link).toHaveAttribute('href', 'https://example.com/other.pdf')
    expect(link).toHaveAttribute('target', '_self')
  })

  it('leaves the container untouched when there is no fallback anchor', () => {
    const container = renderFallback('<span>no link here</span>')

    mountGlassDownloadButton(container)

    expect(container.querySelector('a')).toBeNull()
    expect(container.textContent).toBe('no link here')
  })
})
