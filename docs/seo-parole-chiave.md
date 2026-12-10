# Parole chiave SEO

Mappa delle parole chiave applicate alle **35 pagine originali del sito** (it/en/es/fr/de) e
dove vengono piazzate. Le sei pagine prototipate (`galleria`, `schermate`, `novita`, `confronto`, `risorse`,
`sviluppo`) sono state rimosse dal sito. La **FAQ** è pagina ufficiale, ottimizzata in cinque
lingue (una pagina `/faq/` per lingua, JSON-LD `FAQPage` con 13 domande, presente in sitemap
e collegata in footer/menu).

## 1. Variazioni di base (per lingua)

Ogni pagina riceve in `<meta name="keywords">` il pool comune della lingua + le variazioni
specifiche della pagina. Il pool comune copre: sinonimi, plurali, termini inglesi (le ricerche
avvengono anche in inglese), termini generici di prodotto e i concorrenti.

| Lingua | Tipo di variazioni nel pool comune |
| --- | --- |
| IT | astrofotografia, software astrofotografia, astrofotografia gratis, elaborazione immagini astronomiche, elaborazione immagini del cielo, immagini astronomiche, deep sky imaging, cielo profondo, astronomical image processing software, imaging astronomico, software gratuito, open source, freeware, gratis, Windows/macOS/Linux, **Siril alternative, PixInsight alternative, Siril vs PixInsight** |
| EN | astrophotography software, free astrophotography software, open source astrophotography, astronomical image processing, image processing software, deep sky image processing, astro image processing, free image processing, freeware, **Siril alternative, PixInsight alternative, PixInsight alternative free, Siril vs PixInsight, image stacking software, plate solving software** |
| ES | software de astrofotografía, astrofotografía gratis, procesamiento de imágenes astronómicas, deep sky processing, software de apilado de imágenes, alternativa a Siril, alternativa a PixInsight, Siril vs PixInsight |
| FR | logiciel astrophotographie, astrophotographie gratuite, traitement d'images astronomiques, logiciel d'empilement d'images, alternative à Siril, alternative à PixInsight, Siril vs PixInsight |
| DE | Astrofotografie Software, Astrofotografie kostenlos, Bearbeitung astronomischer Bilder, Stacking Software, Siril Alternative, PixInsight Alternative, Siril vs PixInsight |

## 2. Variazioni specifiche per pagina

| Pagina | Variazioni aggiunte (esempio IT) |
| --- | --- |
| Home | suite astrofotografia, elaborazione foto stelle, processare immagini stelle, foto cielo profondo, nebulose, galassie, stacking, stretching, plate solving |
| Funzionalità | strumenti astrofotografia, stacking immagini, lucky imaging, stretching GHS, istogramma, calibrazione fotometrica, photometric color calibration, pixel math, maschere, denoise, rumore immagini, StarNet, GraXpert, Cosmic Clarity, scripting JavaScript, CLI, automazione, workflow |
| Documentazione | guide astrofotografia, tutorial astrofotografia, manuale, come elaborare immagini astronomiche, imparare astrofotografia, documentazione software, guide FITS |
| Primi passi | primo avvio, come iniziare, tutorial per principianti, aprire immagine FITS, progetto workspace, guida principianti, interfaccia |
| Stacking | image stacking, stacking immagini, allineamento immagini, calibrazione flat dark bias, registrazione stelle, drizzle, reiezione outlier, SER, AVI, combinare pose, ridurre rumore |
| Stretch e colore | stretching, stretch lineare, GHS, generalized hyperbolic stretch, curve istogramma, arc sinh, autostretch, color calibration, SPCC, PCC, bilanciamento bianco, saturazione, banda stretta, narrowband |
| Download | download, scarica, installazione, requisiti di sistema, Windows 10/11, macOS 14, Apple Silicon, Linux x86_64, glibc, checksum, pacchetto, portable, rust |

Le stesse variazioni sono state tradotte per en/es/fr/de (i sinonimi tecnici — GHS, SPCC,
plate solving, stacking, drizzle, narrowband — restano invariati in tutte le lingue).

## 3. Dove finiscono le parole chiave (matrice di piazzamento)

| Elemento | Dove | Nota |
| --- | --- | --- |
| `<title>` | tutte le pagine | prefisso `AstroT ·` + parola chiave primaria, ≤70 caratteri |
| `<meta name="description">` | tutte le pagine | parola chiave primaria + variazioni, ≤160 caratteri |
| `<meta name="keywords">` | tutte le pagine | pool comune + variazioni di pagina (lingua della pagina + termini inglesi) |
| `og:title`, `og:description`, `twitter:*` | tutte le pagine | sincronizzati con title/description |
| `<h1>` | tutte le pagine | parola chiave primaria della pagina (testo approvato, invariato) |
| `<h2>` | funzionalità, guide | termini di dominio: Stacking, Strumenti AI, Stretching, Colore e canali… |
| `alt` delle immagini | tutte le pagine | già descrittivi con "AstroT" + nome area/oggetto |
| Navigazione | tutte le pagine | voci di sezione come anchor interni (Home, Funzionalità, Documentazione, Galleria…) |
| JSON-LD `WebPage` | tutte le pagine | `name`/`description` allineati a title/description |
| JSON-LD `BreadcrumbList` |30 pagine interne | gerarchia Home → sezione → pagina, nella lingua della pagina |
| JSON-LD `SoftwareApplication` | home (5) + download (5) | categoria, sistema operativo, versione, licenza, offerta a0, `downloadUrl` |
| JSON-LD `TechArticle` |15 guide (3 guide ×5 lingue) | `headline`, `dateModified`, autore, publisher |
| JSON-LD `FAQPage` |5 pagine FAQ (una per lingua) | 13 domande/risposte, testo in lingua della pagina |
| `sitemap.xml` |40 URL (35 + 5 FAQ) | `lastmod` 2026-12-10, hreflang reciproci, immagini |
| `hreflang` | tutte le pagine |5 lingue + `x-default` (it) — copertura multilingua completa |

## 4. Cosa NON è stato fatto (e perché)

- **Testo nascosto o keyword stuffing visivo**: vietato dalle linee guida dei motori di
  ricerca; le variazioni vivono in metadati, ancore e JSON-LD.
- **Metadati sulle pagine prototipate**: restano `noindex, follow` (eccezione: la FAQ,
  ora ufficiale, è ottimizzata come le altre pagine).
- **Misspellings** (errori di battitura cercati): basso valore, rischio spam.
- **Modifica dei testi approvati** (`docs/SEO.md`): title e description sono stati estesi
  mantenendo il formato `AstroT · Pagina`; i contenuti delle pagine sono invariati.

## 5. Checklist di manutenzione

1. Ogni nuova pagina: title ≤70, description ≤160, `keywords` con pool comune + specifico.
2. Aggiornare `og:*` e `twitter:*` quando cambiano title/description.
3. Aggiornare `lastmod` in `sitemap.xml` a ogni modifica sostanziale.
4. Aggiungere il `BreadcrumbList` alle nuove pagine interne.
