"use client"

import { useEffect, useState } from "react"
import { aktualnyDzien, aktualneMinuty } from "@/lib/ceremony-utils"
import type { DzienTygodnia } from "@/lib/saunaria-data"

export interface CzasInfo {
  dzien: DzienTygodnia
  minuty: number
  godzinaTekst: string
  gotowe: boolean
}

// Odświeża aktualny czas co minutę — napędza dynamiczne odliczanie ceremonii.
export function useTerazInfo(): CzasInfo {
  const [teraz, setTeraz] = useState<Date | null>(null)

  useEffect(() => {
    setTeraz(new Date())
    const id = setInterval(() => setTeraz(new Date()), 30_000)
    return () => clearInterval(id)
  }, [])

  if (!teraz) {
    return { dzien: "Poniedziałek", minuty: 0, godzinaTekst: "--:--", gotowe: false }
  }

  return {
    dzien: aktualnyDzien(teraz),
    minuty: aktualneMinuty(teraz),
    godzinaTekst: teraz.toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" }),
    gotowe: true,
  }
}
