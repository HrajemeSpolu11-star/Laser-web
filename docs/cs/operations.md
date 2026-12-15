# Provoz a nasazení
Existující konfigurace uvádí laser-web, workers.dev, preview_urls false, assets ./public a 404-page. Skutečný stav Cloudflare, build triggerů, logů, DNS a cache vyžaduje samostatnou kontrolu. Produkci neměnit bez pokynu. Před deploy zkontrolujte release checklist; po deploy HTTP 200/404, CSP, robots, sitemap a vizuální stav. Rollback se týká pouze webu. Žádný zásah do R2 aktualizací aplikace.

Stávající konfigurace nasazení zůstává. Ověřte skutečné HTTP hlavičky, MIME a načítání modulů po publikaci.

Historie: dřívější externí opt-in byl odstraněn.

Ověřte v produkci lokální cesty /assets/material-photos/*.webp a absenci externího načítání. 16 karet zatím nemá doložený obrázek.

Aktuální obrázky: lokální WebP, 32 souborů / 36 karet. Ověřit modulové MIME a verze v produkci, žádné automatické externí náhledy.

Revize 4: stejné Cloudflare nasazení z main, žádná změna wrangler nebo CSP. Ověřit brand.css?v=4, shell.js?v=4, třináct lokálních WebP a načtení existujících pracovních modulů. Volba vzhledu má lokální klíč paprsek-theme-v4 (výchozí tmavý).
