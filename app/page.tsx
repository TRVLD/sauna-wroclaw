import { Hero } from "@/components/hero"
import { SaunariaExplorer } from "@/components/saunaria-explorer"
import { ZasadySaunowania } from "@/components/zasady-saunowania"
import { Flame } from "lucide-react"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />

      <SaunariaExplorer />

      <ZasadySaunowania />

      <footer className="border-t bg-card">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-2 px-4 py-10 text-center">
          <div className="flex items-center gap-2 text-primary">
            <Flame className="h-5 w-5" aria-hidden="true" />
            <span className="font-heading text-lg">Saunaria Wrocław</span>
          </div>
          <p className="text-sm text-muted-foreground text-pretty">
            Nieoficjalny przewodnik po wrocławskich saunariach i ceremoniach saunowych. Godziny ceremonii mogą ulec
            zmianie — sprawdź na miejscu.
          </p>
        </div>
      </footer>
    </main>
  )
}
