import type { DzienTygodnia, GodzinyOtwarcia } from "@/lib/saunaria-data"
import { statusObiektu, formatOdliczanie } from "@/lib/ceremony-utils"

interface Props {
  godziny: GodzinyOtwarcia
  dzien: DzienTygodnia
  terazMin: number
  czasGotowy: boolean
}

// Kompaktowy wskaźnik w rogu karty: domyślnie "Otwarte"/"Zamknięte",
// po najechaniu myszką pokazuje odliczanie (godz:min) — czysty CSS, bez stanu.
export function LicznikObiektu({ godziny, dzien, terazMin, czasGotowy }: Props) {
  if (!czasGotowy) return null

  const status = statusObiektu(godziny, dzien, terazMin)
  if (status.doZmianyMin === null) return null

  const { otwarte } = status
  const slowoStanu = otwarte ? "Otwarte" : "Zamknięte"
  const akcja = otwarte ? "zamknięcie za" : "otwarcie za"
  const czas = formatOdliczanie(status.doZmianyMin)

  return (
    <span
      className={`group/licznik inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border py-1 pl-1.5 pr-2.5 text-xs leading-none shadow-sm ${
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
      {/* Oba teksty leżą w tej samej komórce siatki, więc znacznik ma stałą
          szerokość (nie przesuwa karty). Po najechaniu na znacznik zamieniamy
          tylko ich widoczność — czysty CSS, bez stanu. */}
      <span className="grid">
        <span className="col-start-1 row-start-1 font-medium group-hover/licznik:invisible">
          {slowoStanu}
        </span>
        <span className="invisible col-start-1 row-start-1 font-medium text-foreground group-hover/licznik:visible">
          {akcja} <span className="font-mono font-semibold tabular-nums">{czas}</span>
        </span>
      </span>
    </span>
  )
}
