# Architektura
Web je statický: 14 HTML stránek, sdílený CSS, lokální obrázky a vlastní 404. Cloudflare Worker laser-web obsluhuje pouze public/ podle wrangler.jsonc. Bez JavaScriptu, databáze, formulářů a npm závislostí. Kořenové dokumenty a skripty se nenasazují. Oddělit repozitář a aktualizační Worker laser, nikdy nezpřístupňovat klíče a interní data. Odkazy jsou kořenové, každá jazyková cesta má odpovídající index.html. Hlavičky v _headers musí být ověřeny na skutečné HTTP odpovědi.

## Lokální portál
40 cest, čtyři ES moduly, CSP same-origin scripts / local blob images, bez serverového API. Podrobnosti viz portal.md. Dřívější statický stav bez JS je historický.

Revize: statický obal je vložen v každém HTML; bez JS je navigace dostupná, se skriptem se na mobilu sbalí. Pátý ES modul material-media.js drží zdrojová data. CSP dovoluje volitelné externí obrázky pouze od ambientCG a Wikimedia. Vstupy a výpočty zůstávají lokální.

Atlas znovu používá výhradně lokální obrázky; CSP img-src 'self' blob: a connect-src 'none'. Originální URL zůstávají pouze evidencí původu a odkazy na zdroje.

Aktuálně: shell.js (~2,6 kB) na všech 40 veřejných stránkách; portal.js a čtyři datové/výpočetní moduly se načítají dynamicky jen u pracovních ploch. Verze URL zabraňuje střetu s předchozí hodinovou cache. Bez nových serverových API nebo externích služeb v běžném provozu.

Revize 4: sdílený statický `scripts/brand-layout.mjs` generuje horní nabídku a úvod obou jazyků; `node scripts/apply-brand.mjs` lokálně obnoví HTML bez instalace závislostí. `brand.css?v=4` a `shell.js?v=4` jsou verzované, původní `portal.js?v=3` a výpočetní jádro zůstávají beze změny. Třináct samostatných WebP v `public/assets/showcase/` obsluhuje stejný origin. Žádné nové API nebo externí obrázková služba.
