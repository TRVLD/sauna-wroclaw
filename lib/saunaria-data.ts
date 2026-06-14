// Dane saunariów we Wrocławiu — źródło prawdy dla całej aplikacji.
// Wszystkie godziny w formacie 24h "HH:MM".

export const DNI_TYGODNIA = [
  "Poniedziałek",
  "Wtorek",
  "Środa",
  "Czwartek",
  "Piątek",
  "Sobota",
  "Niedziela",
] as const

export type DzienTygodnia = (typeof DNI_TYGODNIA)[number]

// JS getDay(): 0=niedziela ... 6=sobota → indeks w DNI_TYGODNIA
export const JS_DAY_TO_INDEX = [6, 0, 1, 2, 3, 4, 5]

export type TypSauny =
  | "Fińska / sucha"
  | "Parowa"
  | "Biosauna"
  | "Solna"
  | "Ziołowa"
  | "Infrared"
  | "Jacuzzi / basen"

export interface Sauna {
  nazwa: string
  typ: TypSauny
  strefa: string
  temperatura: string
  wilgotnosc: string
  cechy: string[]
}

export interface Ceremonia {
  godzina: string // "HH:MM"
  nazwa: string
  platne?: boolean
  uwaga?: string
}

export interface ZakresGodzin {
  od: string // "HH:MM"
  do: string // "HH:MM" ("24:00" = północ)
}

// Godziny otwarcia obiektu dla każdego dnia tygodnia (null = nieczynne danego dnia).
export type GodzinyOtwarcia = Record<DzienTygodnia, ZakresGodzin | null>

export interface Saunarium {
  id: string
  nazwa: string
  zarzadca: string
  adres: string
  dzielnica: string
  // Ocena przyjazności miejsca dla osób LGBT+ w skali 1–5 (na podstawie opinii społeczności).
  ratingLGBT: number
  lat: number
  lng: number
  godzinyTekst: string
  godzinyOtwarcia: GodzinyOtwarcia
  opis: string
  zasady: string[]
  infrastruktura: string[]
  sauny: Sauna[]
  // Harmonogram ceremonii dla każdego dnia tygodnia
  ceremonie: Record<DzienTygodnia, Ceremonia[]>
}

function godziny(lista: string[], nazwa: string, opts?: { platne?: boolean; uwaga?: string }): Ceremonia[] {
  return lista.map((godzina) => ({ godzina, nazwa, ...opts }))
}

// Buduje harmonogram dla wszystkich dni z jednej funkcji-fabryki
function harmonogram(fn: (dzien: DzienTygodnia) => Ceremonia[]): Record<DzienTygodnia, Ceremonia[]> {
  const out = {} as Record<DzienTygodnia, Ceremonia[]>
  for (const d of DNI_TYGODNIA) {
    out[d] = fn(d).sort((a, b) => a.godzina.localeCompare(b.godzina))
  }
  return out
}

const POWSZEDNIE = DNI_TYGODNIA.slice(0, 5)
const WEEKEND = DNI_TYGODNIA.slice(5)

// Buduje godziny otwarcia z prostej specyfikacji (które dni → jaki zakres).
function godzinyOtw(spec: { dni: readonly DzienTygodnia[]; od: string; do: string }[]): GodzinyOtwarcia {
  const out = {} as GodzinyOtwarcia
  for (const d of DNI_TYGODNIA) out[d] = null
  for (const s of spec) for (const d of s.dni) out[d] = { od: s.od, do: s.do }
  return out
}

