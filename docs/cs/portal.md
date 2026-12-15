# Paprsek Portal — 15. 12. 2026
## Architektura
40 lokalizovaných cest, sdílené CSS a čtyři ES moduly. Statické soubory v public, Cloudflare stávající konfigurace. Výpočty v prohlížeči; bez API, účtu, uploadu, závislostí či napojení na laser. Vzhled ukládá jedinou lokální preferenci; CSP povoluje pouze vlastní skripty a blob obrázky. 
## Nástroje
- DPI = 25,4 / rozteč mm. Kerf = nominální vnější šířka − měřená šířka. Cena = (materiál + čas × hodinové sazby) × přirážka. Využití desky = maximum dvou pravidelných mřížek, nikoli nesting.
- SVG: jmenovka, geometrická mřížka, hvězda, panely krabičky bez spojů, náčrt stojánku, elipsy. Export mm; kontrola rozměrů povinná. Kalibrační mřížka pouze s textovými popisy; žádné přiřazení výrobních parametrů. QR v1-L, byte režim, maska 0, 1–17 ASCII; čtyři moduly klidové zóny. 
- Kontrola souborů: G-kód lexikální počty a varovné příkazy, GRBL $$ duplikáty a chybějící klíče, SVG rozměry a identické řetězce cest, indikace otevřených cest a rizikových prvků. Nejde o geometrické ani bezpečnostní schválení.
- Lab: lokální PNG/JPEG/WebP do 8 MB, 20 MP limit po dekódování, nejdelší strana 512 px. Kompozice na bílé, jas, kontrast, inverze, práh a Floyd–Steinberg. PNG a SVG horizontálních pixelových úseků; není přesné trasování desktopu.
- Relief: digitální prahové masky 2–12 vrstev bez hloubky v mm či G-kódu. 
- Katalog: 17 skupin, filtrace, porovnání; materiály 47 položek, bez receptů. Data převzata z laser 092bf37610c0272dcc9bbe8233f28406c45fc16e. 
- Akademie: šest základních témat a kontrolní seznam. Lokální zpráva JSON pro podporu; nic se neodesílá. Vyhledávání indexu témat a katalogu, nikoli plnotextové prohledávání.
## Zbývající podmínky
Skutečné fotografie, snímky desktopu, revize desek, úplný parser a geometrie, spoje, shoda algoritmů, veřejná galerie, účty a prodej vyžadují další implementaci nebo podklady. Testy viz docs/testing. Nejde o schválení výroby.

## Revize 2: orientace a vizualizace
Všech 40 stran sdílí strom navigace. Atlas má šest kategorií, stavové filtry, počet výsledků a detail. Volitelný přepínač načítá externí náhledy bez referreru; poskytovatel může získat IP adresu. Zdroj/licence v detailu. Nedostupné obrázky mají textovou náhradu. Projekty ukazují výstupy generátoru pro výchozí parametry, ne fotografii výrobku. Lab, Relief a porovnání strojů mají kontextové panely. Funkce výpočtů nezměněny.

Lokální obrazová knihovna: 27 WebP souborů, 31 ze 47 materiálových karet (čtyři označené příklady obecných kategorií). Obrázky se načítají automaticky; dřívější externí přepínač byl odstraněn.

Revize 3: atlas řadí podle názvu, má reset filtrů a filtr s obrázkem; vyhledávání otevírá konkrétní záznam. 32 lokálních obrázků / 36 z 47 karet. Nástroje mají tři přepínatelné skupiny. Lab slučuje překreslování do snímku, při změně vstupu ruší starý export. Generátor stojánku používá dva uzavřené obrysy místo překrývajících se drah; stále pouze náčrt k ověření.

Revize 4: šest hlavních vstupů (Software, Atlas, Projekty, Akademie, Nástroje, Podpora); podrobné funkce dostupné horními nabídkami a vyhledáváním, bez duplicitní stěny 13 karet. Galerie je inspirace, nikoli nová databáze skutečných projektů. Dosavadní kalkulačky, analýzy, generátory, Lab, Relief, atlas, vyhledávání a dokumentační obsah zůstaly zachované.
