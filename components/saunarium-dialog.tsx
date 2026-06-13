"use client"

import { type DzienTygodnia, type Saunarium, type TypSauny } from "@/lib/saunaria-data"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { HarmonogramCeremonii } from "./harmonogram-ceremonii"
import { RatingLGBT } from "./rating-lgbt"
import { MapPin, Clock, Heart, Thermometer, Droplets, Info, ShieldCheck, Sparkles } from "lucide-react"

const IKONA_TYPU: Record<TypSauny, string> = {
  "Fińska / sucha": "🔥",
  Parowa: "💨",
  Biosauna: "🌿",
  Solna: "🧂",
  Ziołowa: "🍃",
  Infrared: "♨️",
  "Jacuzzi / basen": "💧",
}

interface Props {
  saunarium: Saunarium | null
  open: boolean
  onOpenChange: (open: boolean) => void
  dzisiaj: DzienTygodnia
  terazMin: number
  czasGotowy: boolean
}

export function SaunariumDialog({ saunarium, open, onOpenChange, dzisiaj, terazMin, czasGotowy }: Props) {
  if (!saunarium) return null
  const s = saunarium
  const mapa = `https://www.google.com/maps/search/?api=1&query=${s.lat},${s.lng}`

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader className="text-left">
          <DialogTitle className="font-heading text-2xl text-balance">{s.nazwa}</DialogTitle>
          <DialogDescription className="text-pretty">{s.opis}</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-2 text-sm">
          <a
            href={mapa}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-2 text-foreground/90 hover:text-primary"
          >
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>{s.adres}</span>
          </a>
          <p className="flex items-start gap-2 text-foreground/90">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>{s.godzinyTekst}</span>
          </p>
          <p className="flex items-start gap-2 text-foreground/90">
            <Heart className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
              Przyjazne LGBT+
              <RatingLGBT ocena={s.ratingLGBT} />
            </span>
          </p>
        </div>

        <Separator />

        <section aria-labelledby="ceremonie-naglowek">
          <h3 id="ceremonie-naglowek" className="mb-3 flex items-center gap-2 font-heading text-lg">
            <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
            Terminarz ceremonii
          </h3>
          <HarmonogramCeremonii
            saunarium={s}
            dzisiaj={dzisiaj}
            terazMin={terazMin}
            czasGotowy={czasGotowy}
          />
        </section>

        <Separator />

        <section aria-labelledby="sauny-naglowek">
          <h3 id="sauny-naglowek" className="mb-3 font-heading text-lg">
            Sauny w obiekcie ({s.sauny.length})
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {s.sauny.map((sauna) => (
              <div key={sauna.nazwa} className="rounded-lg border bg-card p-3">
                <div className="mb-1 flex items-start justify-between gap-2">
                  <h4 className="font-medium leading-tight text-pretty">{sauna.nazwa}</h4>
                  <span aria-hidden="true" className="text-lg leading-none">
                    {IKONA_TYPU[sauna.typ]}
                  </span>
                </div>
                <div className="mb-2 flex flex-wrap gap-1.5">
                  <Badge variant="secondary" className="text-xs">
                    {sauna.typ}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {sauna.strefa}
                  </Badge>
                </div>
                <div className="mb-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Thermometer className="h-3 w-3" aria-hidden="true" />
                    {sauna.temperatura}
                  </span>
                  <span className="flex items-center gap-1">
                    <Droplets className="h-3 w-3" aria-hidden="true" />
                    {sauna.wilgotnosc}
                  </span>
                </div>
                <ul className="flex flex-col gap-1 text-xs text-foreground/80">
                  {sauna.cechy.map((c, i) => (
                    <li key={i} className="flex gap-1.5">
                      <span aria-hidden="true" className="text-primary">
                        •
                      </span>
                      <span className="text-pretty">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <Separator />

        <div className="grid gap-4 sm:grid-cols-2">
          <section aria-labelledby="zasady-naglowek">
            <h3 id="zasady-naglowek" className="mb-2 flex items-center gap-2 font-heading text-base">
              <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
              Zasady strefy
            </h3>
            <ul className="flex flex-col gap-1.5 text-sm text-foreground/80">
              {s.zasady.map((z, i) => (
                <li key={i} className="flex gap-1.5">
                  <span aria-hidden="true" className="text-primary">
                    •
                  </span>
                  <span className="text-pretty">{z}</span>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="infra-naglowek">
            <h3 id="infra-naglowek" className="mb-2 flex items-center gap-2 font-heading text-base">
              <Info className="h-4 w-4 text-accent" aria-hidden="true" />
              Infrastruktura
            </h3>
            <ul className="flex flex-col gap-1.5 text-sm text-foreground/80">
              {s.infrastruktura.map((it, i) => (
                <li key={i} className="flex gap-1.5">
                  <span aria-hidden="true" className="text-primary">
                    •
                  </span>
                  <span className="text-pretty">{it}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  )
}
