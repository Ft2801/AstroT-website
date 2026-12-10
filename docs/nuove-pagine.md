# Nuove pagine: proposta

Documento di proposta per estendere il sito con nuove sezioni, nel rispetto dello stile di
scrittura, dei componenti e della gestione dello stile già in uso. Due pagine sono state
prototipate in questo repository (`it/sviluppo/`, `it/risorse/`); le altre sono descritte qui
in attesa di approvazione.

## 1. Stile da rispettare

### Tono di voce

- Italiano neutro, frasi brevi e dirette, nessun superlativo di marketing.
- Seconda persona implicita negli incoraggiamenti ("puoi", "scegli", "consulta"), terza
  persona nei riferimenti tecnici ("il motore espone", "il solver usa").
- Nomi propri e sigle invariati (GHS, SPCC, FITS, CLI, Rust), tutto il resto in italiano.
- I testi dei metadati (`title`, `description`, `og:*`) sono testi approvati: si scrivono una
  volta e si riusano identici in ogni linguaggio del gruppo.
- Ogni pagina ha un solo `h1`, titoli di sezione in `h2`, nessun salto di livello.

### Struttura di una pagina (boilerplate)

Ogni pagina ripete, nell'ordine:

1. `<head>` completo: `title` nel formato `AstroT · Pagina`, `description`, `robots`,
   `canonical` assoluto, `hreflang` per le cinque lingue più `x-default` (it), Open Graph con
   `og-home.webp` (1200×630), Twitter Card `summary_large_image`, icone + manifest, JSON-LD
   (`WebSite` + `WebPage`), preload dei font, `basecoat.min.css` + `style.css`, `lenis.min.js`
   + `main.js` in `defer`.
2. Preloader, barra di navigazione fissa, menu mobile a schermo intero.
3. `<main class="page" id="contenuto">` con `page-head` (eyebrow `AstroT / Pagina`, `h1`,
   `lead` fino a 65ch) e i contenuti dentro `.wrap`.
4. Footer (logo, tagline, link, copyright con `data-current-year`).
5. Lightbox markup solo se la pagina ha immagini ingrandibili (`data-lightbox`).

I percorsi sono relativi (`../../` a due livelli), mai assoluti, così le pagine funzionano
anche in locale.

### Componenti disponibili (riuso, niente CSS nuovo)

| Componente | Uso | Dove è già |
| --- | --- | --- |
| `.btn` (`--primary`, `--outline`, `--large`) | Azioni principali | tutte |
| `.text-link`, `.inline-link` | Collegamenti con freccia o in testo | documentazione, download |
| `.eyebrow` + `.lead` + `.page-head` | Intestazione pagina | tutte |
| `.feature` (copy + `.shot` alternati) | Righe testo/immagine | home, funzionalità |
| `.preview` (`.previews__list`) | Articoli di elenco alternati | documentazione |
| `.guide` (indice sticky + `.guide__content`) | Guide con sezioni e ancore | documentazione |
| `.note` | Nota a margine con icona | guide |
| `.list`, `.steps` | Elenchi puntati e numerati | guide, download |
| `.code` (bar + pulsante Copia + `.code__status`) | Blocchi di codice | **pronto ma inutilizzato** |
| `.figure` + `figcaption` | Immagine con didascalia | **pronto ma inutilizzato** |
| `.cta` | Sezione di chiusura con bottone | solo home |
| `.platforms`, `.release` | Blocco release | download |
| `.lightbox` | Ingrandimento immagini | home, funzionalità |
| `.placeholder` | Riquadro immagine in arrivo | base |

### Gestione dello stile

- Un solo foglio `style.css`, organizzato in sezioni commentate: fonti e variabili, base,
  tipografia, componenti, layout delle pagine, pagine specifiche, lightbox, animazioni,
  movimento ridotto, media query. Le nuove pagine specifiche si aggiungono in fondo, sotto
  un commento di sezione.
- Tutti i valori passano dalle variabili di `:root` (colori, `clamp()` per spazi e font,
  `--radius: 8px`): niente valori cromatici nuovi se non serve.
