# SEO e metadati

Questo documento descrive i metadati del sito e i controlli da fare prima di ogni pubblicazione.

## URL e dominio

- URL pubblico: `https://ft2801.github.io/AstroT-website/` (confermato).
- Tutti i canonical, i link `hreflang`, `og:url`, la sitemap e `robots.txt` usano questo URL. Se cambia, va aggiornato in ogni file.

## Metadati per pagina

Ogni pagina contiene:

- `<title>` e `<meta name="description">` con il testo approvato della pagina;
- `robots`, `googlebot`, `bingbot`;
- `<link rel="canonical">` assoluto;
- `<link rel="alternate" hreflang>` per le cinque lingue e `x-default` (italiano);
- Open Graph (`og:type`, `og:site_name`, `og:locale`, `og:url`, `og:title`, `og:description`, `og:image` 1200×630 con dimensioni e alt);
- Twitter Card `summary_large_image`;
- `theme-color`, `color-scheme`, `application-name`, icone e manifest;
- JSON-LD (`WebSite`, `WebPage`; nella home anche `SoftwareApplication` e `Person`).

## Pagine non indicizzate

- `404.html`: `noindex, follow`.
- Pagine dimostrative: `noindex, follow` e fuori dalla sitemap.

## Sitemap

`sitemap.xml` contiene solo le pagine indicizzabili, con:

- `lastmod` (data dell'ultima modifica sostanziale);
- `xhtml:link` per ogni lingua alternativa;
- `image:image` per le immagini webp usate nella pagina.

## Verifica di Google Search Console

Il tag di verifica `google-site-verification` è nel `<head>` di `index.html` (home in italiano), come nel sito FT. Non va aggiunto alle altre lingue.

## Checklist prima della pubblicazione

1. `sitemap.xml` valido e con tutti gli URL che rispondono con 200.
2. `robots.txt` punta alla sitemap corretta.
3. Ogni pagina ha un solo `<h1>` e un `<title>` unico.
4. `og-home.webp` è 1200×630 e il logo è leggibile.
5. JSON-LD valido (Rich Results Test).
6. Nessun link interno rotto.
7. Link per la lingua corrente e hreflang reciproci.

## Icone

| File | Dimensione | Uso |
| --- | --- | --- |
| `favicon.ico` | 16/32/48/256 | Browser legacy |
| `favicon-32.png`, `favicon-48.png` | 32, 48 px | Scheda del browser |
| `favicon-192.png`, `favicon-512.png` | 192, 512 px | Manifest |
| `apple-touch-icon.png` | 180 px | iOS |
| `maskable-512.png` | 512 px | Icona adattiva Android |

Tutte le icone derivano dal logo SVG ufficiale di AstroT (`assets/img/logo.svg`).

## Parole chiave

- Le variazioni per pagina e per lingua sono in [`seo-parole-chiave.md`](seo-parole-chiave.md).
- Ogni pagina originale ha `<meta name="keywords">` con il pool comune della lingua più le
  variazioni specifiche; `title` e `description` sono estesi con la parola chiave primaria
  (≤70 e ≤160 caratteri) e sincronizzati con `og:*` e `twitter:*`.

- JSON-LD aggiuntivo: `BreadcrumbList` su tutte le pagine interne, `SoftwareApplication`
  nelle pagine Download, `TechArticle` nelle guide, `FAQPage` nelle cinque pagine `/faq/`
  (13 domande per lingua).
- Al nuovo contenuto va aggiornato `lastmod` in `sitemap.xml` (ultima compilazione:2026-12-10).
