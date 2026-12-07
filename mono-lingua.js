/* ============================================================
   MONO — L'INTERRUTTORE IT | EN  (7/12/2026)

   Il sito e' scritto in italiano. Questo file lo fa leggere anche in
   inglese, senza pagine doppie: quando qualcuno preme EN, va a prendere
   le frasi in `mono-en.js` e le scambia dentro la pagina che e' gia'
   aperta. Preme IT e tornano quelle di prima.

   ⚠️ PERCHE' COSI' E NON CON 15 PAGINE INGLESI
   Perche' le pagine doppie si disallineano: cambi una frase italiana e
   l'inglese resta indietro, e nessuno se ne accorge per mesi. Qui la
   frase italiana e' UNA SOLA, nella pagina; se cambia e il dizionario
   non la conosce piu', quella riga resta in italiano anche in inglese.
   Si vede subito, e non si rompe niente.

   ⚠️ COSA TRADUCE
   1. il testo delle pagine, compreso quello che scrivono gli altri
      programmi dopo (gli orari, le frasi dell'apertura: per quello c'e'
      l'osservatore qui sotto, che ritraduce quando la pagina cambia);
   2. le scritte che leggono i lettori per non vedenti e le descrizioni
      delle immagini (`alt`, `title`, `placeholder`, `aria-label`);
   3. il titolo della finestra del browser;
   4. l'attributo `lang` della pagina, cosi' chi legge con la voce
      sintetica la sente in inglese e non in italiano con l'accento.

   ⚠️ COSA NON TRADUCE, DI PROPOSITO
   Nomi propri, indirizzi, email, numeri, prezzi e orari: non stanno nel
   dizionario, quindi restano come sono. E il PDF della carta, che e' un
   file grafico: quello resta in italiano finche' non se ne fa uno inglese.

   ⚠️ LA SCELTA SI RICORDA (`localStorage`), quindi vale anche sulle
   altre pagine e la volta dopo. Se il telefono non lascia salvare niente
   non succede niente di male: riparte in italiano.

   ⚠️ DI PARTENZA IL SITO E' IN ITALIANO, sempre, anche se il browser e'
   inglese. E' una scelta: chi arriva qui sta cercando una bottega di
   Torino. L'inglese e' a un tocco, scritto in chiaro nella barra.
   ============================================================ */
