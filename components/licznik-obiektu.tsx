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
  const label = otwarte ? "do zamknięcia" : "do otwarcia"
  const czas = formatOdliczanie(status.doZmianyMin)

  return (
    <div
      className="flex items-center gap-1.5 rounded-full border border-border bg-card/85 py-1 pl-1.5 pr-2.5 shadow-sm backdrop-blur-sm"
      title={`${otwarte ? "Otwarte" : "Zamknięte"} — ${label} ${czas}`}
      aria-label={`${otwarte ? "Obiekt otwarty" : "Obiekt zamknięty"}, ${label} ${czas} (godziny:minuty)`}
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
      <span className="font-mono text-xs font-semibold leading-none tabular-nums text-foreground">{czas}</span>
      <span className="text-[10px] font-medium uppercase leading-none tracking-wide text-muted-foreground">
        {label}
      </span>
    </div>
  )
}
