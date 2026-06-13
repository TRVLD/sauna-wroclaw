"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import {
  SAUNARIA,
  TYPY_SAUN,
  TEMP_MIN,
  TEMP_MAX,
  saunaWZakresie,
  type Sauna,
  type Saunarium,
  type TypSauny,
} from "@/lib/saunaria-data"
import { useTerazInfo } from "@/hooks/use-teraz"
import { SaunariumCard } from "./saunarium-card"
import { SaunariumDialog } from "./saunarium-dialog"
import { SaunaDialog } from "./sauna-dialog"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Search, SlidersHorizontal, Thermometer, X } from "lucide-react"

type Sortowanie = "" | "nazwa" | "najwiecej_saun" | "lgbt"

const ZAKRES_DOMYSLNY: [number, number] = [TEMP_MIN, TEMP_MAX]

export function SaunariaExplorer() {
  const teraz = useTerazInfo()
  const [szukaj, setSzukaj] = useState("")
  const [typFiltr, setTypFiltr] = useState<TypSauny[]>([])
  const [tylkoCeremonieTeraz, setTylkoCeremonieTeraz] = useState(false)
  const [zakresTemp, setZakresTemp] = useState<[number, number]>(ZAKRES_DOMYSLNY)
  const [sort, setSort] = useState<Sortowanie>("")
  const [wybrane, setWybrane] = useState<Saunarium | null>(null)
  const [open, setOpen] = useState(false)

  // Dynamiczne tagi saun dopasowanych temperaturą (pojawiają się po dotknięciu suwaka).
  const [suwakDotkniety, setSuwakDotkniety] = useState(false)
  const [tagiWidoczne, setTagiWidoczne] = useState(false)
  const [wybranaSauna, setWybranaSauna] = useState<{ sauna: Sauna; saunarium: Saunarium } | null>(null)
  const [openSauna, setOpenSauna] = useState(false)
  const timerUkrycia = useRef<ReturnType<typeof setTimeout> | null>(null)

  const tempAktywna = zakresTemp[0] !== TEMP_MIN || zakresTemp[1] !== TEMP_MAX

  function przelaczTyp(t: TypSauny) {
    setTypFiltr((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]))
  }

  function anulujTimer() {
    if (timerUkrycia.current) {
      clearTimeout(timerUkrycia.current)
      timerUkrycia.current = null
    }
  }

  // Dotknięcie / przeciągnięcie suwaka — pokaż tagi i zatrzymaj odliczanie ukrycia.
  function aktywujTagi() {
    anulujTimer()
    setSuwakDotkniety(true)
    setTagiWidoczne(true)
  }

  // Kursor wszedł w obszar „Temperatura sauny" — pokaż tagi (jeśli suwak był już dotykany).
  function wejscieWObszar() {
    anulujTimer()
    if (suwakDotkniety) setTagiWidoczne(true)
  }

  // Kursor opuścił obszar — ukryj tagi po 3 sekundach.
  function wyjscieZObszaru() {
    anulujTimer()
    timerUkrycia.current = setTimeout(() => setTagiWidoczne(false), 3000)
  }

  useEffect(() => () => anulujTimer(), [])

  // Sauny dopasowane do aktualnego zakresu temperatury (z odniesieniem do obiektu).
  const dopasowaneSauny = useMemo(() => {
    const [tMin, tMax] = zakresTemp
    const lista: { sauna: Sauna; saunarium: Saunarium }[] = []
    for (const s of SAUNARIA) {
      for (const x of s.sauny) {
        if (saunaWZakresie(x, tMin, tMax)) lista.push({ sauna: x, saunarium: s })
      }
    }
    return lista
  }, [zakresTemp])

  function otworzSaune(poz: { sauna: Sauna; saunarium: Saunarium }) {
    setWybranaSauna(poz)
    setOpenSauna(true)
  }

  const wyniki = useMemo(() => {
    const q = szukaj.trim().toLowerCase()
    const [tMin, tMax] = zakresTemp
    let lista = SAUNARIA.filter((s) => {
      const pasujeTekst =
        q === "" ||
        s.nazwa.toLowerCase().includes(q) ||
        s.dzielnica.toLowerCase().includes(q) ||
        s.adres.toLowerCase().includes(q) ||
        s.sauny.some((x) => x.nazwa.toLowerCase().includes(q))

      const pasujeTyp = typFiltr.length === 0 || typFiltr.every((t) => s.sauny.some((x) => x.typ === t))

      // Saunarium pasuje, jeśli ma choć jedną saunę w wybranym zakresie temperatur.
      const pasujeTemp = !tempAktywna || s.sauny.some((x) => saunaWZakresie(x, tMin, tMax))

      const pasujeCeremonia =
        !tylkoCeremonieTeraz ||
        (teraz.gotowe &&
          s.ceremonie[teraz.dzien].some((c) => {
            const [h, m] = c.godzina.split(":").map(Number)
            return h * 60 + m >= teraz.minuty
          }))

      return pasujeTekst && pasujeTyp && pasujeTemp && pasujeCeremonia
    })

    lista = [...lista].sort((a, b) => {
      if (sort === "najwiecej_saun") return b.sauny.length - a.sauny.length
      if (sort === "lgbt") return b.ratingLGBT - a.ratingLGBT || a.nazwa.localeCompare(b.nazwa, "pl")
      // "" oraz "nazwa" → alfabetycznie
      return a.nazwa.localeCompare(b.nazwa, "pl")
    })
    return lista
  }, [szukaj, typFiltr, tylkoCeremonieTeraz, zakresTemp, tempAktywna, sort, teraz])

  const aktywneFiltry = typFiltr.length > 0 || tylkoCeremonieTeraz || tempAktywna || szukaj.trim() !== ""

  function wyczysc() {
    setSzukaj("")
    setTypFiltr([])
    setTylkoCeremonieTeraz(false)
    setZakresTemp(ZAKRES_DOMYSLNY)
  }

  function otworz(s: Saunarium) {
    setWybrane(s)
    setOpen(true)
  }

  return (
    <section id="szukaj" aria-labelledby="szukaj-tytul" className="mx-auto w-full max-w-6xl px-4 py-12 md:py-16">
      <div className="mb-6 flex flex-col gap-1">
        <div className="flex items-center gap-2 text-sm font-medium text-primary">
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          Wyszukiwarka
        </div>
        <h2 id="szukaj-tytul" className="font-heading text-3xl text-balance md:text-4xl">
          Znajdź swoje saunarium
        </h2>
        <p className="text-muted-foreground text-pretty">
          {teraz.gotowe ? (
            <>
              Dziś jest <span className="font-medium text-foreground">{teraz.dzien.toLowerCase()}</span>, godzina{" "}
              <span className="font-mono font-medium text-foreground">{teraz.godzinaTekst}</span>. Pokazujemy najbliższe
              ceremonie na żywo.
            </>
          ) : (
            "Wczytywanie aktualnej godziny…"
          )}
        </p>
      </div>

      {/* Pasek wyszukiwania i sortowania */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={szukaj}
            onChange={(e) => setSzukaj(e.target.value)}
            placeholder="Szukaj po nazwie, dzielnicy lub saunie…"
            className="pl-9"
            aria-label="Szukaj saunarium"
          />
        </div>
        <Select value={sort} onValueChange={(v) => setSort(v as Sortowanie)}>
          <SelectTrigger className="sm:w-56" aria-label="Sortowanie">
            <SelectValue placeholder="Sortuj" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="nazwa">Sortuj: alfabetycznie</SelectItem>
            <SelectItem value="najwiecej_saun">Sortuj: najwięcej saun</SelectItem>
            <SelectItem value="lgbt">Sortuj: przyjazne LGBT+</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Filtry typów saun */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="text-sm text-muted-foreground">Typ sauny:</span>
        {TYPY_SAUN.map((t) => {
          const aktywny = typFiltr.includes(t)
          return (
            <button
              key={t}
              type="button"
              onClick={() => przelaczTyp(t)}
              aria-pressed={aktywny}
              className={
                "rounded-full border px-3 py-1 text-sm transition-colors " +
                (aktywny
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground/80 hover:border-primary/50")
              }
            >
              {t}
            </button>
          )
        })}
      </div>

      {/* Suwak temperatury + dynamiczne tagi dopasowanych saun */}
      <div
        className="mb-4 rounded-xl border border-border bg-card p-4"
        onMouseEnter={wejscieWObszar}
        onMouseLeave={wyjscieZObszaru}
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Thermometer className="h-4 w-4 text-primary" aria-hidden="true" />
            Temperatura sauny
          </span>
          <span className="font-mono text-sm font-medium text-primary" aria-live="polite">
            {zakresTemp[0]}–{zakresTemp[1]} °C
          </span>
        </div>
        <div onPointerDown={aktywujTagi}>
          <Slider
            value={zakresTemp}
            onValueChange={(v) => {
              setZakresTemp([v[0], v[1]] as [number, number])
              aktywujTagi()
            }}
            min={TEMP_MIN}
            max={TEMP_MAX}
            step={5}
            aria-label="Zakres temperatury sauny"
          />
        </div>
        <div className="mt-2 flex justify-between text-xs text-muted-foreground">
          <span>{TEMP_MIN} °C</span>
          <span>{TEMP_MAX} °C</span>
        </div>

        {/* Tagi dopasowanych saun — pojawiają się po dotknięciu suwaka, znikają 3 s po opuszczeniu obszaru. */}
        {tagiWidoczne && (
          <div className="mt-4 border-t border-border pt-3">
            <p className="mb-2 text-xs text-muted-foreground">
              {dopasowaneSauny.length > 0 ? (
                <>
                  Pasujące sauny (<span className="font-medium text-foreground">{dopasowaneSauny.length}</span>) —
                  kliknij, aby zobaczyć szczegóły:
                </>
              ) : (
                "Brak saun w tym zakresie temperatury."
              )}
            </p>
            <div className="flex max-h-[4.75rem] flex-wrap gap-1.5 overflow-hidden">
              {dopasowaneSauny.map((poz, i) => (
                <button
                  key={`${poz.saunarium.id}-${poz.sauna.nazwa}-${i}`}
                  type="button"
                  onClick={() => otworzSaune(poz)}
                  title={`${poz.sauna.nazwa} · ${poz.saunarium.nazwa}`}
                  className="group inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-sm text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <span className="font-medium">{poz.sauna.nazwa}</span>
                  <span className="text-xs text-muted-foreground transition-colors group-hover:text-primary-foreground/90">
                    {poz.sauna.temperatura}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground/80">
          <input
            type="checkbox"
            checked={tylkoCeremonieTeraz}
            onChange={(e) => setTylkoCeremonieTeraz(e.target.checked)}
            className="h-4 w-4 rounded border-border accent-primary"
          />
          Tylko z nadchodzącą ceremonią dziś
        </label>
        {aktywneFiltry && (
          <button
            type="button"
            onClick={wyczysc}
            className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Wyczyść filtry
          </button>
        )}
      </div>

      <p className="mb-4 text-sm text-muted-foreground" aria-live="polite">
        Znaleziono <span className="font-medium text-foreground">{wyniki.length}</span>{" "}
        {wyniki.length === 1 ? "saunarium" : "saunariów"}
      </p>

      {wyniki.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-card px-6 py-16 text-center">
          <Badge variant="secondary" className="mb-3">
            Brak wyników
          </Badge>
          <p className="text-muted-foreground text-pretty">
            Nie znaleźliśmy saunarium spełniającego te kryteria. Spróbuj zmienić filtry.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {wyniki.map((s) => (
            <SaunariumCard
              key={s.id}
              saunarium={s}
              dzisiaj={teraz.dzien}
              terazMin={teraz.minuty}
              czasGotowy={teraz.gotowe}
              onOtworz={otworz}
            />
          ))}
        </div>
      )}

      <SaunariumDialog
        saunarium={wybrane}
        open={open}
        onOpenChange={setOpen}
        dzisiaj={teraz.dzien}
        terazMin={teraz.minuty}
        czasGotowy={teraz.gotowe}
      />

      <SaunaDialog pozycja={wybranaSauna} open={openSauna} onOpenChange={setOpenSauna} />
    </section>
  )
}
