# Vizuální systém
Zachovat tmavé modré pozadí, tyrkysové akcenty, systémové písmo, tokeny CSS a společné karty, tlačítka a tabulky. Breakpointy 950/650/360 px, tabulky mohou scrollovat v rámci regionu. Navigace má minimálně 44 px vysoké cíle, fokus je viditelný; podporovat reduced-motion i forced-colors. Stav nevyjadřovat pouze barvou. Obrázky s alternativním textem podle účelu. Ověřit 200% zoom, dlouhé české řetězce a čtečku obrazovky.

## Portál
Doplněno portal.css: tmavá/světlá paleta, responzivní karty, ovládací prvky, viditelný focus, lokální ilustrace. Skutečné screenshoty a fotografie dosud nedodány.

## Revize rozhraní
Světlý neutrální základ, zelený akcent, tmavý režim podle uložené volby. Na desktopu horní lišta + navigace 238 px + obsah, u katalogů a nástrojů pravý panel 235–290 px. Pod 900 px se navigace sbalí do hamburgeru, detail a parametry do jednoho sloupce. Pod 520 px jsou karty atlasu ve dvou sloupcích, pod 350 px v jednom. Žádné generické úvodní obrázky na podstránkách. Domovská stránka používá editorial a asymetrické karty; skutečné produktové fotografie stále chybí.

Lokální referenční fotografie/textury: atlas automaticky načítá WebP ze stejného webu. Náhledy v kartě využívají výřez; detail zachovává poměr stran. Chybějící fotografie zůstávají označené textem. Původ, autor, licence a převod WebP jsou uvedeny.

Revize 3: mobilní vysouvací navigace se zatemněním, kompaktní horní lišta, menší úvody, materiálová karta s fotografií, stručným stavem a licencí; delší informace v detailu. Pokročilé filtry pod rozbalovacím prvkem, 2 sloupce od 351 px. Skupiny nástrojů mají vlastní přepínatelné panely. Test 360 px a 1440 px, viz výsledky.

## Revize 4 — schválený oranžovo-černý návrh
Závazná předloha je zvolený koncept ze dne 15. 12. 2026. Výchozí paleta: #111110, #1b1b1a, #ff9c4a a #ff8b28; volitelný teplý světlý režim. Hlavní stránka bez levého panelu, plnošířkový obrazový hero, šest obrazových vstupů, vodorovná galerie s dialogem a přehled možností. Desktopová horní nabídka má rozbalovací skupiny, do 1190 px vysouvací hamburger; pracovní stránky mají kontextový levý panel pouze na široké obrazovce. Vizuály jsou přesné samostatné výřezy ze schválené AI předlohy, ne snímky skutečné aplikace nebo výpalků. `brand.css?v=4` doplňuje původní pracovní styly, nepřebírá celý obrázek stránky.
