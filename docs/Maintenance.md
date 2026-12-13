# Maintenance.md: come si mantiene RoccobotOS

> **Cos'è questo file.** Le procedure e i dettagli tecnici del sito: come si prova, come si
> costruisce un'iconcina, come si misura, come si pota il CSS. Le regole e le decisioni del
> titolare vivono nella nota `regole-di-progetto/roccobotos/rules.md` di One AI Memory, di cui
> `Rules.md` elenca i titoli; quello che è stato tolto, e come si recupera, vive in
> `docs/Removed.md`. I valori in vigore (colori, tarature, soglie) si leggono nel CSS e negli
> script, che sono la fonte.

## 🧪 Il banco

- `tests/browser.cjs` vuole la radice del repo servita su `http://127.0.0.1:18770/`, per esempio
  con `python3 -m http.server 18770 --bind 127.0.0.1`, e Playwright installato; lancia anche
  `tests/pages.cjs` (le sotto-pagine, la tabella delle sostituzioni contro il plist, le tabelle DNS
  gemelle, l'immagine della tastiera, l'indice sul telefono).
- Il motore lo sceglie `TEST_BROWSER` (`webkit` di serie, `chromium` o `firefox`, in
  `tests/engine.cjs`); il resoconto dice con quale motore è girato.
- La centratura del globo di Fn e del tasto Mission Control è tarata su SF Pro: fuori da un Mac la
  pagina usa un altro carattere, il banco salta le due misure e le elenca in `notMeasured`.
  `MEASURE_ICON_CENTRE=1` le forza.
- Tutto quello che la pagina carica è un file del repo, quindi il banco gira anche senza rete, e
  controlla che la pagina non chieda niente ad altri server e che nessuno script scriva markup.
- Le prove su file: `node --test tests/manifest.test.mjs tests/styles.test.mjs` (il manifest con
  le dimensioni vere dei PNG, e l'intestazione e l'ordine degli stili del catalogo).

## 🖼️ Come si costruisce un'iconcina

- È un SVG inline in `index.html`, con `fill="currentColor"`, la classe `icon-png-svg` e la sua
  classe `ic-...`. Ha gli stessi `width` e `height` dell'immagine o del carattere che sostituisce,
  e un `viewBox` con le sue proporzioni, così il testo attorno non si muove. Per rimpicciolire il
  disegno si allarga il `viewBox` in proporzione, senza toccare `width`.