- Layout a due colonne che diventano una colonna sotto i 780px; spaziatura con
  `--block-gap`, `--page-top`, `--page-bottom`.
- Animazioni solo di opacità (`.reveal`), con rispetto di `prefers-reduced-motion`; senza
  JavaScript il sito resta navigabile (preloader con timeout CSS a 6s).
- Accessibilità: `aria-current` sui link attivi, `aria-labelledby` sulle sezioni, focus
  visibile, target minimi 44px.

### SEO e multilingua (dettagli in `docs/SEO.md`)

- Una pagina nuova entra in `sitemap.xml` (con `lastmod`, `xhtml:link` per ogni lingua e
  `image:image`) solo dopo l'approvazione.
- Le pagine dimostrative restano `noindex, follow` e fuori dalla sitemap.
- Traduzione completa in en/es/fr/de con hreflang reciproci; `x-default` = italiano.

## 2. Pagina prototipata: Sviluppo

**URL:** `it/sviluppo/index.html` (prototipo `noindex`).

**Scopo:** riferimento unico per sviluppatori, autori di script e chi contribuisce: CLI,
scripting, protocollo di controllo, compilazione, contribuzione. È la casa di tutto ciò che
oggi è sparsa nei `docs/` del repository applicativo.

**Metadati approvati:**

- `title`: `AstroT · Sviluppo`
- `description`: `Estendi AstroT con comandi, script JavaScript e protocollo di controllo
  locale e compila il codice sorgente per Windows, macOS e Linux.`

**Struttura:** layout `.guide` (indice sticky "In questa pagina" + sei sezioni):

1. *Un solo motore di comandi* — il registry condiviso tra desktop, CLI, script, preset, protocollo.
2. *Comandi da riga di comando* — blocchi `.code` con Copia (`commands`, `help`, `exec`,
   `script`), elenco `convert`/`info`/`snapshot`, `.figure` con lo screenshot del terminale,
   link a `docs/commands.md`.
3. *Scripting in JavaScript* — pannello Script, `App.run`, classi di processo, `Tools`,
   `Image`, toolkit di widget, script `.atsf`; link a `docs/scripting.md`.
4. *Protocollo di controllo locale* — `astrot --control PORT`, loopback autenticato, agenti
   AI; link a `docs/control-protocol.md`.
5. *Compilare da sorgente* — requisiti Rust 1.95+, blocchi `cargo build` / `cargo xtask`,
   `.note` sui dati di runtime, link a `BUILDING.md`.
6. *Contribuire* — `CONTRIBUTING.md`, `Code of Conduct`, `SECURITY.md`, licenza GPL-3.0.

**Componenti riusati:** `page-head`, `guide`, `code`, `note`, `list`, `figure`, `text-link`.
**CSS nuovo:** nessuno nel corpo pagina; solo `.navlinks__extra` (vedi §4).

## 3. Pagina prototipata: Risorse

**URL:** `it/risorse/index.html` (prototipo `noindex`).

**Scopo:** separare la *documentazione* (manuale dell'app) dalle *risorse* (materiale da
provare, riferimenti esterni, collegamenti al progetto). Non duplica le guide: le indirizza.

**Metadati approvati:**

- `title`: `AstroT · Risorse`
- `description`: `Dati di esempio, script, riferimenti e collegamenti della community per
  continuare a esplorare AstroT.`

**Struttura:**

1. `page-head` + sezione `.previews` "Da esplorare" con tre articoli alternati:
   *Dati di esempio* (ESA/Hubble, NASA APOD), *Script, preset ed esempi*
   (link a `docs/scripting.md`), *Integrazioni e modelli AI* (link a `docs/models.md`).
2. Sezione `.previews` "Il progetto e la community": `.list` con repository, releases,
   changelog, contribuzione, email.
3. Due `.cta` di chiusura: verso la Documentazione e verso Sviluppo.

**Componenti riusati:** `page-head`, `previews`, `list`, `cta`, `text-link`.
**CSS nuovo:** nessuno.

