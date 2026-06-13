"use client"

import type { DzienTygodnia, GodzinyOtwarcia } from "@/lib/saunaria-data"
import { statusObiektu, formatOdliczanie } from "@/lib/ceremony-utils"

interface Props {
  godziny: GodzinyOtwarcia
  dzien: DzienTygodnia
  terazMin: number
  czasGotowy: boolean
}

// Niewielki, elegancki licznik (HH:MM) do otwarcia lub zamknięcia obiektu.
export function LicznikObiektu({ godziny, dzien, terazMin, czasGotowy }: Props) {
  if (!czasGotowy) return null

  const status = statusObiektu(godziny, dzien, terazMin)
  if (status.doZmianyMin === null) return null

  const { otwarte } = status
  const slowoStanu = otwarte ? "Otwarte" : "Zamknięte"
  const akcja = otwarte ? "zamknięcie za" : "otwarcie za"
  const czas = formatOdliczanie(status.doZmianyMin)

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full border py-1 pl-1.5 pr-2.5 text-xs shadow-sm ${
        otwarte
          ? "border-accent/40 bg-accent/10 text-accent-foreground"
          : "border-border bg-muted text-muted-foreground"
      }`}
      title={`${slowoStanu} — ${akcja} ${czas} (godz:min)`}
      aria-label={`Obiekt ${otwarte ? "otwarty" : "zamknięty"}, ${akcja} ${czas} godzin i minut`}
    >
      <span
        className={`relative flex h-2 w-2 shrink-0 items-center justify-center ${
          otwarte ? "text-accent" : "text-muted-foreground"
        }`}
        aria-hidden="true"
      >
        {otwarte && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
        )}
        <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
      </span>
      <span className={`font-medium leading-none ${otwarte ? "text-accent" : "text-foreground"}`}>{slowoStanu}</span>
      <span className="leading-none text-muted-foreground">·</span>
      <span className="leading-none text-muted-foreground">{akcja}</span>
      <span className="font-mono font-semibold leading-none tabular-nums text-foreground">{czas}</span>
    </div>
  )
}
