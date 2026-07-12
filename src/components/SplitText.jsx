import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'

export default function SplitText({
  text,
  as: Tag = 'span',
  className = '',
  staggerMs = 55,
  startDelayMs = 0,
  ...rest
}) {
  const reducedMotion = usePrefersReducedMotion()

  if (reducedMotion) {
    return (
      <Tag className={className} {...rest}>
        {text}
      </Tag>
    )
  }

  const words = String(text).split(' ')

  return (
    <Tag className={`split-text ${className}`.trim()} {...rest}>

      {words.map((word, i) => (
        <span className="split-text__wrap" key={i}>
          <span className="split-text__word" style={{ animationDelay: `${startDelayMs + i * staggerMs}ms` }}>
            {word}
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}