export const SAUNARIA: Saunarium[] = [
  {
    id: "aquapark_borowska",
    nazwa: "Saunarium Aquapark Wrocław",
    zarzadca: "Wrocławski Park Wodny S.A.",
    adres: "ul. Borowska 99, 50-558 Wrocław",
    dzielnica: "Borowska / Gaj",
    ratingLGBT: 4,
    lat: 51.0886,
    lng: 17.0305,
    godzinyTekst: "Pon – Niedz: 08:00 – 23:00 (ogród i baseny do 22:40)",
    godzinyOtwarcia: godzinyOtw([{ dni: DNI_TYGODNIA, od: "08:00", do: "23:00" }]),
    opis:
      "Największy obiekt w mieście — ponad 20 saun (fińskie, łaźnie parowe, biosauny, baseny Thalasso) oraz rozbudowana strefa zewnętrzna z ogrodem saunowym.",
    zasady: [
      "Strefa całkowicie nietekstylna — saunowanie nago z bawełnianym ręcznikiem lub prześcieradłem.",
      "We wtorki Wioska Saunowa dostępna wyłącznie dla kobiet (Dzień Kobiet).",
    ],
    infrastruktura: [
      "Zewnętrzny ogród saunowy z basenami (m.in. basen z geotermalną wodą solankową)",
      "Ścieżka sensoryczna i kurtyny wodne do schładzania",
      "Restauracja i bar wyłącznie dla gości saunarium",
      "Pokoje relaksu z podgrzewanymi łóżkami i tężnią solną",
    ],
    sauny: [
      {
        nazwa: "Sauna ziemna „Korsu”",
        typ: "Fińska / sucha",
        strefa: "Zewnętrzna",
        temperatura: "85–95 °C",
        wilgotnosc: "10–20%",
        cechy: [
          "Konstrukcja wkopana poniżej poziomu gruntu.",
          "Wykonana z wiekowego drewna kelo.",
          "Sześciokątne wnętrze z paleniskiem na środku.",
        ],
      },
      {
        nazwa: "Sauna zewnętrzna „Kelo”",
        typ: "Fińska / sucha",
        strefa: "Zewnętrzna",
        temperatura: "90–100 °C",
        wilgotnosc: "5–15%",
        cechy: [
          "Wolnostojący domek z bali polarnej sosny kelo.",
          "Intensywny, naturalny zapach drewna.",
          "Wykorzystywana do kameralnych rytuałów.",
        ],
      },
      {
        nazwa: "Sauna zewnętrzna „Bali”",
        typ: "Fińska / sucha",
        strefa: "Zewnętrzna",
        temperatura: "80–100 °C",
        wilgotnosc: "5–15%",
        cechy: [
          "Przestronna chata do pokazowych ceremonii zapachowych.",
          "Wysokie stopnie pozwalają regulować intensywność ciepła.",
        ],
      },
      {
        nazwa: "Sauna fińska „Kuuma”",
        typ: "Fińska / sucha",
        strefa: "Wewnętrzna",
        temperatura: "100 °C",
        wilgotnosc: "5–10%",
        cechy: ["Najgorętsza sauna w kompleksie.", "Mała kubatura potęguje uderzenie gorąca."],
      },
      {
        nazwa: "Sauna fińska „Korkea”",
        typ: "Fińska / sucha",
        strefa: "Wewnętrzna",
        temperatura: "85–95 °C",
        wilgotnosc: "10–20%",
        cechy: [
          "Główna, wielopoziomowa sauna wewnętrzna.",
          "Temperatura rośnie wraz z wysokością.",
          "Codzienne seanse aromatyczne.",
        ],
      },
      {
        nazwa: "Sauna ze ścianą solną „Suolaa”",
        typ: "Solna",
        strefa: "Wewnętrzna",
        temperatura: "45–65 °C",
        wilgotnosc: "10–20%",
        cechy: [
          "Podświetlana ściana z brył soli himalajskiej.",
          "Powietrze nasycone jonami soli.",
          "Idealna dla dróg oddechowych.",
        ],
      },
      {
        nazwa: "Biosauna „Setri”",
        typ: "Biosauna",
        strefa: "Wewnętrzna",
        temperatura: "50–60 °C",
        wilgotnosc: "40–50%",
        cechy: [
          "Łagodniejsza alternatywa dla saun fińskich.",
          "Wnętrze z drewna cedrowego.",
          "Seans łączony z koloroterapią.",
        ],
      },
      {
        nazwa: "Sauna Infrared „Puna”",
        typ: "Infrared",
        strefa: "Wewnętrzna",
        temperatura: "25–40 °C",
        wilgotnosc: "5–15%",
        cechy: [
          "Promienniki podczerwieni zamiast pieca.",
          "Ciepło ogrzewa mięśnie i stawy.",
          "Bez obciążania układu krążenia.",
        ],
      },
      {
        nazwa: "Łaźnia parowa „Vesi”",
        typ: "Parowa",
        strefa: "Wewnętrzna",
        temperatura: "40–45 °C",
        wilgotnosc: "100%",
        cechy: ["Klasyczna łaźnia wykończona ceramiką.", "Nawilża drogi oddechowe i oczyszcza skórę."],
      },
      {
        nazwa: "Łaźnia kamienna „Kivi”",
        typ: "Parowa",
        strefa: "Wewnętrzna",
        temperatura: "40–50 °C",
        wilgotnosc: "80–100%",
        cechy: ["Para z rozgrzanych kamieni zalewanych wodą.", "Gęste, wilgotne i głębokie ciepło."],
      },
      {
        nazwa: "Łaźnia parowa aromatyczna",
        typ: "Parowa",
        strefa: "Wewnętrzna",
        temperatura: "45 °C",
        wilgotnosc: "100%",
        cechy: ["Powietrze nasycane koncentratami (eukaliptus, mięta, zioła).", "Wzmacnia efekt inhalacji."],
      },
      {
        nazwa: "Basen Thalasso",
        typ: "Jacuzzi / basen",
        strefa: "Wewnętrzna",
        temperatura: "33 °C",
        wilgotnosc: "100%",
        cechy: [
          "Woda o składzie odwzorowującym właściwości Morza Martwego.",
          "Relaksujący masaż wodny poprawiający samopoczucie.",
          "Słona woda korzystna dla skóry, mięśni i dróg oddechowych.",
          "Głębokość maksymalna 0,95 m.",
        ],
      },
      {
        nazwa: "Basen Onsen",
        typ: "Jacuzzi / basen",
        strefa: "Zewnętrzna (całoroczny)",
        temperatura: "32 °C",
        wilgotnosc: "100%",
        cechy: [
          "Zewnętrzna niecka 8×12 m wkomponowana w ogród saunowy.",
          "Anatomiczne siedziska z dyszami do hydromasażu.",
          "Dojście przez bezpieczną, przeszkloną śluzę wodną.",
          "Głębokość maksymalna 1,30 m.",
        ],
      },
      {
        nazwa: "Basen schładzający",
        typ: "Jacuzzi / basen",
        strefa: "Wewnętrzna",
        temperatura: "12–15 °C",
        wilgotnosc: "100%",
        cechy: [
          "Niecka z lodowatą wodą tuż przy wyjściach z kabin saunowych.",
          "Szybko obniża temperaturę ciała i zamyka pory po seansie.",
          "Głębokość maksymalna 1,20 m.",
        ],
      },
      {
        nazwa: "Jacuzzi pod Gwiazdami",
        typ: "Jacuzzi / basen",
        strefa: "Zewnętrzne (całoroczne)",
        temperatura: "35–37 °C",
        wilgotnosc: "100%",
        cechy: [
          "Wanna z hydromasażem na świeżym powietrzu w ogrodzie SPA.",
          "Intymna, bąbelkowa kąpiel z widokiem na niebo (popularna wieczorami).",
        ],
      },
    ],
    ceremonie: harmonogram((dzien) => {
      const wcenie = [
        ...godziny(["10:00", "13:00", "17:00", "19:00", "21:00", "22:00"], "Ceremonia zapachowa"),
        ...godziny(["14:00", "16:00", "19:00", "20:00"], "Aromaterapia"),
      ]
      const platne = [
        ...godziny(["11:00", "12:00", "14:00", "15:00", "16:00", "18:00", "20:00"], "Ceremonia Kelo (automat)", {
          platne: true,
        }),
        ...godziny(["19:15", "20:15"], "Seans specjalny", { platne: true }),
      ]
      if (dzien !== "Sobota" && dzien !== "Niedziela") {
        platne.push(...godziny(["18:15"], "Rytuał kosmetyczny", { platne: true }))
      }
      return [...wcenie, ...platne]
    }),
  },
  {
    id: "teatralna",
    nazwa: "Saunarium Wrocławskie Centrum SPA",
    zarzadca: "Wrocławskie Centrum SPA Sp. z o.o.",
    adres: "ul. Teatralna 10-12, 50-055 Wrocław",
    dzielnica: "Stare Miasto",
    ratingLGBT: 5,
    lat: 51.1062,
    lng: 17.0345,
    godzinyTekst: "Pon – Niedz: 10:00 – 24:00",
    godzinyOtwarcia: godzinyOtw([{ dni: DNI_TYGODNIA, od: "10:00", do: "24:00" }]),
    opis:
      "Zabytkowy, klimatyczny obiekt w samym centrum. Sauny suche, łaźnie parowe, seanse zapachowe oraz historyczny basen z 1897 roku.",
    zasady: [
      "Strefa całkowicie beztekstylna — saunujemy nago (strój kąpielowy zatrzymuje pot).",
      "W saunach suchych obowiązkowy ręcznik pod każdą częścią ciała.",
      "Poniedziałki: dedykowane ceremonie zapachowe wyłącznie dla kobiet (17:00 i 19:00).",
    ],
    infrastruktura: [
      "Prysznice schładzające z zimną wodą",
      "Historyczny basen z 1897 roku",
      "Strefa wypoczynku, ceremonie prowadzone przez saunamistrzów",
    ],
    sauny: [
      {
        nazwa: "Sauna Infrared",
        typ: "Infrared",
        strefa: "Koedukacyjna",
        temperatura: "40–50 °C",
        wilgotnosc: "niska",
        cechy: ["Promienniki podczerwieni zamiast pieca.", "Wspomaga regenerację mięśni i krążenie."],
      },
      {
        nazwa: "Sauna Parkowa",
        typ: "Fińska / sucha",
        strefa: "Koedukacyjna",
        temperatura: "104 °C",
        wilgotnosc: "15%",
        cechy: ["Tradycyjna sauna fińska z piecem kamiennym.", "Kamienie można polewać wodą."],
      },
      {
        nazwa: "Sauna Feniks",
        typ: "Fińska / sucha",
        strefa: "Koedukacyjna",
        temperatura: "70–120 °C",
        wilgotnosc: "10–20%",
        cechy: ["Gorąca sauna fińska o zmiennej temperaturze.", "Możliwość uderzeń pary (polewanie wodą)."],
      },
      {
        nazwa: "Sauna Młyn",
        typ: "Fińska / sucha",
        strefa: "Koedukacyjna",
        temperatura: "65–70 °C",
        wilgotnosc: "5–15%",
        cechy: ["Łagodniejsza odmiana sauny fińskiej.", "Głęboko relaksuje i pobudza krążenie."],
      },
      {
        nazwa: "Łaźnia Marmurowa",
        typ: "Parowa",
        strefa: "Koedukacyjna",
        temperatura: "43–46 °C",
        wilgotnosc: "100%",
        cechy: ["Klasyczna łaźnia parowa rodem ze starożytnego Rzymu.", "Maksymalna wilgotność przy niższej temperaturze."],
      },
      {
        nazwa: "Łaźnia Lazurowa",
        typ: "Parowa",
        strefa: "Koedukacyjna",
        temperatura: "40–50 °C",
        wilgotnosc: "100%",
        cechy: ["Intensywnie rozgrzewa i relaksuje.", "Wzmacnia odporność i przyspiesza detoksykację."],
      },
      {
        nazwa: "Łaźnia Mineralna",
        typ: "Solna",
        strefa: "Koedukacyjna",
        temperatura: "25–30 °C",
        wilgotnosc: "30–45%",
        cechy: ["Inhalacja z naturalnej soli ciechocińskiej.", "Udrażnia drogi oddechowe, wspomaga zatoki."],
      },
      {
        nazwa: "Jacuzzi",
        typ: "Jacuzzi / basen",
        strefa: "Koedukacyjna",
        temperatura: "32–34 °C",
        wilgotnosc: "100%",
        cechy: ["Ciepła kąpiel bąbelkowa rozluźniająca mięśnie.", "Poprawia krążenie."],
      },
      {
        nazwa: "Jacuzzi — basen historyczny z 1897 r.",
        typ: "Jacuzzi / basen",
        strefa: "Koedukacyjna",
        temperatura: "32–34 °C",
        wilgotnosc: "100%",
        cechy: ["Kąpiel w zabytkowym wnętrzu z XIX wieku.", "Regeneruje i redukuje stres."],
      },
      {
        nazwa: "Baseny zimny i ciepły",
        typ: "Jacuzzi / basen",
        strefa: "Koedukacyjna",
        temperatura: "10–30 °C",
        wilgotnosc: "100%",
        cechy: ["Kąpiele kontrastowe ciepło–zimno.", "Stymulują i wzmacniają odporność."],
      },
    ],
    ceremonie: harmonogram((dzien) => {
      const std = godziny(["12:30", "14:30", "16:30", "18:30", "19:30", "20:30", "21:30"], "Ceremonia standardowa")
      const extra: Ceremonia[] = []
      if (dzien === "Poniedziałek" || dzien === "Czwartek") {
        extra.push(...godziny(["19:30"], "Ceremonia 3×5 min"))
      }
      if (dzien === "Poniedziałek") {
        extra.push(...godziny(["17:00", "19:00"], "Ceremonia dla kobiet"))
      }
      return [...std, ...extra]
    }),
  },
  {
    id: "orbita",
    nazwa: "Sauna Pływalnia Orbita",
    zarzadca: "WCT Spartan Wrocław",
    adres: "ul. Wejherowska 34, 54-239 Wrocław",
    dzielnica: "Fabryczna / Pilczyce",
    ratingLGBT: 1,
    lat: 51.1275,
    lng: 16.9881,
    godzinyTekst: "Pon – Niedz: 07:00 – 22:00 (środy od 17:00 tylko dla kobiet)",
    godzinyOtwarcia: godzinyOtw([{ dni: DNI_TYGODNIA, od: "07:00", do: "22:00" }]),
    opis: "Kameralna strefa (sauna fińska, parowa, infrared) przy krytej pływalni na zachodzie miasta.",
    zasady: [
      "Strefa nietekstylna — wymagany naturalny ręcznik lub prześcieradło.",
      "Środy to dni wyłącznie dla kobiet.",
    ],
    infrastruktura: ["Strefa schładzania z natryskami", "Oszklony taras wypoczynkowy", "Sąsiedztwo krytej pływalni"],
    sauny: [
      {
        nazwa: "Sauna Fińska",
        typ: "Fińska / sucha",
        strefa: "Koedukacyjna",
        temperatura: "85–100 °C",
        wilgotnosc: "10–15%",
        cechy: ["Klasyczna drewniana kabina o wysokiej temperaturze.", "Regularne ceremonie zapachowe z saunamistrzem."],
      },
      {
        nazwa: "Łaźnia Parowa (Rzymska)",
        typ: "Parowa",
        strefa: "Koedukacyjna",
        temperatura: "45–55 °C",
        wilgotnosc: "100%",
        cechy: ["Gęsta para, wnętrze wyłożone ceramiką.", "Łagodna alternatywa dla saun suchych."],
      },
      {
        nazwa: "Sauna Ziołowa",
        typ: "Ziołowa",
        strefa: "Koedukacyjna",
        temperatura: "45–60 °C",
        wilgotnosc: "40–50%",
        cechy: ["Naturalne aromaty i napary ziół.", "Odpręża układ nerwowy, ułatwia oddychanie."],
      },
      {
        nazwa: "Sauna Solna / Solankowa",
        typ: "Solna",
        strefa: "Koedukacyjna",
        temperatura: "45–65 °C",
        wilgotnosc: "30–40%",
        cechy: ["Bryły soli kamiennej uwalniają mikroelementy.", "Tworzy nadmorski mikroklimat."],
      },
      {
        nazwa: "Sauna Infrared",
        typ: "Infrared",
        strefa: "Koedukacyjna",
        temperatura: "40–60 °C",
        wilgotnosc: "niska",
        cechy: ["Ciepło wnika w głąb tkanek i mięśni.", "Wspomaga regenerację po treningu."],
      },
    ],
    ceremonie: harmonogram((dzien) =>
      godziny(
        ["17:30", "18:30", "19:30", "20:30"],
        "Ceremonia zapachowa",
        dzien === "Środa" ? { uwaga: "Dzień tylko dla kobiet!" } : undefined,
      ),
    ),
  },
  {
    id: "centrum_sleza",
    nazwa: "Saunarium Centrum Rekreacyjne Ślęza",
    zarzadca: "Centrum Ślęza",
    adres: "ul. Błękitna 2, 55-040 Ślęza (Bielany Wrocławskie)",
    dzielnica: "Pod Wrocławiem",
    ratingLGBT: 4,
    lat: 51.0392,
    lng: 16.9744,
    godzinyTekst: "Pon – Pt: 15:00 – 22:00, Sob – Niedz: 12:00 – 22:00",
    godzinyOtwarcia: godzinyOtw([
      { dni: POWSZEDNIE, od: "15:00", do: "22:00" },
      { dni: WEEKEND, od: "12:00", do: "22:00" },
    ]),
    opis:
      "Ceniony obiekt z profesjonalnymi ceremoniami zapachowymi, strefą beztekstylną, ogrodem i bogatą infrastrukturą schładzania.",
    zasady: ["Strefa poprawności saunowej — saunowanie bez strojów tekstylnych."],
    infrastruktura: [
      "Ogród saunowy (wyjście na świeże powietrze)",
      "Niecki z zimną wodą do schładzania",
      "Fontanna lodowa (wytwornica lodu)",
      "Wypoczywalnia z tężnią solankową",
      "Stanowiska do podgrzewania i schładzania stóp",
    ],
    sauny: [
      {
        nazwa: "Sauna Fińska",
        typ: "Fińska / sucha",
        strefa: "Koedukacyjna",
        temperatura: "80–100 °C",
        wilgotnosc: "5–15%",
        cechy: ["Bardzo wysoka temperatura, dwie kabiny.", "Dedykowana seansom aromaterapeutycznym."],
      },
      {
        nazwa: "Sauna Solna",
        typ: "Solna",
        strefa: "Koedukacyjna",
        temperatura: "50–70 °C",
        wilgotnosc: "umiarkowana",
        cechy: ["Ściany z naturalnych brył soli.", "Działa jak naturalny inhalator."],
      },
      {
        nazwa: "Sauna Parowa (Łaźnia rzymska)",
        typ: "Parowa",
        strefa: "Koedukacyjna",
        temperatura: "45–50 °C",
        wilgotnosc: "100%",
        cechy: ["Wnętrze z ceramiki i mozaiki, gęsta para.", "Dwie kabiny parowe w obiekcie."],
      },
      {
        nazwa: "Sauna Infrared",
        typ: "Infrared",
        strefa: "Koedukacyjna",
        temperatura: "40–60 °C",
        wilgotnosc: "20–25%",
        cechy: ["Promienniki podczerwieni wnikające pod skórę.", "Idealna na bóle stawów."],
      },
    ],
    ceremonie: harmonogram(() => [
      ...godziny(["15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"], "Ceremonia aromaterapeutyczna"),
      ...godziny(["20:00"], "Rytuał mis tybetańskich"),
    ]),
  },
  {
    id: "aquapark_brochow",
    nazwa: "Saunarium Aquapark Brochów",
    zarzadca: "Wrocławski Park Wodny S.A.",
    adres: "ul. Polna 10, 55-010 Wrocław",
    dzielnica: "Brochów",
    ratingLGBT: 3,
    lat: 51.0778,
    lng: 17.0792,
    godzinyTekst: "Pon – Pt: 14:00 – 22:00, Sob – Niedz: 08:00 – 22:00 (strefę opuścić do 21:40)",
    godzinyOtwarcia: godzinyOtw([
      { dni: POWSZEDNIE, od: "14:00", do: "22:00" },
      { dni: WEEKEND, od: "08:00", do: "22:00" },
    ]),
    opis: "Kameralna, osiedlowa strefa z saunami fińskimi, łaźnią parową, tężnią solną i wydzieloną strefą kobiecą.",
    zasady: [
      "Strefa wyłącznie dla osób pełnoletnich, całkowicie beztekstylna.",
      "Wydzielona strefa kobieca z dedykowanymi saunami.",
    ],
    infrastruktura: [
      "Ogród saunowy zewnętrzny",
      "Halodarium i Tepidarium (strefa solno-cieplna)",
      "Bary i strefa schładzania (ceber z lodowatą wodą)",
    ],
    sauny: [
      {
        nazwa: "Sauna Fińska (Główna)",
        typ: "Fińska / sucha",
        strefa: "Koedukacyjna",
        temperatura: "85–100 °C",
        wilgotnosc: "10–15%",
        cechy: ["Duża sauna sucha z piecem kamiennym.", "Główne miejsce ceremonii zapachowych."],
      },
      {
        nazwa: "Sauna Sucha „Aromi”",
        typ: "Fińska / sucha",
        strefa: "Kobieca",
        temperatura: "90 °C",
        wilgotnosc: "10–20%",
        cechy: ["Sauna fińska w strefie tylko dla kobiet.", "Seanse aromaterapeutyczne."],
      },
      {
        nazwa: "Biosauna „Ihana”",
        typ: "Biosauna",
        strefa: "Kobieca",
        temperatura: "60 °C",
        wilgotnosc: "40–50%",
        cechy: ["Łagodniejsza sauna dla kobiet.", "Dla osób wrażliwych na wysokie temperatury."],
      },
      {
        nazwa: "Łaźnia Parowa",
        typ: "Parowa",
        strefa: "Koedukacyjna",
        temperatura: "40–45 °C",
        wilgotnosc: "100%",
        cechy: ["Kabina parowa wyłożona ceramiką.", "Oczyszcza skórę i nawilża drogi oddechowe."],
      },
    ],
    ceremonie: harmonogram(() => [
      ...godziny(["16:00", "17:00"], "Aromaterapia"),
      ...godziny(["18:00", "19:00", "20:00"], "Ceremonia zapachowa"),
    ]),
  },
  {
    id: "aquapark_zakrzow",
    nazwa: "Saunarium Aquapark Zakrzów",
    zarzadca: "Wrocławski Park Wodny S.A.",
    adres: "ul. Wilanowska 29, 51-206 Wrocław",
    dzielnica: "Psie Pole / Zakrzów",
    ratingLGBT: 3,
    lat: 51.1555,
    lng: 17.1189,
    godzinyTekst: "Pon – Pt: 14:00 – 22:00, Sob – Niedz: 08:00 – 22:00 (strefę opuścić do 21:40)",
    godzinyOtwarcia: godzinyOtw([
      { dni: POWSZEDNIE, od: "14:00", do: "22:00" },
      { dni: WEEKEND, od: "08:00", do: "22:00" },
    ]),
    opis: "Nowoczesna, kameralna strefa relaksu na Psim Polu — sauny fińskie i parowe w klimacie wyciszenia.",
    zasady: [
      "Strefa wyłącznie dla osób pełnoletnich (18+) — oaza ciszy.",
      "Saunowanie nago przy użyciu bawełnianego ręcznika.",
    ],
    infrastruktura: [
      "Strefa relaksu i wyciszenia",
      "Nowoczesne natryski i prysznice schładzające",
      "Sąsiedztwo jacuzzi oraz strefy fitness",
    ],
    sauny: [
      {
        nazwa: "Sauna Fińska (Premium)",
        typ: "Fińska / sucha",
        strefa: "Koedukacyjna",
        temperatura: "85–100 °C",
        wilgotnosc: "10%",
        cechy: ["Luksusowy design i pełna funkcjonalność.", "Nastrojowe światło do głębokiego wyciszenia."],
      },
      {
        nazwa: "Sauna Sucha Aromatyczna (Ceremonialna)",
        typ: "Fińska / sucha",
        strefa: "Koedukacyjna",
        temperatura: "80–90 °C",
        wilgotnosc: "10–20%",
        cechy: ["Dedykowana seansom aromaterapeutycznym.", "Regularne ceremonie zapachowe."],
      },
      {
        nazwa: "Łaźnia Parowa",
        typ: "Parowa",
        strefa: "Koedukacyjna",
        temperatura: "40–45 °C",
        wilgotnosc: "100%",
        cechy: ["Maksymalna wilgotność powietrza.", "Pobudza krążenie i zmiękcza naskórek."],
      },
    ],
    ceremonie: harmonogram((dzien) => {
      const aroma = godziny(["14:00", "16:00", "19:00", "20:00"], "Aromaterapia")
      const zapach =
        dzien === "Sobota" || dzien === "Niedziela"
          ? godziny(["10:00", "13:00", "17:00", "19:00", "21:00"], "Ceremonia zapachowa")
          : godziny(["17:00", "19:00", "21:00"], "Ceremonia zapachowa")
      return [...aroma, ...zapach]
    }),
  },
]

