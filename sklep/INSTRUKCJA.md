# Publikacja krok po kroku

Haseł, plików `.p8` i kluczy podpisu nie wklejaj na czat ani do repozytorium.
Identyfikator `io.github.pior3k.habiland` jest stały od pierwszego wgrania do sklepu.

## iPhone (bez Maca)
1. Załóż płatne konto w Apple Developer Program (99 USD rocznie), najprościej w aplikacji Apple Developer na iPhonie. Na koncie prywatnym App Store pokazuje Twoje imię i nazwisko.
2. Na developer.apple.com w Identifiers dodaj App ID `io.github.pior3k.habiland`.
3. W App Store Connect dodaj aplikację z tym identyfikatorem, językiem polskim i nazwą z `OPIS.md`.
4. W Users and Access > Integrations utwórz klucz App Store Connect API z rolą App Manager i pobierz plik `.p8`. Można go pobrać tylko raz.
5. Zaloguj się na codemagic.io przez GitHuba, na koncie prywatnym (500 darmowych minut miesięcznie), i dodaj repozytorium `habiland`.
6. W Codemagic, w integracji Developer Portal, dodaj klucz pod nazwą `habiland`.
7. W Code signing identities > iOS certificates wygeneruj certyfikat Apple Distribution.
8. Na developer.apple.com w Profiles utwórz profil App Store Connect dla tego App ID i certyfikatu, a potem dodaj go w Codemagic w iOS provisioning profiles.
9. Uruchom „iPhone (TestFlight)”. Gotową wersję zainstalujesz z aplikacji TestFlight.
10. Po testach uzupełnij stronę w App Store Connect i wyślij aplikację do oceny.

## Android
1. Załóż konto w Google Play Console (25 USD jednorazowo) i potwierdź tożsamość.
2. Utwórz klucz podpisu na komputerze z Javą i zrób jego kopię w bezpiecznym miejscu:
   `keytool -genkeypair -v -keystore habiland.jks -alias habiland -keyalg RSA -keysize 2048 -validity 10000`
3. W Codemagic, w Code signing identities > Android keystores, dodaj go pod nazwą `habiland`.
4. Uruchom „Android (Google Play)” i wgraj powstały plik `.aab` do testów zamkniętych.
5. Nowe konto prywatne musi mieć co najmniej 12 testerów zapisanych bez przerwy przez 14 dni. Dopiero potem można poprosić o publikację.
6. Uzupełnij stronę i formularze według `OPIS.md`.

## Przed publikacją
- Sprawdzenie na prawdziwym iPhonie i Androidzie: zapis danych, przypomnienie, wysyłanie kodów, kopia, usuwanie danych, klawiatura, odliczanie przerw w treningu i sygnał w biegu.
- Przejrzenie planów treningowych i porad przez trenera lub lekarza.
- Ustalenie, czy jesteś przedsiębiorcą (trader) według unijnych przepisów. Obie platformy o to pytają, a dane przedsiębiorcy są publiczne.

## Kolejne wersje
Zmień wersję w `android/app/build.gradle` (`versionName`) i w projekcie iOS (`MARKETING_VERSION`). Numer kompilacji rośnie sam.
