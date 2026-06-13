// Minimalistyczny wskaźnik przyjazności LGBT+ w skali 1–5.
// Jeden tęczowy znacznik + czytelna wartość liczbowa.

interface Props {
  ocena: number
  className?: string
}

export function RatingLGBT({ ocena, className = "" }: Props) {
  const wartosc = Math.max(0, Math.min(5, Math.round(ocena)))
  const opis = `Przyjazność dla osób LGBT+: ${wartosc} na 5`

  return (
    <span
      className={`inline-flex items-center gap-1.5 ${className}`}
      title={opis}
      role="img"
      aria-label={opis}
    >
      <span
        className="h-3 w-3 shrink-0 rounded-full"
        style={{
          background: "conic-gradient(#e40303, #ff8c00, #ffed00, #008026, #004dff, #732982, #e40303)",
        }}
        aria-hidden="true"
      />
      <span className="text-xs font-semibold tabular-nums text-foreground">
        {wartosc}
        <span className="font-normal text-muted-foreground">/5</span>
      </span>
    </span>
  )
}