export const TYPY_SAUN: TypSauny[] = [
  "Fińska / sucha",
  "Parowa",
  "Biosauna",
  "Solna",
  "Ziołowa",
  "Infrared",
  "Jacuzzi / basen",
]

export const ZASADY_SAUNOWANIA = [
  {
    tytul: "Przed wejściem",
    punkty: [
      "Nie korzystaj z sauny na czczo ani tuż po obfitym posiłku (odczekaj ok. 2 godziny).",
      "Załatw potrzeby fizjologiczne, zdejmij biżuterię i zegarek.",
      "Dokładnie umyj całe ciało wodą z mydłem i wytrzyj do sucha.",
      "Upewnij się, że nie masz zdrowotnych przeciwwskazań.",
      "Zostawiamy obuwie na zewnątrz oraz nie wnosimy napojów.",
    ],
  },
  {
    tytul: "W środku sauny",
    punkty: [
      "Zaczynaj od najniższej ławki, stopniowo przechodząc wyżej.",
      "Podłóż ręcznik pod każdą część ciała mającą kontakt z drewnem.",
      "Nie przebywaj w saunie dłużej niż 15 minut.",
      "Chwilę przed wyjściem usiądź, jeśli leżałeś.",
      "Do łaźni, czyli saun tureckich, nie wnosimy żadnych tekstyliów.",
    ],
  },
  {
    tytul: "Schładzanie i odpoczynek",
    punkty: [
      "Spłucz pot ciepłą wodą, potem schładzaj się zimnym prysznicem.",
      "Schładzanie zaczynaj od części ciała najdalej od serca, na końcu kark i głowa.",
      "Wykonaj 2–3 cykle: nagrzewanie → schładzanie → odpoczynek.",
      "Odpoczywaj minimum tyle, ile trwał seans, i uzupełniaj płyny.",
    ],
  },
  {
    tytul: "Dobre praktyki",
    punkty: [
      "Przeznacz na wizytę min. 1,5–2 godziny — to wypoczynek, nie pośpiech.",
      "Nie pij alkoholu przed saunowaniem.",
      "Nie korzystaj z sauny po wzmożonym wysiłku fizycznym.",
      "Korzystaj z sauny regularnie, np. 1–3 razy w tygodniu.",
    ],
  },
]

// Zakres temperatur występujący w danych — używany m.in. przez suwak filtra.
export const TEMP_MIN = 10
export const TEMP_MAX = 120

// Parsuje tekst temperatury (np. "85–95 °C", "100 °C", "40-50°C") na zakres liczbowy.
// Zwraca null, gdy nie da się odczytać żadnej liczby.
export function parsujTemperature(tekst: string): { min: number; max: number } | null {
  const liczby = tekst.match(/\d+/g)
  if (!liczby || liczby.length === 0) return null
  const wartosci = liczby.map(Number)
  return { min: Math.min(...wartosci), max: Math.max(...wartosci) }
}

// Czy sauna mieści się (choć częściowo) w wybranym zakresie temperatur?
export function saunaWZakresie(sauna: Sauna, min: number, max: number): boolean {
  const zakres = parsujTemperature(sauna.temperatura)
  if (!zakres) return false
  // Nakładanie się przedziałów [zakres.min, zakres.max] i [min, max].
  return zakres.max >= min && zakres.min <= max
}
