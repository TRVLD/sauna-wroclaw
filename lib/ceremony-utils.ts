import { type Ceremonia, type DzienTygodnia, DNI_TYGODNIA, JS_DAY_TO_INDEX, type Saunarium } from "./saunaria-data"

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
