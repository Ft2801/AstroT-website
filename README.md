# AstroT · Sito ufficiale

Sito ufficiale di **[AstroT](https://github.com/Ft2801/AstroT)**, la suite gratuita e open source per l'elaborazione di immagini astronomiche, disponibile per Windows, macOS e Linux.

🌐 **Sito:** <https://ft2801.github.io/AstroT-website/>

## Contenuti

Il sito è disponibile in cinque lingue: italiano, inglese, spagnolo, francese e tedesco.

| Sezione | Contenuto |
| --- | --- |
| Home | Presentazione di AstroT |
| Funzionalità | Aree di lavoro e strumenti |
| Download | Collegamento alle release su GitHub |
| Documentazione | Guide: primi passi, stacking, stretch e colore |

## Struttura del repository

```
index.html              Home in italiano
404.html                Pagina non trovata (non indicizzata)
robots.txt              Regole per i crawler e URL della sitemap
sitemap.xml             Sitemap con hreflang e immagini
site.webmanifest        Manifest per installazione e icone
favicon*.png, *.ico     Icone del browser e del sistema
apple-touch-icon.png    Icona per iOS
maskable-512.png        Icona adattiva per Android
assets/css/             Fogli di stile
assets/js/              Script del sito
assets/fonts/           Font (Space Grotesk)
assets/img/             Immagini, logo e immagine social (og-home.webp, 1200×630)
{it,en,es,fr,de}/       Pagine delle altre lingue
.nojekyll               Disattiva l'elaborazione Jekyll su GitHub Pages
```

## Pubblicazione

Il sito è statico e non richiede build. Per pubblicarlo su GitHub Pages:

1. In **Settings → Pages**, scegli *Deploy from a branch*.
2. Seleziona il branch `main` e la cartella `/ (root)`.
3. Attendi il deploy e apri l'URL indicato da GitHub.

Dopo ogni modifica, aggiorna `sitemap.xml` (campo `lastmod`) e le date nei file di supporto. Per la lista completa dei controlli SEO vedi [`docs/SEO.md`](docs/SEO.md).

## Sviluppo locale

Non serve nessuna dipendenza. Da una cartella qualsiasi:

```bash
python3 -m http.server 8000
```

poi apri <http://localhost:8000/>. Su GitHub Pages il percorso è `/AstroT-website/`: i link interni sono relativi, quindi funzionano in entrambi i casi.

## Licenza

Il software AstroT è distribuito sotto licenza GPL-3.0-or-later (vedi il repository dell'applicazione). La licenza dei contenuti del sito è da definire.

Per segnalazioni relative al sito o al software, apri una issue nel repository [Ft2801/AstroT](https://github.com/Ft2801/AstroT-website/issues).
