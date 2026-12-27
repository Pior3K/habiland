# Habiland (Android i iPhone)

Jeden kod dla obu systemów (Capacitor).

- `src/index.html`: cała aplikacja (ekrany, punkty, rysunki)
- `src/native.js`: zapis na telefonie, przypomnienia, przycisk Wstecz
- `android/`, `ios/`: projekty dla sklepów

- `prototypy/`: prototypy nowych gier (`wieza`, `merge`, `rajd`), każda to jeden plik do otwarcia w przeglądarce; stałe do strojenia są na początku skryptu
- `docs/`: wersja instalowana z przeglądarki, tworzy ją `npm run web`

Potrzebny jest Node 24 lub nowszy.

    npm install
    npm run android   # otwiera Android Studio
    npm run ios       # otwiera Xcode, tylko na Macu

Identyfikator aplikacji: `io.github.pior3k.habiland`. Po publikacji nie da się go zmienić.
Dane są zapisywane tylko na telefonie. Kont i synchronizacji nie ma.

Publikacja w sklepach: [instrukcja](sklep/INSTRUKCJA.md), [teksty i odpowiedzi](sklep/OPIS.md).
Budowanie w chmurze, także na iPhone'a bez Maca, opisuje `codemagic.yaml`.
