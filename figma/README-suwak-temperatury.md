# Figma — Suwak temperatury (wersja 2)

Plik do odtworzenia w Figmie nowej funkcji: **wyszukiwanie sauny za pomocą suwaka temperatury**.

## Jak wczytać do Figmy

1. Otwórz Figmę → utwórz nowy plik.
2. Przeciągnij `figma/wyszukiwarka-suwak-temperatury.svg` bezpośrednio na kanwę
   (albo `Menu → File → Place image / Import`).
3. SVG wczyta się jako edytowalna grupa warstw — prostokąty, teksty i okręgi
   (uchwyty suwaka) są osobnymi obiektami, gotowe do zamiany na komponenty.

> Figma importuje natywnie format **SVG**, dlatego makieta jest dostarczona jako `.svg`
> (a nie `.fig`, którego nie da się wygenerować plikiem tekstowym). Po imporcie
> wszystko jest w pełni edytowalne.

---

## Tokeny kolorów (Figma Variables / Styles)

| Token | HEX | Zastosowanie |
|---|---|---|
| `background` | `#FBF8F1` | tło strony |
| `card` | `#FEFCF8` | karta suwaka, karty wyników |
| `foreground` | `#44372E` | teksty główne |
| `muted-foreground` | `#8A7E6E` | podpisy, skala, placeholdery |
| `border` | `#E7E0D4` | obramowania, nieaktywny tor suwaka |
| `primary` (terakota) | `#B5623A` | aktywny zakres suwaka, uchwyty, wartość |
| `accent` (zieleń lasu) | `#2F6B53` | baner najbliższej ceremonii |

Typografia: nagłówki — **Fraunces** (serif), treść/UI — **Geist / Arial**, wartości liczbowe — font monospace.

---

## Komponent: „Suwak temperatury" (range slider)

Karta `880 × 104`, róg `12`, tło `card`, obramowanie `border`, padding `20`.

**Budowa (auto-layout pionowy, gap 16):**

1. **Wiersz nagłówka** (auto-layout poziomy, justify: space-between)
   - lewo: ikona termometru (`primary`) + label „Temperatura sauny" (14 px, 600, `foreground`)
   - prawo: wartość zakresu, np. `70–110 °C` (monospace, 14 px, 700, `primary`) — aktualizowana na żywo
2. **Tor suwaka** (wysokość 6 px, róg pełny)
   - tor nieaktywny: `border`
   - zakres aktywny (między uchwytami): `primary`
   - 2 uchwyty: okrąg 22 px, wypełnienie `card`, obrys `primary` 2,5 px
3. **Skala** (auto-layout poziomy, space-between): `10 °C` … `120 °C` (12 px, `muted-foreground`)

### Parametry
- zakres: **10 – 120 °C**, krok **5 °C**, dwa uchwyty (min/max)
- domyślnie pełny zakres (filtr nieaktywny)

### Stany do narysowania jako warianty komponentu
| Wariant | Opis |
|---|---|
| `default` | pełny zakres 10–120, tor w całości terakotowy |
| `zawężony` | uchwyty przesunięte, np. 70–110, aktywny środek |
| `hover-uchwyt` | uchwyt z subtelnym pierścieniem (ring `primary` 20% alpha) |
| `focus-uchwyt` | wyraźny pierścień fokusa (dostępność klawiaturą) |

---

## Logika filtrowania (do notatki dla zespołu)

- Każda sauna ma temperaturę zapisaną jako tekst, np. `"85–95 °C"`, `"100 °C"`.
- Parser wyciąga liczby i wyznacza zakres `[min, max]` sauny.
- Saunarium pojawia się w wynikach, jeśli **co najmniej jedna** jego sauna
  nachodzi na wybrany zakres suwaka (`saunaMax ≥ wybMin` i `saunaMin ≤ wybMax`).
- Suwak łączy się (AND) z pozostałymi filtrami: tekst, typ sauny, „ceremonia dziś".
- „Wyczyść filtry" resetuje suwak do pełnego zakresu 10–120 °C.

---

## Umiejscowienie na stronie

Karta suwaka leży w sekcji „Znajdź swoje saunarium", **pod** chipami typów saun,
a **nad** wierszem „Tylko z nadchodzącą ceremonią dziś". Licznik wyników
(`Znaleziono N saunariów`) reaguje na suwak w czasie rzeczywistym.
