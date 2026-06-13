import { SAUNARIA } from "@/lib/saunaria-data"
import { Flame, MapPin, CalendarClock } from "lucide-react"

export function Hero() {
  const liczbaSaun = SAUNARIA.reduce((acc, s) => acc + s.sauny.length, 0)

  return (
    <header className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/sauna-hero.png"
          alt="Wnętrze przytulnej fińskiej sauny z drewnianymi ławami i rozgrzanymi kamieniami"
          className="h-full w-full object-cover"
          crossOrigin="anonymous"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-start px-4 pb-16 pt-24 md:pb-24 md:pt-36">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card/80 px-3 py-1 text-sm font-medium text-primary backdrop-blur">
          <Flame className="h-4 w-4" aria-hidden="true" />
          Przewodnik po saunach we Wrocławiu
        </span>
        <h1 className="max-w-3xl font-heading text-4xl leading-tight text-balance md:text-6xl">
          Odkryj najlepsze saunaria w mieście i sprawdź, kiedy zaczyna się ceremonia
        </h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground text-pretty">
          Przeglądaj obiekty, porównuj sauny i zobacz na żywo najbliższe seanse zapachowe oraz pełne terminarze
          ceremonii — wszystko w jednym miejscu.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#szukaj"
            className="rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Znajdź saunarium
          </a>
          <a
            href="#zasady"
            className="rounded-lg border border-border bg-card/80 px-6 py-3 font-medium text-foreground backdrop-blur transition-colors hover:border-primary/50"
          >
            Jak się saunować?
          </a>
        </div>

        <dl className="mt-12 flex flex-wrap gap-8">
          <Stat icon={MapPin} wartosc={`${SAUNARIA.length}`} etykieta="saunariów w mieście" />
          <Stat icon={Flame} wartosc={`${liczbaSaun}+`} etykieta="opisanych saun" />
          <Stat icon={CalendarClock} wartosc="codziennie" etykieta="ceremonie na żywo" />
        </dl>
      </div>
    </header>
  )
}

function Stat({
  icon: Icon,
  wartosc,
  etykieta,
}: {
  icon: typeof MapPin
  wartosc: string
  etykieta: string
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <div>
        <dt className="sr-only">{etykieta}</dt>
        <dd className="font-heading text-xl leading-none">{wartosc}</dd>
        <dd className="text-sm text-muted-foreground">{etykieta}</dd>
      </div>
    </div>
  )
}
