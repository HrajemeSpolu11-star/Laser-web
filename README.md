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
