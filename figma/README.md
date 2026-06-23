# Saunaria Wrocław — projekt do Figmy

Kompletny zestaw makiet strony, gotowy do otwarcia i edycji w Figmie. Pliki są
zapisane w formacie **SVG**, który Figma importuje natywnie — każdy kształt, tekst
i kolor staje się w pełni edytowalną warstwą (Figma nie pozwala generować
własnego pliku `.fig` poza aplikacją, dlatego SVG to najpewniejszy sposób na
„uruchomienie" projektu w Figmie).

## Zawartość

| Plik | Ekran | Rozmiar ramki |
|------|-------|---------------|
| `00-style-guide.svg` | System projektowy: kolory, typografia, komponenty | 1440 × 900 |
| `01-hero.svg` | Sekcja powitalna (hero) | 1440 × 760 |
| `02-wyszukiwarka.svg` | Wyszukiwarka: szukajka, filtry, suwak temperatury, karty | 1440 × 1060 |
| `03-szczegoly-obiektu.svg` | Okno szczegółów obiektu (dialog) | 1440 × 1040 |
| `04-zasady.svg` | Zasady poprawnego saunowania | 1440 × 900 |
| `05-suwak-temperatury-stany.svg` | Stany komponentu suwaka temperatury | — |
| `06-karta-saunarium.svg` | Karta saunarium w 3 stanach (otwarte / ceremonia trwa / zamknięte) | 1280 × 620 |
| `07-terminarz-ceremonii.svg` | Tygodniowy terminarz ceremonii (zakładki + lista) | 820 × 880 |
| `08-szczegoly-sauny.svg` | Okno szczegółów pojedynczej sauny (dialog) | 900 × 660 |
| `09-komponenty-stany.svg` | Biblioteka stanów: licznik, ocena LGBT+, plakietki, przyciski, filtry | 1200 × 780 |
| `10-stopka-i-puste-stany.svg` | Stopka, brak wyników, stan wczytywania | 1440 × 720 |
| `11-mobile.svg` | Widoki mobilne: hero i wyszukiwarka (390 px) | 940 × 960 |

## Jak otworzyć w Figmie

1. Otwórz Figmę (web lub aplikacja) i utwórz nowy plik (**New design file**).
2. Przeciągnij wszystkie pliki `.svg` z tego folderu wprost na kanwę
   (lub: menu **File → Place image / Import**).
3. Każdy SVG pojawi się jako grupa warstw. Zaznacz grupę i naciśnij
   **Ctrl/Cmd + G → Frame selection** (lub prawym przyciskiem → *Frame selection*),
   aby zamienić ją w ramkę (Frame) — wtedy zachowuje się jak osobny ekran.
4. Ustaw ramki obok siebie, aby zbudować pełny widok strony.

## Czcionki

- **Nagłówki:** Fraunces (serif) — [Google Fonts](https://fonts.google.com/specimen/Fraunces)
- **Treść i interfejs:** Inter (sans-serif), w aplikacji webowej używany jest Geist;
  Inter jest najbliższym, domyślnie dostępnym w Figmie odpowiednikiem.

Jeśli nie masz zainstalowanej czcionki Fraunces, Figma poprosi o jej podmianę —
zainstaluj ją z Google Fonts lub wskaż inną serifową, aby zachować charakter projektu.

## Paleta (hex)

| Token | Hex | Zastosowanie |
|-------|-----|--------------|
| Background | `#FBF7F0` | tło strony (ciepła kremowa biel) |
| Card | `#FFFEFB` | tło kart i kontenerów |
| Foreground | `#3B2F26` | główny tekst |
| Muted text | `#8A7B6B` | tekst pomocniczy |
| Primary | `#B0613B` | terakota — akcja, akcenty |
| Accent | `#2E7657` | zieleń lasu — stan „otwarte" |
| Destructive | `#D64545` | czerwień — stan „zamknięte" |
| Secondary | `#EFE7DA` | plakietki, tła wtórne |
| Border | `#E7DECF` | obramowania |

Kolory tęczy dla wskaźnika LGBT+: `#e40303`, `#ff8c00`, `#ffed00`, `#008026`, `#004dff`.

## Uwagi

- Zdjęcie w hero i okładki kart są w makietach reprezentowane przez ciepłe
  wypełnienia/gradienty — w Figmie możesz podmienić je na właściwe zdjęcia
  (**Fill → Image**). W aplikacji webowej źródłem jest `/images/sauna-hero.png`.
- Makiety odzwierciedlają stan wdrożonej strony: filtry, suwak temperatury,
  licznik otwarcia/zamknięcia, wskaźnik „Przyjazne LGBT+" oraz terminarz ceremonii.
