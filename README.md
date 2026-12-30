# 3D Arcade Marketplace

Raccolta di esperienze 3D create con Three.js, ospitate su GitHub Pages.

## Struttura

```
marketplace3D/
├── index.html
├── registry.json
├── app.js
├── experiences/
│   ├── _template/
│   │   └── index.html
│   └── <id>/
│       └── index.html
├── assets/thumbnails/
└── .github/workflows/validate-registry.yml
```

## Come contribuire

1. Fork del repository.
2. Copia `experiences/_template/` in `experiences/<id>/`.
3. Sviluppa la tua esperienza in `experiences/<id>/index.html`.
4. Aggiungi una riga a `registry.json` (campo `id` univoco, solo `[a-z0-9-]`).
5. (Opzionale) Aggiungi una thumbnail in `assets/thumbnails/`.
6. Apri una Pull Request.

## Convenzioni di sicurezza (sandbox)

- Gli iframe usano `sandbox="allow-scripts"` (niente `allow-same-origin`, `allow-top-navigation`, `allow-forms`, `allow-popups`).
- Nessun `innerHTML` con dati del registry: usare `textContent`.
- Validare `id` con `/^[a-z0-9-]+$/` e verificare univocità.
- Percorsi relativi per asset; nessun script da origini non dichiarate nella CSP.
- Versione Three.js fissa nel template.
- Cleanup di renderer/geometrie su `beforeunload`.
- Il marketplace monta l'iframe solo all'apertura dell'overlay e lo svuota (`src = 'about:blank'`) alla chiusura.

## Sviluppo locale

```bash
python3 -m http.server 8000
# apri http://localhost:8000/marketplace3D/
```
