import { ZASADY_SAUNOWANIA } from "@/lib/saunaria-data"
import { Card } from "@/components/ui/card"

export function ZasadySaunowania() {
  return (
    <section id="zasady" aria-labelledby="zasady-tytul" className="mx-auto w-full max-w-6xl px-4 py-12 md:py-16">
      <div className="mb-8 max-w-2xl">
        <p className="mb-2 text-sm font-medium uppercase tracking-wide text-primary">Pierwszy raz?</p>
        <h2 id="zasady-tytul" className="font-heading text-3xl text-balance md:text-4xl">
          Zasady poprawnego saunowania
        </h2>
        <p className="mt-3 text-muted-foreground text-pretty">
          Kilka prostych reguł, dzięki którym seans będzie bezpieczny i przyjemny. W razie wątpliwości zdrowotnych
          skonsultuj się z lekarzem.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ZASADY_SAUNOWANIA.map((blok, i) => (
          <Card key={blok.tytul} className="flex flex-col gap-3 p-5">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
              >
                {i + 1}
              </span>
              <h3 className="font-heading text-lg leading-tight text-pretty">{blok.tytul}</h3>
            </div>
            <ul className="flex flex-col gap-2 text-sm text-foreground/80">
              {blok.punkty.map((p, j) => (
                <li key={j} className="flex gap-1.5">
                  <span aria-hidden="true" className="text-primary">
                    •
                  </span>
                  <span className="text-pretty">{p}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  )
}
