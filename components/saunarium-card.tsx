"use client"

import { type DzienTygodnia, type Saunarium } from "@/lib/saunaria-data"
import { najblizszaCeremonia, formatZaIle } from "@/lib/ceremony-utils"
import { LicznikObiektu } from "./licznik-obiektu"
import { RatingLGBT } from "./rating-lgbt"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Heart, Sparkles, ArrowRight } from "lucide-react"

interface Props {
  saunarium: Saunarium
  dzisiaj: DzienTygodnia
  terazMin: number
  czasGotowy: boolean
  onOtworz: (s: Saunarium) => void
}

export function SaunariumCard({ saunarium, dzisiaj, terazMin, czasGotowy, onOtworz }: Props) {
  const s = saunarium
  const info = najblizszaCeremonia(s, dzisiaj, terazMin, czasGotowy)

  return (
    <Card
      className="group flex h-full cursor-pointer flex-col gap-0 overflow-hidden p-0 transition-shadow hover:shadow-md"
      onClick={() => onOtworz(s)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onOtworz(s)
        }
      }}
      aria-label={`Zobacz szczegóły: ${s.nazwa}`}
    >
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              {s.dzielnica}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {s.sauny.length} saun
            </Badge>
          </div>
          {/* Licznik — czas do otwarcia / zamknięcia obiektu, zawsze w prawym górnym rogu */}
          <LicznikObiektu godziny={s.godzinyOtwarcia} dzien={dzisiaj} terazMin={terazMin} czasGotowy={czasGotowy} />
        </div>

        <h3 className="font-heading text-xl leading-tight text-balance">{s.nazwa}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground text-pretty">{s.opis}</p>

        <div className="mt-3 flex flex-col gap-1.5 text-xs text-foreground/80">
          <span className="flex items-start gap-1.5">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
            {s.adres}
          </span>
          <span className="flex items-start gap-1.5">
            <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
            {s.godzinyTekst}
          </span>
          <span className="flex items-start gap-1.5">
            <Heart className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
              Przyjazne LGBT+
              <RatingLGBT ocena={s.ratingLGBT} />
            </span>
          </span>
        </div>

        <div className="mt-auto pt-4">
          <NajblizszaCeremoniaBox info={info} czasGotowy={czasGotowy} czyDzis />
        </div>
      </div>

      <div className="flex items-center justify-between border-t bg-muted/40 px-5 py-3 text-sm font-medium text-primary">
        Zobacz sauny i pełny terminarz
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </div>
    </Card>
  )
}

function NajblizszaCeremoniaBox({
  info,
  czasGotowy,
}: {
  info: ReturnType<typeof najblizszaCeremonia>
  czasGotowy: boolean
  czyDzis: boolean
}) {
  if (!czasGotowy) {
    return (
      <div className="rounded-lg border border-dashed bg-card px-3 py-2 text-xs text-muted-foreground">
        Wczytywanie najbliższych ceremonii…
      </div>
    )
  }

  if (!info.ceremonia) {
    return (
      <div className="rounded-lg border border-dashed bg-card px-3 py-2 text-xs text-muted-foreground">
        Na dziś nie ma już zaplanowanych ceremonii.
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-accent/40 bg-accent/5 px-3 py-2">
      <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-accent">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        {info.trwaTeraz ? "Ceremonia trwa teraz" : "Najbliższa ceremonia dziś"}
      </div>
      <div className="mt-1 flex items-baseline justify-between gap-2">
        <span className="text-sm text-foreground">
          <span className="font-mono font-semibold tabular-nums">{info.ceremonia.godzina}</span> ·{" "}
          {info.ceremonia.nazwa}
        </span>
        {info.zaIluMinut !== null && (
          <span className="shrink-0 text-xs font-medium text-primary">
            {formatZaIle(info.zaIluMinut)}
          </span>
        )}
      </div>
    </div>
  )
}
