# Studio dei siti di riferimento e proposte v2

Studio strutturato dei siti dei principali software di elaborazione astrofotografica, per capire
quali pagine e quali impaginazioni usano davvero, e proporre per AstroT sezioni **strutturalmente
diverse** da quelle esistenti. Completa e supera la proposta conservativa di
[`nuove-pagine.md`](nuove-pagine.md) (v1), che riusava troppi layout già presenti.

Siti analizzati (dicembre 2026): **Siril** (siril.org), **PixInsight** (pixinsight.com),
**GraXpert** (graxpert.com), **Astro Pixel Processor** (astropixelprocessor.com),
**N.I.N.A.** (nighttime-imaging.eu), **Stellarium** (stellarium.org).

## 1. Inventario dei siti

### Siril — il sito più completo del settore

| Pagina | Struttura |
| --- | --- |
| Home | Hero di download (versione + data + link release notes + pulsanti per OS), carosello di astrofoto a piena larghezza, sezione "Recent News" con 4 notizie datate e autore, griglia a 4 icone (Calibration / Stacking / Enhancement / Science), sezioni promozionali con titoli brevi su due righe ("Fast and flexible. / Checkmate.") e immagine affiancata |
| Download | Blocco versione corrente + card per ogni sistema e variante (AppImage, Flatpak con avviso, UCRT64, MINGW64 *deprecato*, Intel, Apple Silicon, sorgente) + archivio **"Previous versions"** con ~40 card data + versione |
| Release notes | **Una pagina per ogni versione**, URL datato (`/download/2026-10-28-siril-1-4-5/`) |
| Gallery | Griglia di immagini con didascalia a scheda: titolo oggetto, autore, **"Acquisition details"** (filtri, tempi di posa, telescopio, camera, montatura) |
| Blog | `/posts/` con **categorie** (news, tips, video, lucky-imaging), tag, ricerca nel sito |
| Docs | `/docs/` manuale + `/docs/man/` pagine man |
| Altro | FAQ, About, Donate, Shop (merchandising), Privacy, citazione scientifica (JOSS, DOI) in home |

### PixInsight

| Pagina | Struttura |
| --- | --- |
| Home | **Slideshow a tutto schermo** di astrofoto con credito autore/© e link "More" verso la pagina dell'immagine |
| FAQ | Elenco **numerato e categorizzato** (1 General … 9 Miscellaneous) con indice in testa, domande `1.1`, `1.2`… |
| Download | "Free Downloads" + **web badge "processed with PixInsight"**: PNG in cinque lingue, bordo nero/bianco, con **snippet HTML pronto da copiare** per chi pubblica le immagini |
| Tutorials | Libreria enorme: ogni tutorial è la pagina di un'immagine, dalla raccolta dei dati al risultato |
| Footer | LEGAL / PRIVACY / FAQ / ABOUT / CONTACT |

### GraXpert — landing minimale

Testa con headline + "Learn More", **pulsanti di download diretti per OS**, spiegazione cosa/why,
"Watch Tutorials!" → YouTube, "Contributions welcome" → GitHub, "Join us on Discord".

### Astro Pixel Processor — blog e showcase

Blog WordPress con news e partnership, **recensioni di stampa** (badge BBC Sky at Night +
PDF scaricabile), **showcase di immagini utente con caption lunghe** (attrezzatura, tempi,
location, autore).

### N.I.N.A. — valori, sponsor, feature

Home con tre value proposition (Versatile / Approachable / Free. Open Source.), **sezione
sponsor e patroni** con loghi + "Support the project" (donazioni), sezione "Why N.I.N.A.?" con
8 feature: elenco puntato + screenshot o slider per ciascuna, ecosistema plugin, sito della
documentazione separato (mkdocs), pagina download, linee guida di contribuzione.

### Stellarium — screenshot e liste

Slideshow di screenshot con miniature → **pagina screenshot dedicata**, feature in **quattro
colonne** (sky / interface / visualisation / customizability) con liste puntate, lista
"presentations" (talk su YouTube), lista "news" (release datate).

## 2. Pattern che a AstroT mancano

