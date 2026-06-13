// Wskaźnik przyjazności LGBT+ w skali 1–5.
// Pozioma tęczowa "wstęga" wypełniana proporcjonalnie do oceny + słowny opis.

interface Props {
  ocena: number
  className?: string
}

const OPISY = ["", "Mało przyjazne", "Raczej neutralne", "Przyjazne", "Bardzo przyjazne", "W pełni przyjazne"]

// Po jednym czystym kolorze Pride na każdy segment.
const KOLORY = ["#e40303", "#ff8c00", "#ffed00", "#008026", "#004dff"]

export function RatingLGBT({ ocena, className = "" }: Props) {
  const wartosc = Math.max(1, Math.min(5, Math.round(ocena)))
  const opis = `Przyjazność dla osób LGBT+: ${wartosc} na 5 — ${OPISY[wartosc]}`

  return (
    <span className={`inline-flex items-center gap-2 ${className}`} title={opis} role="img" aria-label={opis}>
      <span className="flex items-center gap-1" aria-hidden="true">
        {KOLORY.map((kolor, i) => (
          <span
            key={i}
            className="h-2.5 w-2.5 rounded-full"
            style={{
              backgroundColor: i < wartosc ? kolor : "transparent",
              border: i < wartosc ? "none" : "1.5px solid var(--border)",
            }}
          />
        ))}
      </span>
      <span className="text-xs font-medium text-foreground">{OPISY[wartosc]}</span>
    </span>
  )
}
