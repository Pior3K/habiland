# Habiland (przeglądarka, Android i iPhone)

Aplikacja do nawyków: budowanie dobrych, ograniczanie złych, treningi, bieganie i mały świat, który rośnie razem z postępami.
Działa w przeglądarce: https://pior3k.github.io/habiland/

Jeden kod dla wszystkich wersji, na telefony przez Capacitor.

- `src/strona.html`: szkielet strony i okna z formularzami
- `src/style.css`: wygląd, jasny i ciemny motyw
- `src/js/`: aplikacja w częściach, sklejana w kolejności nazw plików. Ćwiczenia są w `54-cwiczenia.js`, plany w `55-plany.js`, porady i źródła w `65-porady.js`, ankieta w `70-ankieta.js`
- `src/native.js`: zapis na telefonie, przypomnienia, przycisk Wstecz
- `docs/`: wersja instalowana z przeglądarki, tworzy ją `npm run web`
- `testy/`: dane zapisane przez pierwszą wersję. Testy sprawdzają na nich, że po zmianach nic nie ginie
- `android/`, `ios/`: projekty dla sklepów

Potrzebny jest Node 24 lub nowszy, a do testów także Playwright.

    npm install
    npm run web       # składa docs/
    npm test          # sprawdza docs/, sam wybrany zestaw: npm test -- trening
    npm run android   # otwiera Android Studio
    npm run ios       # otwiera Xcode, tylko na Macu

Identyfikator aplikacji: `io.github.pior3k.habiland`. Po publikacji nie da się go zmienić.
Dane są zapisywane tylko na telefonie. Kont i synchronizacji nie ma.
Nazwy nawyków, ćwiczeń i planów w kodzie są kluczami zapisanych danych, więc nie zmieniaj ich bez przeniesienia starych wpisów.

Publikacja w sklepach: [instrukcja](sklep/INSTRUKCJA.md), [teksty i odpowiedzi](sklep/OPIS.md).
Budowanie w chmurze, także na iPhone'a bez Maca, opisuje `codemagic.yaml`.
