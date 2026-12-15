# Audit ergonomie, grafiky a runtime — 15. 12. 2026

Výchozí produkční commit 0d8c940ab98ae8c1566bac3a3713cf7758c1caec. Inventura všech sledovaných cest a velikostí, kontrola 41 HTML stránek, CSS, JS modulů, statického kontrolního skriptu, testů, sitemap, robots, Cloudflare konfigurace, dokumentace a obrazové mapy. Dokumentace obsahovala historická tvrzení o externích obrázcích a neaktuální počty; aktuální stav zapsán odděleně.

| ID | Zjištění | Oprava |
|---|---|---|
| WEB-20 | mobilní karta 470 px, první karta na y=601, příliš dlouhé informace | kompaktní karty, detail, rozbalovací filtry, opětovné použití DOM, content-visibility |
| WEB-21 | menu rozšiřovalo obsah a posouvalo stránky | mobilní vysouvací panel, pozadí, Escape a klávesnicový fokus |
| WEB-22 | všechny stránky načítaly veškeré moduly | lehký shell, dynamické načtení workspace, verze URL |
| WEB-23 | neplatný nový vstup mohl ponechat starý výsledek; QR koncový LF; překrývající se řezy stojánku | invalidace, generace asynchronního čtení, kontrola mezí, dva uzavřené obrysy a nový náhled |
| WEB-24 | dlouhý seznam nástrojů a obecné odkazy výsledků hledání | tři skupiny, přímé odkazy na záznamy, filtrování po snímku |
| WEB-25 | chybný vzorek denimu a kulové vizualizace dřevin | skutečný denim, pět doplněných materiálů, pět opravených dřevin, zdrojový registr |

Testy: viz ../testing/results/2026-12-15-ux-performance.md. Bez nároku na úplnou WCAG certifikaci, fyzické výrobní ověření nebo měření Core Web Vitals. Historické nepoužívané ilustrace nebyly mazány. Zbývá 11 snímků, detailní hardware, kompletní parser, Trace parity, skutečné produktové fotografie, obchodní/právní brána. Samostatný repo laser a jeho updater beze změny.
