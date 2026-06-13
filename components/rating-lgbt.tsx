// Minimalistyczny wskaźnik przyjazności LGBT+ w skali 1–5.
// Pięć segmentów w barwach tęczy; wypełnione = ocena, pozostałe wyszarzone.

interface Props {
  ocena: number
  className?: string
  pokazEtykiete?: boolean
}

// Kolory zgodne z flagą Pride (od ciepłych do chłodnych).
const KOLORY_TECZY = ["#e40303", "#ff8c00", "#ffed00", "#008026", "#004dff"]

export function RatingLGBT({ ocena, className = "", pokazEtykiete = true }: Props) {
  const pelne = Math.max(0, Math.min(5, Math.round(ocena)))
  const opis = `Przyjazność dla osób LGBT+: ${pelne} na 5`

  return (
    <span
      className={`inline-flex items-center gap-1.5 ${className}`}
      title={opis}
      role="img"
      aria-label={opis}
    >
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {KOLORY_TECZY.map((kolor, i) => (
          <span
            key={i}
            className="h-2.5 w-2.5 rounded-full transition-opacity"
            style={{
              backgroundColor: kolor,
              opacity: i < pelne ? 1 : 0.18,
            }}
          />
        ))}
      </span>
      {pokazEtykiete && (
        <span className="text-xs font-medium tabular-nums text-muted-foreground">{pelne}/5</span>
      )}
    </span>
  )
}
