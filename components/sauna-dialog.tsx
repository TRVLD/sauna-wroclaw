"use client"

import { type Sauna, type Saunarium, type TypSauny } from "@/lib/saunaria-data"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { MapPin, Thermometer, Droplets } from "lucide-react"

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
  pozycja: { sauna: Sauna; saunarium: Saunarium } | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SaunaDialog({ pozycja, open, onOpenChange }: Props) {
  if (!pozycja) return null
  const { sauna, saunarium } = pozycja
  const mapa = `https://www.google.com/maps/search/?api=1&query=${saunarium.lat},${saunarium.lng}`

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
        <DialogHeader className="text-left">
          <div className="mb-1 flex items-center gap-2">
            <span aria-hidden="true" className="text-2xl leading-none">
              {IKONA_TYPU[sauna.typ] ?? "♨️"}
            </span>
            <DialogTitle className="font-heading text-2xl text-balance">{sauna.nazwa}</DialogTitle>
          </div>
          <DialogDescription className="text-pretty">
            {sauna.typ} · {saunarium.nazwa}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-wrap gap-1.5">
          <Badge variant="secondary" className="text-xs">
            {sauna.typ}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {sauna.strefa}
          </Badge>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-foreground/90">
          <span className="flex items-center gap-1.5">
            <Thermometer className="h-4 w-4 text-primary" aria-hidden="true" />
            {sauna.temperatura}
          </span>
          <span className="flex items-center gap-1.5">
            <Droplets className="h-4 w-4 text-primary" aria-hidden="true" />
            {sauna.wilgotnosc}
          </span>
        </div>

        {sauna.cechy.length > 0 && (
          <ul className="flex flex-col gap-1.5 text-sm text-foreground/80">
            {sauna.cechy.map((c, i) => (
              <li key={i} className="flex gap-1.5">
                <span aria-hidden="true" className="text-primary">
                  •
                </span>
                <span className="text-pretty">{c}</span>
              </li>
            ))}
          </ul>
        )}

        <a
          href={mapa}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-start gap-2 rounded-lg border border-border bg-muted/40 p-3 text-sm text-foreground/90 transition-colors hover:border-primary/50 hover:text-primary"
        >
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            <span className="font-medium">{saunarium.nazwa}</span>
            <br />
            {saunarium.adres}
          </span>
        </a>
      </DialogContent>
    </Dialog>
  )
}
