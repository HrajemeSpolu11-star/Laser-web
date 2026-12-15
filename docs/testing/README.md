# Testování webu
Před commitem: python3 scripts/check_site.py (stdlib only). Poté python3 -m http.server 8080 --directory public. Tento server netestuje Cloudflare hlavičky, HTTPS ani vlastní 404.
[Scénáře](scenarios/TEST-001-web.md) · [Výsledky](results/2026-12-15-static.md). Testy mají konkrétní datum, revizi, prostředí a stav; nepoužívat počet assertions jako certifikaci WCAG či bezpečnosti.
