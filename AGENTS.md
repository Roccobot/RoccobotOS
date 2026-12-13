# AGENTS.md: le regole di `Roccobot/RoccobotOS`

> **Cos'è questo file.** Quello che ogni agente legge all'avvio in questo repo: Codex lo legge
> da sé, Claude Code lo importa da `CLAUDE.md`. Contiene due blocchi: il
> **nucleo universale**, copiato da `rules/Core.md` di `Roccobot/tools` e da modificare solo là,
> e il **nucleo del repo**, cioè le sue regole in una riga col rimando a `Rules.md`, che ne dà il
> testo completo e il perché.
> ⚠️ **`Rules.md` non si carica da sé, su nessuna piattaforma** (dal 2026-10-10): si legge per
> intero prima di lavorare su una cosa di cui parla, e le righe qui sotto dicono in quale sezione.

<!-- core:begin (generated from rules/Core.md: edit there, never here) -->

# Core.md: cartello d'avvio e salvagente universale

> **Versione**: 3.44
>
> **Cos'è questo file.** L'ingresso snello che ogni agente riceve in `AGENTS.md` tramite
> `core-sync`: indirizza alla fonte unica delle regole in **One AI Memory (OAM)** e conserva solo
> il salvagente non derogabile nel caso raro in cui OAM sia irraggiungibile. Si modifica **qui**
> (`Roccobot/tools/rules/Core.md`), mai negli `AGENTS.md` dei repo, e la sua copia in OAM
> (`regole-condivise/nucleo.md`) si allinea nello stesso giro.

## 📜 Niente cronistoria nei file di regole

- **I file di regole e la documentazione operativa dei progetti dicono come stanno le cose adesso
  e perché, in poche righe.** Niente date di rilascio, storia delle versioni, formule come `fino
  al` o `dalla`, racconto di chi ha chiesto che cosa e quando, sigle di scelte, bug superati, e
  niente versioni di siti, app o script.
- **Un dato che cambia non si scrive: si dice dove si legge** (lo script, la configurazione, il
  manifest). Un valore normativo vive una volta sola, nella fonte che lo stabilisce; i documenti a
  uso interno riportano solo i numeri che servono alla loro funzione.
- **La storia vive in git, in `rules/Changelog.md` e in `docs/Removed.md`**; le copie storiche in
  `archive/` di `tools` si consultano quando servono e restano fuori dalle letture di avvio.

## 🧭 Avvio obbligatorio (One AI Memory)

- L'utente è **Rocco Casadei, a.k.a. Roccobot**: graphic designer e fotografo, con nozioni di
  sviluppo ma non programmatore. In chat gli si dà del **tu**.
