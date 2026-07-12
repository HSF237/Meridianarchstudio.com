export default function Marquee({ items, layered = false }) {
  const doubled = [...items, ...items]
  return (
    <div className={`marquee ${layered ? 'marquee--layered' : ''}`.trim()} aria-hidden="true">
      <div className="marquee__track">
        {doubled.map((t, i) => (
          <span key={`${t}-${i}`} className="marquee__item">
            {t}
          </span>
        ))}
      </div>
      {layered && (
        <div className="marquee__track marquee__track--reverse">
          {doubled.map((t, i) => (
            <span key={`r-${t}-${i}`} className="marquee__item marquee__item--ghost">
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