| # | Pattern | Dove | AstroT oggi | Proposta |
| --- | --- | --- | --- | --- |
| 1 | **Galleria community** con crediti e dettagli di acquisizione | Siril, PixInsight, APP | assente | **Galleria** (prototipata) |
| 2 | **FAQ categorizzata** | PixInsight, Siril | assente | **FAQ** (prototipata) |
| 3 | **Badge "elaborato con…"** + snippet HTML da copiare | PixInsight | assente | dentro la Galleria (prototipato) |
| 4 | **Archivio versioni** + release notes per versione | Siril, Stellarium | solo pulsante verso GitHub Releases | pagina **Novità** / blocco archivio nel Download |
| 5 | **Blog/news** con categorie | Siril, APP | assente | Novità (rinviata: con una release sola è prematuro) |
| 6 | **Tour di screenshot** (immagine grande + miniature) | Stellarium, N.I.N.A. | solo screenshot singoli nelle Funzionalità | pagina **Schermate** |
| 7 | **Tabella comparativa** "perché X" | implicita nei landing | assente | pagina **Confronto** |
| 8 | **Download articolato** (card per OS, varianti deprecate, sorgente, archivio) | Siril | un solo pulsante GitHub Releases | ristrutturare **Download** |
| 9 | **Donazioni/sponsor** | N.I.N.A., Siril | assente | pagina **Sostieni** (se esiste un canale) |
| 10 | **Hub video/tutorial** | GraXpert (YouTube), Siril (categoria video) | assente | pagina **Video** quando ci saranno contenuti |
| 11 | **Citazione scientifica** | Siril (JOSS) | assente | da valutare con una pubblicazione |
| 12 | Shop/merch | Siril | assente | bassa priorità |

## 3. Proposte v2 (impaginazioni nuove)

### 3.1 Galleria — **prototipata** (`it/galleria/index.html`)

Il pezzo mancante più evidente del settore: Siril e PixInsight vendono il software con le
immagini degli utenti, non con gli screenshot dell'interfaccia.

```
page-head (eyebrow · H1 · lead · nota prototipo)
├── barra: H2 "Le immagini" + chip-filtri (Tutti / Nebulose / Galassie / Cluster / Luna)
├── griglia immagini 320px+  →  scheda: immagine (lightbox) + titolo oggetto + meta
├── sezione "Elaborato con AstroT": anteprima badge + blocco HTML da copiare (componente .code)
└── CTA Download
```

- **Elementi nuovi**: `.gallery` (griglia `auto-fill`), `.chip` (filtri con `aria-pressed`),
  `.gallery-card`, `.badge-preview`; modulo JS `Filtri della galleria` in `main.js`.
- **Contenuto reale**: 6 immagini generate come segnaposto (1408×768, webp) + nota che
  dichiara il prototipo, come già fatto su Funzionalità. Lightbox esistente riusato.
- Il **badge** copia lo schema di PixInsight: snippet con il logo ufficiale, già funzionante.

### 3.2 FAQ — **prototipata** (`it/faq/index.html`)

PixInsight e Siril hanno entrambi una FAQ: è la pagina che risponde prima di aprire un'issue.

```
page-head
├── indice sticky "Categorie" (riuso .guide__index)
├── 4 categorie → 13 domande in accordion nativi <details>
│     Requisiti e installazione · Formati e lavorazione ·
│     Modelli AI e connessione · Supporto, licenza e sviluppo
└── CTA Documentazione + email
```

- **Elementi nuovi**: `.faq` (griglia indice + contenuto), `.faq__item` (accordion con
  `<details>/<summary>`, icona `+` che ruota a `45°`): **zero JavaScript**, accessibile da
  tastiera, un solo `h1`, `h2` per categoria.
- **Contenuto reale**: tutte le risposte derivano da README, BUILDING.md, la pagina Download e
  le guide esistenti (licenza GPL-3.0, requisiti, formati, SHA-256 dei modelli, Gaia/VizieR,
  integrazioni esterne mai contattate senza richiesta, SECURITY.md…).

### 3.3 Schermate — tour interactivo (da prototipare)

Modello Stellarium: una **immagine grande** della finestra principale + **striscia di
miniature** cliccabili per ogni area (stacking, AI, stretching, colore, utilità, maschere,
scripting, automazione); click sulla miniature → sostituzione con dissolvenza, click sull'immagine
→ lightbox. Serve solo JS minimo: le 9 immagini esistenti sono già nel repository.

### 3.4 Confronto — "Perché AstroT" (da prototipare)

Tabella comparativa a righe fisse, unica impaginazione da tavolo nel sito:

