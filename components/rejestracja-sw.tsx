"use client"

import { useEffect } from "react"

// Rejestruje service workera odpowiedzialnego za działanie offline.
// Rejestracja tylko w produkcji, aby nie kolidować z HMR w trybie deweloperskim.
export function RejestracjaSW() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return

    const zarejestruj = () => {
      navigator.serviceWorker.register("/sw.js").catch((blad) => {
        console.error("[v0] Rejestracja service workera nie powiodła się:", blad)
      })
    }

    window.addEventListener("load", zarejestruj)
    return () => window.removeEventListener("load", zarejestruj)
  }, [])

  return null
}