## 4. Navigazione per le due nuove voci

- Voci aggiunte in coda alla barra desktop: `…, Documentazione, Risorse, Sviluppo`, con
  classe `navlinks__extra` sul `<li>`.
- Nuova regola in `style.css` (unica aggiunta al foglio di stile): sotto i 940px le voci
  `navlinks__extra` tornano invisibili nella barra, perché tra 781px e ~870px cinque link
  farebbero debordare la riga; restano raggiungibili dal menu mobile (tutto sotto i 780px)
  e dal footer, che le include su entrambe le pagine prototipate.
- Le pagine esistenti (21 file tra le cinque lingue) vanno aggiornate con le stesse voci in
  barra, menu mobile e footer: è il passo 2 della checklist.

*Alternativa senza alcun CSS nuovo:* non toccare la barra desktop e mettere le due voci solo
in footer, menu mobile e CTA incrociate. Meno visibile, ma a prova di layout.

## 5. Altre pagine possibili

| Pagina | URL | Contenuto | Componenti | Priorità |
| --- | --- | --- | --- | --- |
| Novità | `it/novita/index.html` | Cronologia delle versioni letta dal `CHANGELOG.md`, con link alle release; collegamento in coda alla pagina Download | `previews` o `list`, `note` | Alta |
| Galleria | `it/galleria/index.html` | Immagini elaborate con AstroT, in attesa di immagini e consensi dei fotografi | `previews`/`feature` + `lightbox` già pronto | Media |
| Supporto | `it/supporto/index.html` | FAQ (requisiti, formati, modelli AI, licenze), dove chiedere aiuto (issue, email), link alla Documentazione | `list`, `steps`, `note`, `previews` | Media |
| Comunità | `it/comunita/index.html` | Contribuire, Code of Conduct, traduzioni del sito e dell'app: può restare una sezione di Sviluppo per non frammentare il sito | `guide` o `previews` | Bassa |
| Blog / notizie | — | Sconsigliato: manutenzione continua e contenuti da tradurre in cinque lingue; meglio la pagina Novità, generata dal changelog | — | — |

Ogni pagina nuova segue la stessa ricetta: boilerplate completo, `page-head` con eyebrow
`AstroT / Nome`, un solo `h1`, sezioni con `h2`, solo componenti esistenti, footer e menu
aggiornati, traduzioni prima della pubblicazione.

## 6. Checklist di pubblicazione

1. Scegliere la lingua italiana come originale e tradurre la pagina in en/es/fr/de
   (`{lingua}/nome/index.html`), con hreflang reciproci e `x-default` → italiano.
2. Aggiornare le **21 pagine esistenti**: voci nuove in barra, menu mobile e footer, più i
   link incrociati nelle CTA dove ha senso.
3. Passare `robots` a `index, follow` (togliere `noindex`) sulle cinque lingue.
4. Aggiungere la pagina a `sitemap.xml` con `lastmod`, `xhtml:link` per ogni lingua e
   `image:image` per le immagini usate.
5. Verificare `title`/`description` unici, un solo `h1`, JSON-LD valido, link interni senza
   404, immagini con `width`/`height` e `alt` descrittivi.
6. Aggiornare la tabella Sezioni di `README.md` e la data nei file di supporto.
7. Eseguire la checklist completa di `docs/SEO.md`.

## 7. Stato dei prototipi

| Cosa c'è | Cosa manca per la pubblicazione |
| --- | --- |
| `it/sviluppo/index.html` e `it/risorse/index.html` completi e navigabili | Traduzioni en/es/fr/de |
| Regola `navlinks__extra` in `style.css` | Voci di navigazione nelle 21 pagine esistenti |
| Metadati, JSON-LD, footer e menu mobile | `robots` → `index, follow` |
| Contenuti fedeli al repository applicativo (README, `docs/`) | Voci in `sitemap.xml` e in `README.md` |
| Prototipi `noindex, follow` e fuori dalla sitemap, come da `SEO.md` | Approvazione dei testi |
