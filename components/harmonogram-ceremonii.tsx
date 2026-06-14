"use client"

import { DNI_TYGODNIA, type DzienTygodnia, type Saunarium } from "@/lib/saunaria-data"
import { minutyZGodziny } from "@/lib/ceremony-utils"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Coins, Venus } from "lucide-react"
import { cn } from "@/lib/utils"

const SKROT: Record<DzienTygodnia, string> = {
  Poniedziałek: "Pon",
  Wtorek: "Wt",
  Środa: "Śr",
  Czwartek: "Czw",
  Piątek: "Pt",
  Sobota: "Sob",
  Niedziela: "Niedz",
}

interface Props {
  saunarium: Saunarium
  dzisiaj: DzienTygodnia
  terazMin: number
  czasGotowy: boolean
}

export function HarmonogramCeremonii({ saunarium, dzisiaj, terazMin, czasGotowy }: Props) {
  return (
    <Tabs defaultValue={dzisiaj} className="w-full">
      <TabsList className="flex w-full flex-wrap justify-start gap-1 bg-muted/60 h-auto p-1">
        {DNI_TYGODNIA.map((d) => (
          <TabsTrigger key={d} value={d} className="flex-1 min-w-[3rem] text-xs data-[state=active]:bg-card">
            {SKROT[d]}
          </TabsTrigger>
        ))}
      </TabsList>

      {DNI_TYGODNIA.map((d) => {
        const lista = saunarium.ceremonie[d]
        const czyDzis = d === dzisiaj
        return (
          <TabsContent key={d} value={d} className="mt-4">
            {lista.length === 0 ? (
              <p className="text-sm text-muted-foreground">Brak zaplanowanych ceremonii tego dnia.</p>
            ) : (
              <ul className="flex flex-col gap-2">
                {lista.map((c, i) => {
                  const start = minutyZGodziny(c.godzina)
                  const minione = czyDzis && czasGotowy && terazMin >= start + 12
                  const trwa = czyDzis && czasGotowy && terazMin >= start && terazMin < start + 12
                  return (
                    <li
                      key={`${c.godzina}-${c.nazwa}-${i}`}
                      className={cn(
                        "flex items-center gap-3 rounded-lg border px-3 py-2 text-sm transition-colors",
                        trwa && "border-accent bg-accent/10",
                        minione && "opacity-50",
                        !trwa && !minione && "bg-card",
                      )}
                    >
                      <span className="font-mono font-medium tabular-nums w-12 shrink-0">{c.godzina}</span>
                      <span className="flex-1 text-foreground/90">{c.nazwa}</span>
                      {c.uwaga && (
                        <Badge className="gap-1 bg-red-600 text-white shrink-0 hover:bg-red-600">
                          <Venus className="h-3 w-3" aria-hidden="true" />
                          {c.uwaga}
                        </Badge>
                      )}
                      {c.platne && (
                        <Badge variant="outline" className="gap-1 text-xs shrink-0">
                          <Coins className="h-3 w-3" aria-hidden="true" />
                          płatne
                        </Badge>
                      )}
                      {trwa && (
                        <Badge className="bg-accent text-accent-foreground shrink-0">trwa</Badge>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
          </TabsContent>
        )
      })}
    </Tabs>
  )
}
