import {
  type Ceremonia,
  type DzienTygodnia,
  DNI_TYGODNIA,
  type GodzinyOtwarcia,
  JS_DAY_TO_INDEX,
  type Saunarium,
} from "./saunaria-data"

export function minutyZGodziny(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number)
  return h * 60 + m
}

export function aktualnyDzien(date = new Date()): DzienTygodnia {
  return DNI_TYGODNIA[JS_DAY_TO_INDEX[date.getDay()]]
}

export function aktualneMinuty(date = new Date()): number {
  return date.getHours() * 60 + date.getMinutes()
}

export interface NajblizszaInfo {
  ceremonia: Ceremonia | null
  zaIluMinut: number | null
  trwaTeraz: boolean
}

// Zakładamy, że ceremonia trwa ~10 min — w tym oknie traktujemy ją jako „trwa teraz”.
const CZAS_TRWANIA = 12

export function najblizszaCeremonia(s: Saunarium, dzien: DzienTygodnia, terazMin: number, czyDzis: boolean): NajblizszaInfo {
  const lista = s.ceremonie[dzien] ?? []
  if (lista.length === 0) return { ceremonia: null, zaIluMinut: null, trwaTeraz: false }

  if (!czyDzis) {
    return { ceremonia: lista[0], zaIluMinut: null, trwaTeraz: false }
  }

  for (const c of lista) {
    const start = minutyZGodziny(c.godzina)
    if (terazMin >= start && terazMin < start + CZAS_TRWANIA) {
      return { ceremonia: c, zaIluMinut: 0, trwaTeraz: true }
    }
    if (start >= terazMin) {
      return { ceremonia: c, zaIluMinut: start - terazMin, trwaTeraz: false }
    }
  }
  return { ceremonia: null, zaIluMinut: null, trwaTeraz: false }
}

export function formatZaIle(minuty: number): string {
  if (minuty <= 0) return "teraz"
  if (minuty < 60) return `za ${minuty} min`
  const h = Math.floor(minuty / 60)
  const m = minuty % 60
  if (m === 0) return `za ${h} h`
  return `za ${h} h ${m} min`
}

export interface StatusObiektu {
  otwarte: boolean
  // Minuty do zmiany stanu: do zamknięcia (gdy otwarte) lub do otwarcia (gdy zamknięte).
  doZmianyMin: number | null
}

// Czy obiekt jest teraz otwarty i ile minut zostało do najbliższej zmiany stanu.
export function statusObiektu(g: GodzinyOtwarcia, dzien: DzienTygodnia, terazMin: number): StatusObiektu {
  const dzis = g[dzien]
  if (dzis) {
    const od = minutyZGodziny(dzis.od)
    const koniec = minutyZGodziny(dzis.do)
    if (terazMin >= od && terazMin < koniec) return { otwarte: true, doZmianyMin: koniec - terazMin }
    if (terazMin < od) return { otwarte: false, doZmianyMin: od - terazMin }
  }
  // Zamknięte teraz — szukamy najbliższego otwarcia w kolejnych dniach.
  const idx = DNI_TYGODNIA.indexOf(dzien)
  for (let i = 1; i <= 7; i++) {
    const d = DNI_TYGODNIA[(idx + i) % 7]
    const zakres = g[d]
    if (zakres) {
      const od = minutyZGodziny(zakres.od)
      const doOtwarcia = 1440 - terazMin + (i - 1) * 1440 + od
      return { otwarte: false, doZmianyMin: doOtwarcia }
    }
  }
  return { otwarte: false, doZmianyMin: null }
}

// Formatuje minuty jako licznik "H:MM" (godziny i minuty).
export function formatOdliczanie(minuty: number): string {
  const h = Math.floor(minuty / 60)
  const m = minuty % 60
  return `${h}:${String(m).padStart(2, "0")}`
}
