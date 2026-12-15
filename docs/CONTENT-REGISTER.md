# Evidence veřejného obsahu Paprsek

ChatGPT — 14. 12. 2026. Přehled pro správu veřejného webu; žádné interní odkazy ani provozní identifikátory.

| Sekce | Zdrojová oblast | Podmínka aktualizace |
|---|---|---|
| Funkce | nabídky editoru, datový model, příručky | změna dostupnosti funkce |
| Trace Studio | aktuální experimentální moduly | změna stavu Pre-Alpha nebo výsledků ověření |
| Katalog | katalog profilů, matice ověřených testů | každé nové fyzické ověření |
| Nápověda | uživatelské příručky CZ/EN | změna workflow, bezpečnosti nebo ovládání |
| Vývoj | historie verzí a doložené výsledky | nové vydání nebo doložený test |
| Licence | schválený obchodní model | schválení cen, podmínek a veřejné distribuce |

Převzít pouze veřejně vhodná fakta; synchronizovat obě jazykové verze. Nezveřejňovat identifikátory testerů, logy, interní audity, soukromý kód, klíče, technické detaily zranitelností ani návrhy smluv s nevyplněnými údaji. Nepoužívat smyšlené screenshoty nebo ukázky výroby. Žádné tvrzení o certifikaci nebo garantované přesnosti. Vývojová verze se nesmí zaměnit s aktuálním veřejným instalátorem.

## Doplnění 15. 12. 2026
Zdroj aplikace 0.10.24, commit 092bf37610c0272dcc9bbe8233f28406c45fc16e; stav doložen z package.json a docs/memory/STATUS.md. 398/398 pouze historické ověření 0.10.19. Registry 2.0 podle HARDWARE-REGISTRY; 47 materiálových typů podle evidence 0.10.22. Nejde o novou fyzickou zkoušku ani ověření publikace. Původní seznam a historie zachovány. Každou novou změnu provést v obou jazycích a zaznamenat důkaz a rozsah. Viz [audit](audits/2026-12-15-web-audit.md).

## Portal snapshot
Catalogue source: laser 092bf37610c0272dcc9bbe8233f28406c45fc16e, packages/core/src/machines/catalog.ts (17 grouped entries), apps/web/src/ui/material-atlas.ts (47 entries), docs/internal/hardware/BOARD-REVISION-REGISTER.md and FIRMWARE-CAPABILITY-MATRIX.md. Data catalogue only; no measured board revision or material recipe inferred. Relief masks and Lab are independent educational algorithms, not desktop parity.

## Material media evidence
Separate `public/assets/material-media.js` records every material ID, group, risk status and source availability. Source references are not proof of material chemistry, coating, finish, compatibility or burn results. See asset register. Unverified pictures are not substituted by schematic textures.

Material references are now served locally: 27 files, 31 of 47 cards, four explicitly identified broad-category examples. Current source evidence is material-media.js and MATERIAL-IMAGE-MAP.md. Reference images do not certify chemical or laser properties.

Current media coverage: 32 WebP files, 36 of 47 cards, 11 pending. Replaced inaccurate denim and five wood sphere/veneer samples with source photographs. Wood montage numbered crop provenance and attribution in MATERIAL-IMAGE-MAP.md. All images are reference examples, not evidence of coating, chemistry or burns.

Revision 4: showcase assets are cropped AI concept illustrations from the exact owner-approved design. Not photographs of physical material/engraving, not actual screenshots/videos, not available projects. Gallery labels and UI disclaimers explicitly distinguish them; actual material atlas still has 32 source WebP files / 36 cards, 11 missing. No claims of thousands of projects, verified universal parameters, live accounts or open sales.
