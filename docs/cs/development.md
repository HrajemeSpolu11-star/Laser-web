# Vývoj a údržba
Zkontrolujte STATUS, proveďte změnu v samostatné větvi a aktualizujte obě jazykové stránky. Spusťte python3 scripts/check_site.py, lokální server python3 -m http.server 8080 --directory public a ruční scénáře. Nevytvářejte nový CI workflow. Publikaci schvaluje vlastník; build není potřebný pro statický web. Vydání aplikace neznamená automatickou změnu webu. Evidujte commit, zjištění, omezení a rollback.

Portál: vedle python3 scripts/check_site.py používejte node --test scripts/tool-core.test.mjs. Ověřte v reálném prohlížeči podle scénářů.

Při změně navigace zachovejte stejný strom CZ/EN, jedinou aktivní položku a dostupnost bez JS. Nový zdroj obrázku přidejte do material-media.js a registru; ověřte práva a skutečný obsah.

Nové vstupní příkazy `npm test` a `npm run check` bez instalace balíčků. Při změnách generátorů aktualizovat statický náhled z výpočetního jádra, testovat mezní hodnoty. U dynamických filtrů a menu ověřit klávesnici i reálné vykreslení.

Při změně společné hlavičky a úvodu upravit scripts/brand-layout.mjs a spustit `node scripts/apply-brand.mjs`; následně `npm run check` a `npm test`. Vizuální reference ze schváleného návrhu má přednost před generickými kartami. Nové grafické soubory musí mít evidenci zdroje, rozměrů a licence; nevydávat ilustraci za reálný výpal.
