// Wskaźnik przyjazności LGBT+ w skali 1–5.
// Pozioma tęczowa "wstęga" wypełniana proporcjonalnie do oceny + słowny opis.

interface Props {
  ocena: number
  className?: string
}

const OPISY = ["", "Mało przyjazne", "Raczej neutralne", "Przyjazne", "Bardzo przyjazne", "W pełni przyjazne"]

export function RatingLGBT({ ocena, className = "" }: Props) {
  const wartosc = Math.max(1, Math.min(5, Math.round(ocena)))
  const opis = `Przyjazność dla osób LGBT+: ${wartosc} na 5 — ${OPISY[wartosc]}`

  return (
    <span className={`inline-flex items-center gap-2 ${className}`} title={opis} role="img" aria-label={opis}>
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className="h-2 w-4 rounded-full transition-opacity"
            style={{
              background: "linear-gradient(90deg, #e40303, #ff8c00, #ffed00, #008026, #004dff, #732982)",
              opacity: i < wartosc ? 1 : 0.15,
            }}
          />
        ))}
      </span>
      <span className="text-xs font-medium text-foreground">{OPISY[wartosc]}</span>
    </span>
  )
}
