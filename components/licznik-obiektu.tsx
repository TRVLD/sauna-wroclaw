"use client"

import { useState } from "react"
import type { DzienTygodnia, GodzinyOtwarcia } from "@/lib/saunaria-data"
import { statusObiektu, formatOdliczanie } from "@/lib/ceremony-utils"

interface Props {
  godziny: GodzinyOtwarcia
  dzien: DzienTygodnia
  terazMin: number
  czasGotowy: boolean
}

// Kompaktowy wskaźnik w rogu karty: domyślnie "Otwarte"/"Zamknięte",
// po najechaniu myszką lub dotknięciu pokazuje odliczanie (godz:min).
export function LicznikObiektu({ godziny, dzien, terazMin, czasGotowy }: Props) {
  const [pokaz, setPokaz] = useState(false)

  if (!czasGotowy) return null

  const status = statusObiektu(godziny, dzien, terazMin)
  if (status.doZmianyMin === null) return null

  const { otwarte } = status
  const slowoStanu = otwarte ? "Otwarte" : "Zamknięte"
  const akcja = otwarte ? "zamknięcie za" : "otwarcie za"
  const czas = formatOdliczanie(status.doZmianyMin)

  return (
    <button
      type="button"
      onMouseEnter={() => setPokaz(true)}
      onMouseLeave={() => setPokaz(false)}
      onFocus={() => setPokaz(true)}
      onBlur={() => setPokaz(false)}
      onClick={(e) => {
        // Nie otwieraj karty — to tylko podgląd odliczania.
        e.stopPropagation()
        setPokaz((p) => !p)
      }}
      className={`inline-flex items-center gap-1.5 rounded-full border py-1 pl-1.5 pr-2.5 text-xs leading-none shadow-sm transition-colors ${
        otwarte
          ? "border-accent/40 bg-accent/10 text-accent"
          : "border-destructive/40 bg-destructive/10 text-destructive"
      }`}
      title={`${slowoStanu} · ${akcja} ${czas} (godz:min)`}
      aria-label={`Obiekt ${otwarte ? "otwarty" : "zamknięty"} — ${akcja} ${czas} godzin i minut`}
    >
      <span
        className={`relative flex h-2 w-2 shrink-0 items-center justify-center ${
          otwarte ? "text-accent" : "text-destructive"
        }`}
        aria-hidden="true"
      >
        {otwarte && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
        )}
        <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
      </span>
      {pokaz ? (
        <span className="font-medium text-foreground">
          {akcja} <span className="font-mono font-semibold tabular-nums">{czas}</span>
        </span>
      ) : (
        <span className="font-medium">{slowoStanu}</span>
      )}
    </button>
  )
}