| | AstroT | Siril | PixInsight | APP |
| --- | --- | --- | --- | --- |
| Costo | gratuito | gratuito | licenza a pagamento | licenza a pagamento |
| Licenza | GPL-3.0+ | GPL-3.0+ | proprietaria | proprietaria |
| Piattaforme | Win/macOS/Linux | Win/macOS/Linux | Win/macOS/Linux | Win/macOS/Linux |
| CLI e scripting | JavaScript + CLI + protocollo | script | scripting PJSR | — |

Solo fatti verificabili dai siti ufficiali, niente giudizi. Nuovo CSS per la tabella +
scroll orizzontale su mobile.

### 3.5 Novità — timeline delle release (struttura pronta)

Modello Siril: **timeline verticale**, pallino sulla linea, pill con la versione, data,
evidenze in elenco, link alla release GitHub. Oggi c'è una sola release (v1.0.0,
9 dicembre 2026): la pagina sarebbe corta — per questo la proposta è di costruirla **insieme
al secondo rilascio**, oppure come blocco archivio dentro Download (card versione + data,
come "Previous versions" di Siril).

### 3.6 Altre proposte con basso ritorno oggi

- **Sostieni** (modello N.I.N.A.: loghi sponsor + donazioni): solo se esiste un canale.
- **Video**: hub con embed quando ci saranno tutorial pubblicati.
- **Citazione scientifica**: da aggiungere in home quando ci sarà una pubblicazione JOSS o simile.
- **Shop**: fuori target per ora.

## 4. Strategia di navigazione

- **Barra desktop**: max 6 voci — `Home · Funzionalità · Documentazione · Galleria` fisse più
  `Risorse · Sviluppo` con classe `navlinks__extra`. La regola in `style.css` nasconde le voci
  aggiunte sotto i **1024 px** (con 6 voci la riga deborda tra 781 e ~976 px); con sette voci
  la soglia va alzata o una voce va spostata.
- **FAQ e Novità**: non entrano nella barra (come Download non è tra i link), restano in
  **footer** e **menu mobile**, che su queste pagine elenca tutte le sezioni.
- **Footer**: tutte le pagine, su ogni prototipo già aggiornato.

## 5. Stato dei prototipi

| Pagina | Versione | Struttura | CSS/JS nuovo |
| --- | --- | --- | --- |
| `it/galleria/` | **rimossa** | — | — |
| `it/faq/` + `en/es/fr/de/faq/` | **ufficiale, 5 lingue** | categorie sticky + 13 accordion nativi, ottimizzata e in sitemap | `.faq*` |
| `it/schermate/` | **rimossa** | — | — |
| `it/confronto/` | **rimossa** | — | — |
| `it/novita/` | **rimossa** | — | — |
| `it/sviluppo/` | **rimossa** | — | — |
| `it/risorse/` | **rimossa** | — | — |

Le sei pagine prototipate (galleria, schermate, novita, confronto, risorse, sviluppo)
sono state **rimosse** con tutti i collegamenti, il CSS/JS dedicati e la CTA in home; non
compaiono in sitemap. La FAQ, promossa a pagina ufficiale in cinque lingue, è in sitemap e
collegata in footer e menu di tutte le lingue.

**Navigazione propagata** su tutte le 14 pagine italiane (7 preesistenti + 7 prototipi):
barra desktop con le voci `Galleria · Risorse · Sviluppo` (classe `navlinks__extra`, nascoste
sotto i 1024 px), menu mobile e footer con tutte le sezioni (13 voci nel footer). La home ha
inoltre una terza CTA verso la Galleria. Le pagine en/es/fr/de non hanno ancora le voci nuove:
vanno aggiunte insieme alle traduzioni.

Immagini della galleria: 6 file `assets/img/galleria-*.webp`, 1408×768, generate per il
layout e dichiarate come segnaposto nella pagina.

## 6. Prossimi passi

1. ~~Scegliere quali pagine v2 realizzare~~ — realizzate Galleria, FAQ, Schermate, Confronto
   e Novità; resta da valutare **Sostieni** (se esiste un canale di donazione) e l'**hub video**
   quando ci saranno contenuti.
2. Tradurre le pagine scelte in en/es/fr/de e aggiornare le pagine esistenti in quelle
   lingue con la nuova navigazione (in italiano è già fatto).
3. Passare `robots` a `index, follow`, aggiungere le pagine a `sitemap.xml` e `README.md`,
   seguendo la checklist di [`nuove-pagine.md`](nuove-pagine.md) §6.
4. Al secondo rilascio: compilare la voce successiva della timeline in `it/novita/` e, se
   serve, l'archivio versioni stile Siril dentro la pagina Download.
