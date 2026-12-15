# Laser-web

Samostatný veřejný produktový web Paprsku. První verze webu — **ChatGPT, 13. 12. 2026**.

## Struktura
- `public/index.html` — česká stránka.
- `public/en/index.html` — anglická verze.
- `public/assets/` — společný CSS a vlastní SVG ilustrace (nikoli screenshot produktu).
- `public/_headers` — bezpečnostní hlavičky statických odpovědí.
- `public/404.html` — vlastní chybová stránka.
- `wrangler.jsonc` — statické soubory existujícího Workeru `laser-web`.

## Lokálně
Bez npm instalace, frameworku a databáze:
```sh
python -m http.server 8080 --directory public
```
Otevřít http://localhost:8080/ nebo /en/. Lokální Python server neuplatňuje Cloudflare hlavičky ani vlastní 404.

## Cloudflare
Existující Workers Builds: main, kořen repozitáře, bez build command, deploy command `npx wrangler deploy`. Konfigurace zapíná veřejnou workers.dev adresu pro web a používá pouze statická aktiva, bez vlastního Worker kódu. Žádné GitHub Actions, cron, databáze, analytika, externí fonty nebo formuláře. Nepřidávat tajné údaje do public/ ani do gitu. Nepoužívat produkční aktualizační Worker `laser` pro tento web.

## Obsah a další práce
Aktuálně produktová prezentace vývojové verze: funkce, postup, plánované edice, kompatibilita, FAQ a stav vydání. Ceny, veřejné stažení, kontakty, objednávky a právní podmínky přidat až po schválení vlastníkem. Zatím žádné smyšlené ceny, zákaznické recenze ani aktivní nákup. Prověřit veřejné údaje a zveřejnit schválené právní texty před komerčním provozem. Logo/mark webu je provizorní vlastní vektorový symbol, nikoli náhrada loga programu.

## Evidence
ChatGPT — 13. 12. 2026: vytvořen první statický základ CZ/EN, vycházející z modro-tyrkysové identity Paprsku. Aplikace a její samostatný repozitář se nemění. 

## Produktové rozšíření — ChatGPT, 14. 12. 2026
- Zachováno statické nasazení, původní ilustrace, bezpečnostní hlavičky, 404 a oddělení od aktualizačního Workeru. Přidán produktový symbol z aplikace; původ a oprávnění k logu před komerčním vydáním ověřit.
- 7 českých a 7 anglických stránek: úvod, funkce, Trace Studio, kompatibilita, nápověda, vývoj, licence. Přidána mapa webu, canonical, hreflang a navigace mezi odpovídajícími překlady.
- Obsah je redakční výběr ze stavu zdrojové verze 0.10.17 ze 13. 12. 2026: menu a model editoru, katalog písem a strojů, Trace Studio, náhledy, uživatelská příručka, registr funkcí, právní a testovací evidence. Nejde o automatickou kopii interních dokumentů. 318/318 se vztahuje pouze k doložené bráně 0.10.16; fyzický test pouze k iCube Pro 5 W v 0.10.15. 17 profilů není 17 ověřených strojů. Trace Studio Pre-Alpha. Datum 1.0 je cíl.
- Žádné prodejní formuláře, instalátory, diagnostické údaje, soukromé dokumenty, nové závislosti nebo přístupové údaje. Veřejné právní texty, skutečné screenshoty, ověřená galerie, ceny a kontakty až po doložení a schválení. Nápověda je stručná redakční verze, ne kompletní kopie příručky.
- Kontrola před commitem: 14 HTML stránek, jedinečné ID v rámci stránky, všechny lokální odkazy a jazykové protějšky, žádné inline skripty, žádné externí požadavky na aktiva. Nejde o test vykreslení nebo měření živého webu.

## Audit a dokumentace — 15. 12. 2026
Opravný kandidát aktualizuje zdrojovou informaci na 0.10.24 a zachovává historickou evidenci testů. Nová [dokumentace](docs/README.md), [aktuální stav](docs/memory/STATUS.md), [audit](docs/audits/2026-12-15-web-audit.md) a [testy](docs/testing/README.md). Lokální kontrola: `python3 scripts/check_site.py`. Předchozí datum a čísla výše jsou historie, ne aktuální stav. Žádné nové závislosti ani Actions.

## Portal expansion (2026-12-15)
40 paired public routes plus 404. See docs/cs/portal.md and docs/en/portal.md. Local tools: calculators, lexical file inspection, QR (ASCII 1–17), calibration geometry, SVG generators, image processing, relief masks, catalogues, search, feedback. No laser control, account, payments or uploads. Run `python3 scripts/check_site.py` and `node --test scripts/tool-core.test.mjs`.

## Visual redesign — 2026-12-15
40 pages now use a shared responsive shell and compact intros, with an editorial home and specialized catalogue, project and image workspaces. Material atlas: 47 entries, six groups, filters and details. See docs/cs/design-system.md, docs/en/design-system.md and docs/internal/assets/MATERIAL-IMAGE-MAP.md for source and availability status. No account or payment activation.

## Local atlas imagery — 2026-12-15
27 WebP files now stored directly in Git and served as static assets; 31 of 47 material cards display images automatically, including four labelled category examples. 16 still lack an evidenced image. Source and licence register: docs/internal/assets/MATERIAL-IMAGE-MAP.md. No third-party image requests.

## Audit ergonomie a výkonu — 15. 12. 2026
40 dvojjazyčných cest + 404, 32 lokálních WebP / 36 z 47 karet, 11 bez doloženého snímku. Samostatný 2,6 kB shell, pracovní moduly pouze na stránkách nástrojů; kompaktní atlas, vysouvací menu, přepínač skupin nástrojů, vyhledávání s přímými odkazy. Předchozí odstavce jsou historie. Viz [audit](docs/audits/2026-12-15-ux-performance.md) a [testy](docs/testing/results/2026-12-15-ux-performance.md). Bez instalace závislostí: `npm test` a `npm run check` (Node/Python).

## Schválený vizuální směr — 15. 12. 2026
Oranžovo-černý fotografický koncept je nyní výchozí. Hlavní stránka bez boční navigace: horní nabídka, skutečné výřezy z odsouhlaseného AI návrhu, šest vstupů do portálu, interaktivní galerie a přehled schopností. 40 veřejných stránek + 404 sdílí nový vizuální systém; pracovní stránky zachovávají kontextovou navigaci. 13 lokálních WebP (131 240 B), bez změny výpočetního jádra nebo desktopové aplikace. Vizuály jsou ilustrace, nikoli fotografie skutečných výpalků ani screenshoty aplikace. Viz `docs/cs/design-system.md` a `docs/internal/assets/SHOWCASE-IMAGE-MAP.md`.
