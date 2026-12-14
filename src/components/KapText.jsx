import React from 'react'
import { splitKapRuns, hasGujaratiChars } from '../utils/kapFont'

/**
 * Renders Gujarati display text using the loaded KAP__19_.ttf font while keeping
 * ASCII punctuation, spaces, and English words in clean standard typography.
 */
export const KapText = ({ text, children, className = '' }) => {
  const source =
    text !== undefined && text !== null
      ? String(text)
      : typeof children === 'string'
        ? children
        : ''

  if (!source) return null

  if (!hasGujaratiChars(source)) {
    return className ? <span className={className}>{source}</span> : <>{source}</>
  }

  const runs = splitKapRuns(source)

  return (
    <span className={className} aria-label={source}>
      {runs.map((run, idx) =>
        run.isKap ? (
          <span key={idx} className="font-kap19" aria-hidden="true">
            {run.text}
          </span>
        ) : (
          <React.Fragment key={idx}>{run.text}</React.Fragment>
        )
      )}
    </span>
  )
}

export default KapText