- Un SVG che arriva da Illustrator si bonifica come dicono le regole universali sugli asset, con
  la verifica a rendering; in più il `fill` fisso diventa `currentColor`. I vuoti dentro il disegno
  (l'occhio, la maschera di livello) si fanno con `fill-rule="evenodd"`, non con due forme
  sovrapposte, o il buco non è trasparente.
- Prima di fidarsi di un confronto 'identici' fra due rese si controlla che le immagini si siano
  caricate: due segnaposto di immagine rotta sono identici fra loro.
- Allineamento verticale: `vertical-align: middle` mette l'icona sul centro dell'altezza della x;
  da lì la si alza di (altezza delle maiuscole meno altezza della x) / 2, più la correzione ottica
  del titolare, tutto nel `--nudge` della sua classe, applicato con `transform: translateY` e mai
  col margine, così i vicini e l'altezza della riga restano fermi. Un pixel del titolare è a DPR 2,
  cioè mezzo pixel CSS, e si converte in em sul corpo dell'elemento: il testo e le tabelle hanno
  corpi diversi.
- Un'icona di 16 px si giudica rendendola alla misura vera e ingrandendo la schermata di quella
  resa: è l'unico modo di vedere se un vuoto di 2 px sopravvive all'antialiasing.
- Il globo di Fn dentro il codice in riga: `height="1em"`, classi `icon-png-svg ic-fn`,
  `role="img"`, `aria-label="Fn"` e un `<title>Fn</title>`, perché il doppio clic copia il
  `textContent`, che così resta `Fn↑`. Globo e carattere che segue vanno in un
  `<span style="white-space:nowrap">`, o le celle strette vanno a capo dopo il globo; se dopo c'è
  uno spazio o niente, lo span non serve. Le menzioni in prosa e `Fn.png` restano testo. Il globo e
  il tasto Mission Control si agganciano alla linea di base con una lunghezza e non con `middle`,
  che cambia da un motore all'altro (i commenti di `.ic-fn` e `.ic-mission` nello stile).
- Le due frecce di Telegram hanno altezze diverse in pagina perché gli inchiostri misurino uguale.
- Il ritorno dalle note (`a.nota-ritorno`) lo aggiunge `RoccobotOS.js` alla fine di ogni nota con
  almeno un richiamo, quindi le note si scrivono senza; i richiami senza `id` ricevono
  `rif-NotaN-k`.

## 📏 Come si misura

- Un glifo si misura sull'inchiostro con le metriche del canvas (`actualBoundingBoxRight`), non con
  `getBoundingClientRect`, che dà l'avanzamento del carattere con le spalle.
- Due elementi si allineano sull'inchiostro: si fotografa la striscia che li comprende, si cerca la
  prima colonna di inchiostro pieno di ciascuno ignorando l'antialiasing, e si confronta. Così si
  allinea il numero di versione mobile al verde del logo; la sua posizione (`left: 0;
  bottom: 100%` dentro `#markdown_content`) regge finché il bordo sinistro del contenuto coincide
  con quello del logo e sopra il contenuto resta spazio libero.
- Una sovrapposizione si misura sull'inchiostro: si nasconde l'elemento, si fotografa l'area che
  occupava allargata di 2 px, si contano i pixel diversi dallo sfondo e si pretende zero. La
  sovrapposizione dei box dà falsi allarmi sul box largo e quasi vuoto del logo.
- I comandi fissi si misurano a metà pagina, dove si vedono tutti, nei due formati.
- Le varianti visive si iniettano a runtime nella pagina servita in locale, senza committare, col
  conto del contrasto accanto, e si mostrano al titolare.

## 🎛️ I comandi fissi

- La regola di visibilità e la disposizione sono descritte in testa alla loro sezione di
  `RoccobotOS.js`.
- La dissolvenza segue il lato: lo script scrive `translateX(var(--hide-shift))` e il valore lo dà
  il CSS, negativo per i tasti di sinistra, o uscirebbero attraversando lo schermo.
- L'evidenziazione del tocco (`-webkit-tap-highlight-color`) è spenta sui comandi fissi, sul link di
  salto, sulla griglia 'Indice' e sul pulsante delle sotto-pagine: su Android il rettangolo del
  tocco ignora il `border-radius` e copre un comando tondo con un quadrato. Resta sui link del
  testo, dove è un riscontro utile.

## 🧹 Il censimento del CSS

- La cartella servita su HTTP locale, a script eseguito: `div.code-toolbar` e
  `pre[class*=language-]` li scrive `RoccobotOS.js`, e senza lo script sembrano morti.
- I selettori si estraggono dal CSSOM e si provano in otto stati combinati (desktop e mobile, per
  chiaro e scuro, più schede e indice aperto), accesi col clic e non scrivendo l'attributo, o
  `td[data-label]` non esiste. Le schede si accendono solo con `FLAG_SWITCH_TABELLE` a `true` per
  la durata della misura. Un attributo per volta dà falsi positivi: le regole
  `[data-theme=dark][data-tables=cards]` risultano morte.
- Le dichiarazioni superate si trovano leggendo per ogni livello il valore calcolato e
  confrontandolo con quello dichiarato: un valore dichiarato che non compare mai nel calcolato è
  superato. La potatura si prova misurando colore, corpo, bordo e riempimento prima e dopo, nei
  due temi.
- Impossibili, quindi da togliere: i residui di funzioni tolte e le regole di tocbot che la sua
  configurazione non accende (`positionFixedSelector` è `null`).

## 🔲 Gli angoli delle tabelle

- Col modello `collapse` un `border-radius` sulla tabella non agisce: serve `separate`, con la
  cornice sulla tabella, i soli tratti interni sulle celle e sulle quattro celle d'angolo il raggio
  della tabella meno il bordo. Le tabelle della pagina principale sono blocchi che scorrono, quindi
  vogliono `width: fit-content` con `max-width: 100%`, o la cornice arriva a fondo pagina.
- Una cella con `rowspan="2"` che arriva in fondo non è nell'ultima riga: la regola è scritta sulla
  forma (`tbody tr:nth-last-child(2) td[rowspan="2"]`).
- In una riga accorciata da una cella unita l'ultima cella scritta non è l'ultima colonna, perché
  `:last-child` guarda i fratelli scritti: il rimedio è la classe `not-last-col` nel markup, e
  bordo e raggio si correggono insieme. La specificità si conta: la regola d'angolo
  `tbody tr:last-child td:last-child` vince su un selettore con la sola classe in più.
- Il cassetto dell'indice a schermo intero del telefono non ha angoli tondi: è incollato ai lati.

## 📦 tocbot e il tasto Copia

- Una versione nuova di tocbot entra come il suo `dist/tocbot.min.js` (`npm pack tocbot@<versione>`)
  al posto dello script in testa a `index.html`, con la stessa unica modifica: `replaceChildren()`
  dove `destroy()` svuota la lista con `innerHTML`. La versione si scrive in `vendor/package.json`.
- tocbot mette `tabindex="-1"` sul titolo di arrivo e gli dà il fuoco: l'anello si toglie con
  `outline: none` sui titoli, e col Tab su un titolo non ci si arriva comunque.
- Il tasto `Copia` ha la struttura e le classi della barra di Prism (`div.code-toolbar`,
  `div.toolbar`, `div.toolbar-item`, `button.copy-to-clipboard-button`), che stile e prove
  conoscono; un blocco aggiunto dopo il caricamento riceve la sua barra da un osservatore dei nodi
  nuovi, e se la copia fallisce l'etichetta compare in chiaro col codice selezionato.

## ⌨️ Il plist delle sostituzioni

- La tabella ha tre coppie di colonne: tasti e simboli di sistema, segni ed emoji, testo e nomi
  con diacritici. Nel gruppo dei segni vengono prima i simboli e le frecce, poi le emoji col cuore
  per primo. Chi rinomina un'abbreviazione sposta la riga al suo posto alfabetico.
- I caratteri vietati si scrivono in pagina come entità HTML (`&#x2E3B;`), e un glifo che esiste
  su una sola piattaforma diventa un'icona.
- Il plist ha il formato dell'esportazione: un array di dizionari con le chiavi `shortcut` e
  `phrase`. La forma `NSUserDictionaryReplacementItems` (`on`, `replace`, `with`) è la copia nelle
  preferenze, e il pannello la rifiuta senza avvisi. I caratteri vietati e quelli dell'area privata
  sono riferimenti numerici (`&#x2014;`, `&#xF8FF;`); `&` e `<` vanno sempre come entità, o l'XML
  non è valido.
- L'importazione nel pannello di macOS è documentata da Apple ma inaffidabile: il `+` del
  puntatore dice solo che la finestra accetta un file; oltre qualche centinaio di voci l'esito è
  imprevedibile e può azzerare l'elenco (Adam Engst, TidBITS). Da terminale non si scrive: le voci
  messe nel dominio globale spariscono all'apertura del pannello, e l'archivio vero,
  `~/Library/KeyboardServices/TextReplacements.db`, si sincronizza con CloudKit senza interfaccia
  pubblica.

## 🌐 La verifica dei DNS

- Dal container il test su UDP 53 non vale: la rete dirotta le query e risponde anche per un
  indirizzo di controllo come `203.0.113.99`, e il DoT su TCP 853 è bloccato.
- La verifica attendibile è DoH su HTTPS, verso l'endpoint DoH del servizio: un dominio
  pubblicitario noto torna `NXDOMAIN` o `0.0.0.0`, un dominio innocuo risolve.
- La tabella IPv4 ha in più la colonna `TLS auth name`. Un servizio che cambia nome o proprietario
  si rinomina nella riga, e il passaggio si spiega in una nota in calce.

## 📲 L'installazione come app

- Le icone sono la lettera katakana `U+30C4` in Noto Sans JP Bold, `#43B59E` su fondo
  trasparente, ognuna resa direttamente alla sua misura e non ridotta da un'altra.
  `safari-pinned-tab.svg`, il `mask-icon` di due sotto-pagine, è il contorno della stessa lettera
  in nero: Safari lo colora col `color` del collegamento.
- Il controllo del browser è `Page.getInstallabilityErrors` del protocollo di Chromium, che vale
  solo col Chromium completo (`channel: 'chromium'`, `--headless=new`): la versione senza schermo
  risponde senza errori anche sul difetto. Nel container l'unico errore atteso è `in-incognito`,
  che dipende dal profilo di prova.