(function () {
  "use strict";

  var COPPIE = window.MONO_EN_COPPIE || [];
  if (!COPPIE.length) return;

  var EN = {};
  for (var i = 0; i < COPPIE.length; i++) EN[COPPIE[i][0]] = COPPIE[i][1];

  var CHIAVE = "mono-lingua";
  var ATTRIBUTI = ["alt", "title", "placeholder", "aria-label"];
  /* Segni che stanno DENTRO una frase: se un elemento ha solo questi
     dentro, la frase si traduce tutta intera, grassetti e link compresi. */
  var INLINE = { A: 1, B: 1, STRONG: 1, EM: 1, I: 1, SPAN: 1, BR: 1, SMALL: 1, SUP: 1, SUB: 1, U: 1, MARK: 1, ABBR: 1, TIME: 1, CODE: 1, WBR: 1, NOBR: 1 };
  /* Roba che non e' testo da leggere: non si entra nemmeno. */
  var SALTA = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, SVG: 1, PATH: 1, VIDEO: 1, SOURCE: 1, CANVAS: 1, IFRAME: 1, TEMPLATE: 1 };

  var lingua = "it";
  var mioTurno = false;   // sto scrivendo io: l'osservatore sta fermo
  var attesa = null;

  function norm(s) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim(); }
  function utile(t) { return !!t && /[A-Za-zÀ-ÿ]/.test(t); }
  function tradotta(k) { return Object.prototype.hasOwnProperty.call(EN, k) ? EN[k] : null; }

  /* ── Una frase intera (con i suoi grassetti e link dentro) ───────────── */
  function scambiaHTML(el) {
    var ora = norm(el.innerHTML);
    if (lingua === "en") {
      if (el.__monoEn && ora === el.__monoEn) return;      // gia' in inglese
      var en = tradotta(ora);
      if (en === null) return;
      el.__monoIt = ora;
      mioTurno = true; el.innerHTML = en; mioTurno = false;
      /* ⚠️ Si rilegge quello che il browser ha DAVVERO scritto: una `&` nel
         testo diventa `&amp;`, e se non si rilegge qui il confronto di dopo
         non torna mai — e tornando in italiano la frase resterebbe inglese. */
      el.__monoEn = norm(el.innerHTML);
    } else if (el.__monoIt && el.__monoEn && ora === el.__monoEn) {
      mioTurno = true; el.innerHTML = el.__monoIt; mioTurno = false;
      el.__monoEn = null;
    }
  }

  /* ── Un pezzo di testo sciolto, senza segni intorno ──────────────────── */
  function scambiaTesto(n) {
    var ora = norm(n.nodeValue);
    if (lingua === "en") {
      if (n.__monoEn && ora === n.__monoEn) return;
      var en = tradotta(ora);
      if (en === null) return;
      n.__monoIt = n.nodeValue;
      n.__monoEn = norm(en);
      mioTurno = true; n.nodeValue = en; mioTurno = false;
    } else if (n.__monoIt && n.__monoEn && ora === n.__monoEn) {
      mioTurno = true; n.nodeValue = n.__monoIt; mioTurno = false;
      n.__monoEn = null;
    }
  }

  /* ── Le scritte nascoste negli attributi ─────────────────────────────── */
  function scambiaAttributi(el) {
    for (var a = 0; a < ATTRIBUTI.length; a++) {
      var nome = ATTRIBUTI[a];
      if (!el.hasAttribute(nome)) continue;
      var ora = norm(el.getAttribute(nome));
      var memoria = "__monoAttr_" + nome;
      if (lingua === "en") {
        if (el[memoria] && ora === norm(el[memoria].en)) continue;
        var en = tradotta("@" + ora);
        if (en === null) continue;
        el[memoria] = { it: el.getAttribute(nome), en: en };
        mioTurno = true; el.setAttribute(nome, en); mioTurno = false;
      } else if (el[memoria] && ora === norm(el[memoria].en)) {
        mioTurno = true; el.setAttribute(nome, el[memoria].it); mioTurno = false;
      }
    }
  }

  /* ── La passeggiata nella pagina ─────────────────────────────────────── */
  function visita(el) {
    if (!el || !el.tagName || SALTA[el.tagName]) return;
    if (el.classList && el.classList.contains("mono-lingua")) return;  // l'interruttore no
    scambiaAttributi(el);

    var figli = el.children, soloInline = true, n, k;
    for (k = 0; k < figli.length; k++) {
      if (!INLINE[figli[k].tagName]) { soloInline = false; break; }
    }
    var testoDiretto = false;
    for (k = 0; k < el.childNodes.length; k++) {
      n = el.childNodes[k];
      if (n.nodeType === 3 && utile(norm(n.nodeValue))) { testoDiretto = true; break; }
    }
    if (testoDiretto && soloInline) {
      scambiaHTML(el);
      /* dopo lo scambio i figli sono nuovi: gli attributi dentro la frase
         (per esempio il titolo di un link) si rileggono qui. */
      var dentro = el.querySelectorAll("[alt],[title],[placeholder],[aria-label]");
      for (k = 0; k < dentro.length; k++) scambiaAttributi(dentro[k]);
      return;
    }

    var copia = [];
    for (k = 0; k < el.childNodes.length; k++) copia.push(el.childNodes[k]);
    for (k = 0; k < copia.length; k++) {
      n = copia[k];
      if (n.nodeType === 3) { if (utile(norm(n.nodeValue))) scambiaTesto(n); }
      else if (n.nodeType === 1) visita(n);
    }
  }

  /* ── I link che in inglese portano altrove ───────────────────────────────
     Il tasto «Menu» apre la carta: in italiano il PDF impaginato, in inglese
     la pagina tradotta `/menu-en/`. Senza questo, un inglese premeva Menu e
     si trovava un PDF in italiano — ed era il motivo per cui l'inglese
     serviva. In italiano il link torna quello di prima. */
  var LINK_EN = { "/carta/": "/menu-en/" };
  function scambiaLink() {
    var a = document.getElementsByTagName("a");
    for (var i = 0; i < a.length; i++) {
      var h = a[i].getAttribute("href");
      if (lingua === "en") {
        if (h && LINK_EN[h]) { a[i].__monoHref = h; a[i].setAttribute("href", LINK_EN[h]); }
      } else if (a[i].__monoHref) {
        a[i].setAttribute("href", a[i].__monoHref);
        a[i].__monoHref = null;
      }
    }
  }

  function applica() {
    if (!document.body) return;
    visita(document.body);
    scambiaLink();

    /* Il titolo della finestra e la lingua dichiarata della pagina. */
    if (lingua === "en") {
      var t = tradotta("#" + norm(document.title));
      if (t !== null) { document.__monoTitoloIt = document.title; document.title = t; }
      document.documentElement.setAttribute("lang", "en");
    } else {
      if (document.__monoTitoloIt) { document.title = document.__monoTitoloIt; document.__monoTitoloIt = null; }
      document.documentElement.setAttribute("lang", "it");
    }
    segnaBottoni();
  }

  /* ── L'interruttore ──────────────────────────────────────────────────── */
  function stile() {
    var s = document.createElement("style");
    s.setAttribute("data-mono-lingua", "");
    s.textContent = [
      ".mono-lingua{align-items:center;display:inline-flex;gap:2px;line-height:1}",
      ".mono-lingua button{background:none;border:0;border-radius:999px;color:rgba(38,35,33,.58);cursor:pointer;font:inherit;font-size:12px;font-weight:850;letter-spacing:.06em;min-height:44px;padding:4px 7px}",
      ".mono-lingua button:hover{color:var(--mono-anthracite,#262321)}",
      '.mono-lingua button[aria-pressed="true"]{color:var(--mono-brick,#a83a28);text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:2px}',
      ".mono-lingua button:focus-visible{outline:2px solid var(--mono-brick,#a83a28);outline-offset:2px}",
      ".mono-lingua i{color:rgba(38,35,33,.28);font-style:normal}",
      ".mono-lingua--isolato{position:fixed;right:14px;top:10px;z-index:80}",
      /* La barra e' una griglia a colonne: aggiungendo l'interruttore ne serve
         una in piu'. Niente `:has()`, cosi' funziona anche sui browser vecchi:
         la classe la mette il programma sulla barra stessa. */
      ".site-header.ha-mono-lingua{grid-template-columns:auto minmax(0,1fr) auto auto}",
      /* ⚠️ FRA 821 E 1180 PIXEL LA BARRA ERA GIA' STRETTA PRIMA DI QUESTO FILE:
         a 1024 px il menu italiano chiedeva 492 px e ne aveva 433, e le voci
         finivano sotto il tasto «Vieni a trovarci» (misurato sul sito vivo il
         7/12). L'interruttore toglie altri 66 px, quindi qui si stringono un
         po' voci, spazi e tasto: vale per italiano e inglese, e sistema
         l'accavallamento che c'era. Sopra i 1180 px non cambia niente. */
      "@media (min-width:821px) and (max-width:1340px){",
      "  .site-header.ha-mono-lingua{grid-template-columns:auto minmax(0,1fr) auto;gap:14px;padding-left:16px;padding-right:16px}",
      /* Il tasto «Vieni a trovarci» sparisce qui: porta a «Dove siamo», che e'
         gia' nel menu, ed e' l'unico pezzo che si poteva togliere senza
         togliere una destinazione. Sotto gli 820 px il sito lo nascondeva
         gia' da solo: qui lo fa un po' prima. */
      "  .site-header.ha-mono-lingua .header-action{display:none}",
      "  .site-header.ha-mono-lingua .nav{gap:10px}",
      "  .site-header.ha-mono-lingua .nav a{font-size:11px;letter-spacing:0}",
      /* Sparisce anche la scritta «Bottega Gastronomica» accanto al marchio:
         sono 200 px di sola etichetta, e il sito la nascondeva gia' da solo
         sotto gli 820. Il marchio resta. */
      "  .site-header.ha-mono-lingua .brand span{display:none}",
      "}",
      /* Le voci su una riga sola solo dove ci stanno davvero: sotto i 1000 px
         le lasciamo andare a capo, come fanno adesso. */
      "@media (min-width:1001px) and (max-width:1340px){",
      "  .site-header.ha-mono-lingua .nav a{white-space:nowrap}",
      "}",
      "@media (max-width:820px){",
      "  .site-header.ha-mono-lingua{grid-template-columns:1fr auto auto}",
      "  .site-header.ha-mono-lingua .brand{grid-column:1;grid-row:1}",
      "  .site-header.ha-mono-lingua .mono-lingua{grid-column:2;grid-row:1}",
      "  .site-header.ha-mono-lingua .mobile-menu-toggle{grid-column:3;grid-row:1}",
      "}"
    ].join("");
    (document.head || document.documentElement).appendChild(s);
  }

  function costruisci(classe) {
    var d = document.createElement("div");
    d.className = "mono-lingua" + (classe ? " " + classe : "");
    d.setAttribute("role", "group");
    d.setAttribute("aria-label", "Lingua del sito · Site language");
    d.innerHTML = '<button type="button" data-lingua="it" lang="it">IT</button><i aria-hidden="true">|</i><button type="button" data-lingua="en" lang="en">EN</button>';
    d.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button[data-lingua]") : null;
      if (!b) return;
      scegli(b.getAttribute("data-lingua"));
    });
    return d;
  }

  function segnaBottoni() {
    var b = document.querySelectorAll(".mono-lingua button[data-lingua]");
    for (var i = 0; i < b.length; i++) {
      var sua = b[i].getAttribute("data-lingua") === lingua;
      b[i].setAttribute("aria-pressed", sua ? "true" : "false");
    }
  }

  /* UNO SOLO, nella barra in alto: sul computer in fondo a destra, sul telefono
     accanto al tasto del menu. Sempre visibile, mai dentro un menu da aprire:
     un interruttore che si trova solo scavando, per chi arriva non esiste. */
  function metti() {
    if (document.querySelector(".mono-lingua")) return;
    var header = document.querySelector(".site-header");
    if (header) {
      header.appendChild(costruisci(""));
      header.classList.add("ha-mono-lingua");
    } else {
      /* Pagine senza barra (la presentazione di MonoConvivium): un angolo in alto. */
      document.body.appendChild(costruisci("mono-lingua--isolato"));
    }
    segnaBottoni();
  }

  function scegli(nuova) {
    if (nuova !== "it" && nuova !== "en") return;
    lingua = nuova;
    try { localStorage.setItem(CHIAVE, nuova); } catch (e) {}
    applica();
  }

  /* ── L'osservatore: gli altri programmi scrivono DOPO di noi ─────────── */
  function guarda() {
    if (typeof MutationObserver !== "function" || !document.body) return;
    var o = new MutationObserver(function () {
      if (mioTurno || lingua !== "en") return;
      clearTimeout(attesa);
      attesa = setTimeout(function () { applica(); }, 60);
    });
    o.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function via() {
    try { lingua = localStorage.getItem(CHIAVE) === "en" ? "en" : "it"; } catch (e) { lingua = "it"; }
    metti();
    if (lingua === "en") applica(); else segnaBottoni();
    guarda();
  }

  stile();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", via);
  else via();
  /* Il film e le frasi dell'apertura arrivano tardi: una ripassata dopo. */
  window.addEventListener("load", function () { if (lingua === "en") applica(); });

  window.MONO_LINGUA = { scegli: scegli, quale: function () { return lingua; } };
})();