- **Fonte unica delle regole**: One AI Memory (`https://one-ai-memory.roccobot-b90.workers.dev/mcp`).
  Prima di toccare un repo chiama `memory_context` con `project` uguale al nome del repository,
  leggi la scheda `progetti/<repo>.md` e apri con `memory_read` le note integrali pertinenti
  ([Mappa delle regole](https://one-ai-memory.roccobot-b90.workers.dev/memory/regole-condivise/dove-trovare-le-regole.md),
  guida piattaforme in `avvio-dei-progetti/piattaforme.md`, regole integrali in
  `regole-condivise/universali.md`).
- **Le regole si modificano solo in OAM**: una regola nuova o cambiata va nella sua nota, con
  `memory_edit` e la `version` letta. Fanno eccezione questo nucleo e gli script e le
  configurazioni dei repo. Nei repo dei progetti `Rules.md` è un rimando con i titoli delle
  sezioni; `Rules.md` dell'hub e di `tools` e `rules/Roccobot.md` sono copie generate ogni giorno
  dall'Action `oam-copies` di `tools` e non si toccano: per avere subito una regola in una copia
  si lancia l'Action a mano.
- **Ripiego senza OAM**: se la connessione MCP non è disponibile, usa le copie generate (anche
  via `rules-proxy`) e i file del repo, e segnalalo. Il brief trans-repo vive in
  `Roccobot/tools/.memo/LATEST.md`; un progetto con una nota in `consegne/` di OAM tiene lì la sua
  consegna.
- **Skill**: in `.agents/skills/` (con `.claude/skills` come collegamento); quelle di casa nascono
  in `tools`, quelle di terzi vivono nell'hub.

## ⚖️ Priorità

1. Le istruzioni esplicite dell'utente nella sessione corrente.
2. Le regole del repo in cui si lavora (scheda e note in OAM, più il nucleo del repo sotto).
3. Le regole universali (`regole-condivise/universali.md`).

Un file più specifico vince **dove parla**, e il suo silenzio non è una deroga.

## 🔒 Salvagente non derogabile (vale sempre, anche senza OAM)

- **Segreti solo lato server**: mai password, token o PAT nel sorgente, nel client, nel
  `localStorage`, in base64, nelle note OAM o in chat. `RULES_PASSWORD` e `ONE_AI_MEMORY_TOKEN`
  si leggono a runtime e non si stampano mai.
- **Mai `innerHTML`**: il testo nel DOM si scrive con `textContent` o componendo nodi.
- **Asset dell'utente intoccabili**: ciò che Rocco mette in `res/` e il suo logo personale non si
  toccano; icone e immagini restano originali.
- **Allineamento al remoto prima di toccare un file**: `git -C <repo> fetch origin <principale>`,
  poi a sé `git -C <repo> rev-list --left-right --count origin/<principale>...HEAD`; col primo
  numero sopra zero ci si allinea. Si lavora sul ramo principale (`main`, o `master` nell'hub),
  senza force-push né operazioni distruttive a albero sporco.
- **Conferma esplicita per l'alto impatto**: infrastruttura, segreti, admin, breaking change,
  modifiche strutturali e main release.
- **Fonti alla lettera**: ciò che non è attestato non si scrive, e un'affermazione non è una
  verifica.

## 🗣️ Lingua, caratteri e controlli prima della scrittura

- **Tutto ciò che l'utente legge è in italiano** (chat, descrizioni degli strumenti, domande,
  artefatti, commit e PR), registro preciso e non formale, senza calchi dall'inglese né formule
  colloquiali. Critica prima dell'accordo, fonti citate, niente spoiler.
- **Caratteri vietati**: niente em-dash né en-dash (usa due punti, virgola, parentesi, punto o
  trattino breve `-`), solo apice dritto `'`, niente caporali salvo deroghe registrate, tre punti
  `...`, accenti veri anche maiuscoli (`È`), numeri all'italiana e fuso di Roma.
- **Controlli solo prima della scrittura (mai sulle risposte in chat)**:
  - **Claude Code**: automatico a monte tramite `PreToolUse` (`hooks.py`), incluse le scritture
    MCP di OAM (`memory_write`, `memory_edit`, `memory_append`).
  - **Antigravity e Codex**: routine pre-scrittura con `refcheck.py` (`.memo/scripts/` dell'hub)
    su regole, `--diff`, `--text` e `--oam ai-memory`, più `.githooks/` attivi.
  - **Agenti senza script**: applicano il nucleo anti-errore di questa sezione prima di scrivere.
- **Autonomia e cancello**: **Claude Code** e **Antigravity** hanno la stessa autonomia operativa
  (conferma solo su richieste ambigue, esito incerto, modifiche strutturali/estetiche non ordinate
  e main release); gli altri agenti chiedono prima di modificare. Ogni commit include `Agent: <nome>`
  e il lavoro su più passi si registra prima nel brief o nella consegna OAM.

<!-- core:end -->

## 🧭 Il nucleo di `roccobotos`

- **Che cos'è**: il sito di riferimento personale dell'utente (scorciatoie, formati file,
  caratteri, servizi DNS), su <https://roccobot.github.io/RoccobotOS>. È un **progetto e non
  documentazione**, e non si chiama 'guida'; la lingua del sito è l'italiano per deroga
  dichiarata, coi nomi dei file in inglese (`Rules.md`, prima sezione).
- **Struttura**: `index.html` con `RoccobotOS.js` e uno stile di `styles/` (di serie
  `styles/RoccobotMD.css`); le sotto-pagine con `Pages.css` e `Pages.js`. I file sono alla radice
  del repo, anche dove un testo vecchio li nomina col prefisso `RoccobotOS/`.
- **Regola anti-jitter (non rovesciare)**: i due temi hanno la stessa impaginazione e cambiano
  solo i colori; ogni stile nuovo si misura nei due temi a 1440, 900 e 390 px, e
  `tests/browser.cjs` lo controlla (`Rules.md` § '🎨 I valori visivi').
- **`index.html` è la fonte e si modifica direttamente**: non si rigenera da markdown (`Rules.md`
  § '🚩 Flag, sotto-pagine e decisioni da non rovesciare').
- **I valori visivi hanno una fonte sola, il CSS del sito** (`styles/` e `Pages.css`); un colore
  si sceglie sui due fondi veri e un contrasto si dichiara sul fondo reale del componente. La
  vecchia `Styleguide.html` è tolta dalla `4.52`, e i principi del marchio vivono nel design system
  dell'hub (`Rules.md` § '🎨 I valori visivi').
- **Ramo principale `main`; versione SlimVer, fonte unica la costante `VERSIONE` di
  `RoccobotOS.js`**, che il badge legge a runtime; si bumpa a ogni commit sul prodotto, non per le
  sole regole. Le due rese della versione (desktop e mobile, soglia 860 px) e le loro opacità basse
  sono **scelte dell'utente**, da non alzare per un audit (`Rules.md` § '🔢 Versione del progetto:
  VISIBILE in pagina').
- **Verifica di pubblicazione**:
  `curl -s https://roccobot.github.io/RoccobotOS/RoccobotOS.js | grep -o 'VERSIONE = "[^"]*"'`;
  Pages serve con `max-age=600`, quindi una versione nuova può arrivare con dieci minuti di
  ritardo (`Rules.md` § '🔢 Versione del progetto: VISIBILE in pagina').
- **Decisioni dell'utente da non rovesciare**: niente cache-busting `?v=N`, niente MathJax, niente
  lista di lavori in un file, niente `localStorage` per il tema, niente codice inline a pillola;
  lo switch delle tabelle e il tasto del tema restano dietro i loro flag spenti (`Rules.md`
  § '🚩 Flag, sotto-pagine e decisioni da non rovesciare').
- **Il codice di terzi è nel repo, nessuno script da un CDN**: oggi è il solo tocbot, in linea; il
  tasto `Copia` dei blocchi è codice nostro in `RoccobotOS.js` (Prism è tolto dalla `4.55`);
  versioni in `vendor/package.json`, registro in `docs/Dependencies.json`, controllo settimanale
  in `.github/workflows/dependencies.yml` (`Rules.md` § '🚩 Flag, sotto-pagine e decisioni da non
  rovesciare').
- **Il banco**: `tests/browser.cjs` in WebKit di serie, `TEST_BROWSER=chromium` dove WebKit manca.
- **Un feature flag si spegne con `[hidden]{display:none!important}` fuori da ogni media query**,
  e si verifica sul `display` calcolato (`Rules.md` § '🚩 Flag, sotto-pagine e decisioni da non
  rovesciare').
- **Censimento del CSS**: una dichiarazione superata si trova confrontando il colore calcolato con
  quello dichiarato, e le regole del tema markdown vendorizzato restano (`Rules.md` § '🧹 Il CSS:
  che cosa si pota e che cosa no').
- **Tabelle a bordi tondi**: un `rowspan` si verifica su tutti e quattro i lati delle celle che
  tocca (`Rules.md` § '🎨 I valori visivi').
- **Comandi fissi**: una sola regola di visibilità per i due formati, e chi tocca un tasto fisso
  misura che nessuna coppia si sovrapponga; il tasto `T` cambia tema con le due guardie
  (`Rules.md` § '🎛️ Comandi e controlli fissi').
- **Iconcine del testo**: SVG inline con `currentColor`, al centro di una maiuscola con un `--nudge`
  ottico; il globo di Fn e il tasto Mission Control sono legati al carattere che segue; un'icona di
  16 px si giudica sui pixel veri, e alla seconda forma respinta si chiede l'asset all'utente; le
  frecce di Telegram restano PNG, e il logo Apple è un'icona, non `U+F8FF` (`Rules.md` § '🖼️ Le
  iconcine del testo: SVG che seguono il colore').
- **Le misure di allineamento si fanno sull'inchiostro, non sui box** (`Rules.md` § '🔢 Versione
  del progetto: VISIBILE in pagina').
- **Sostituzioni testo**: la tabella è il dump della configurazione macOS dell'utente, e
  `OS Files/Text Replacements.plist` si rigenera da lei. L'accento acuto isolato e la sequenza `E'`
  in quelle righe sono legittimi: il presidio blocca, e si prosegue a mano (`Rules.md` § '⌨️
  Tabella delle sostituzioni testo').
- **DNS**: tabelle IPv4 e IPv6 gemelle, in ordine alfabetico naturale; gli indirizzi superati si
  aggiornano dalle fonti ufficiali, e si verificano via DoH (`Rules.md` § '🌐 Tabelle dei servizi
  DNS').
