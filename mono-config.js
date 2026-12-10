/* ============================================================
   MONO — IMPOSTAZIONI DA COMPLETARE
   Questo è l'UNICO file da toccare per accendere due cose.
   Non serve saper programmare: si incolla il codice fra le
   virgolette "" e si salva. Finché sono vuote, il sito funziona
   lo stesso: semplicemente quelle due cose restano spente.
   ============================================================ */

/* ------------------------------------------------------------
   0) SOCIAL — ⭐ IL PUNTO UNICO: si cambia SOLO qui

   Regola: compare SOLTANTO quello che ha un indirizzo scritto.
   Se lasci le virgolette vuote "", quell'icona NON si vede da
   nessuna parte del sito. Non devi toccare altro.

   ➡️ FACEBOOK usa l'indirizzo lungo con il numero perche' la
   pagina non ha ancora un nome utente. Quando l'avrai impostato,
   sostituisci con  https://www.facebook.com/mono.bottega  :
   piu' corto, piu' bello da dire a voce, e continua a funzionare.

   ✅ RISOLTO (28/7): fino al 26/7 l'APP puntava a una pagina Facebook
   DIVERSA (id 61589555374985) e una delle due mandava le persone nel
   posto sbagliato. L'app e' stata allineata a QUESTA pagina con la
   sua versione v166: adesso sito e app portano allo stesso posto.

   ⚠️ UNICA ECCEZIONE al "punto unico": gli stessi tre indirizzi sono
   ripetuti in `index.html`, nel blocco dati per Google, sotto la voce
   "sameAs" (serve a dire a Google che quei profili sono ufficialmente
   di MONO). Quel blocco deve stare scritto nella pagina, altrimenti
   Google rischia di non leggerlo. Se cambi un indirizzo qui, cambialo
   anche li': sono le uniche due righe da tenere insieme.
   ------------------------------------------------------------ */
window.MONO_SOCIAL = {
  instagram: "https://www.instagram.com/mono.bottega/",
  tiktok: "https://www.tiktok.com/@mono.bottega",
  facebook: "https://www.facebook.com/profile.php?id=61592176965719"
};

/* ------------------------------------------------------------
   ☎️ IL TELEFONO — ⭐ PUNTO UNICO (15/8/2026)

   Arrivato finalmente il numero: fino a oggi la scheda su /contatti/
   diceva "Numero in arrivo" ed era l'ultima cosa che aspettava lui.

   Si scrive QUI e basta. Le pagine lo leggono da questo punto, quindi
   se un domani cambia si cambia in una riga sola.

   ⚠️ TRE FORME, e servono tutte e tre — non sono un doppione:
     - `daLeggere`  e' come lo legge una persona (spazi, si detta a voce)
     - `daChiamare` e' il formato internazionale che vuole il telefono
        quando si tocca il numero, e anche Google nei dati strutturati
     - `whatsapp`   e' lo stesso numero SENZA "+" e senza spazi: e' il
        formato che pretende wa.me, se ci metti il + non funziona.

   ⚠️ Se un domani WhatsApp non fosse piu' attivo su questo numero,
   metti `whatsapp: ""` e il tasto sparisce da solo da tutto il sito.
   ------------------------------------------------------------ */
window.MONO_TELEFONO = {
  daLeggere: "379 398 0937",
  daChiamare: "+393793980937",
  whatsapp: "393793980937"
};

/* ------------------------------------------------------------
   0-TER) 🎄 IL BANNER DELLE FESTE (10/12/2026)

   Il menu delle feste sta in cima alla home, scritto per intero
   nell'HTML (index.html, sezione `.mono-feste`). Qui c'e' una riga
   sola, ed e' quella che conta:

   `fino` = l'ULTIMO GIORNO in cui il banner si vede. Il giorno dopo
   sparisce da solo, senza che nessuno debba ricordarsene. L'ultimo
   ritiro e' il 31 dicembre, quindi dal 1° gennaio il banner non c'e'
   piu'.

   ⚠️ Per toglierlo prima: basta cambiare questa data (per esempio con
   ieri) e il banner sparisce al primo caricamento. Per toglierlo
   del tutto si cancella il blocco `.mono-feste` dalla home.
   ⚠️ Il volantino A4 vero (quello stampato) sta in pdf/feste-mono.pdf
   ed e' il tasto «Il volantino in PDF» del banner.
   ------------------------------------------------------------ */
window.MONO_FESTE = {
  fino: "2026-12-31"
};

/* ------------------------------------------------------------
   0-QUATER) L'APERTURA — ⭐ L'INTERRUTTORE (29/7)

   COM'ERA E PERCHE' ERA PERICOLOSO
   La data stava scritta dentro mono-enhance.js (1 settembre 2026) e il
   sito faceva tutto da solo: finche' mancavano giorni mostrava il conto
   alla rovescia, e dal giorno dopo scriveva "La bottega e' aperta."
   ANCHE SE la bottega non era aperta. Bastava che l'apertura slittasse
   di una settimana e il sito diceva una bugia a chiunque passasse,
   senza che nessuno se ne accorgesse.

   COM'E' ADESSO — due manopole, e il calendario NON decide piu' niente
   di importante:

   1) APERTA — la dichiarazione che la bottega e' aperta la fai TU.
      Finche' e' false, il sito NON dira' MAI che sei aperto, nemmeno
      se la data qui sotto e' passata da tre mesi.
      Il giorno che alzi la serranda: metti true, salva, pubblica.

   2) MESE — RESTA SOLO COME RISERVA. ⚠️ 7/11/2026: il riquadro
      "APERTURA PREVISTA · a novembre" dentro la carta delle email e'
      stato TOLTO da tutte e dodici le pagine (sua richiesta). Con la
      data a una settimana, "prevista a novembre" era piu' vago della
      verita'. Le tre frasi dentro le pagine adesso dicono il giorno
      ("apriamo sabato 14 novembre"), ricavato da DATA.
      MESE torna utile solo se un domani si toglie DATA e si vuole
      tornare al mese secco: finche' DATA e' piena non viene guardato.

   ⚠️ NIENTE DATE SCRITTE A MANO DENTRO LE PAGINE: escono tutte da qui.
      E' la trappola del 29/7.
   ------------------------------------------------------------ */
window.MONO_APERTURA = {
  APERTA: false,

  /* ⭐ LA DATA. Da qui esce TUTTO: il cartellone grande della home, il
     conto alla rovescia, e anche il mese scritto nelle frasi delle altre
     pagine (vedi MESE qui sotto). Si scrive anno-mese-giorno.
     Vuota ("") e il sito torna a dire solo il mese; vuoti tutti e due,
     tace del tutto. */
  DATA: "2026-11-14",

  /* Il mese a parole. ⚠️ SI RICAVA DA SOLO DALLA DATA: finche' DATA e'
     piena, quello che scrivi qui NON viene guardato — e' giusto cosi',
     due posti che dicono la stessa cosa finiscono sempre per litigare.
     Serve solo se un domani togli la data e vuoi tornare al mese secco. */
  MESE: "a novembre",

  /* IL SOLO GIORNO DELL'INAUGURAZIONE (7/11/2026).
     Sabato 14 la bottega fa un orario suo, diverso da tutti gli altri
     giorni. Da queste due righe esce la frase del cartellone in home E
     l'orario speciale nei dati strutturati di Google: si scrive una
     volta sola, in formato 24 ore.
     ⚠️ Non si cancella a mano: dal giorno DOPO la DATA qui sopra il
     cartellone cambia da solo e dice che siamo aperti. */
  INAUGURAZIONE: {
    dalle: "16:00",
    alle: "21:00"
  }
};

/* ------------------------------------------------------------
   0-TER) GLI ORARI — ⭐ PUNTO UNICO (7/11/2026)

   COM'ERA: la stessa frase scritta a mano in TRE pagine (home,
   Contatti, Dove siamo). Cambiare un orario voleva dire ricordarsi di
   tre posti, e dimenticarne uno significa dire una bugia a chi legge
   proprio la pagina che hai saltato.

   ADESSO: si scrive QUI e basta. Le tre pagine si riempiono da sole.

   COME SI SCRIVE: una riga per fascia di giorni, nell'ordine in cui la
   diresti a voce. `giorni` e `fasce` sono testo libero: finiscono a
   schermo tali e quali, quindi scrivili GIA' come vanno letti.

   ⚠️⚠️ C'E' UN QUARTO POSTO CHE NON SI RIEMPIE DA SOLO: i dati
   strutturati (`openingHoursSpecification`) in cima a `index.html`.
   Quelli li legge GOOGLE, che guarda il sorgente e non aspetta il
   programma: vanno cambiati A MANO, in formato 24 ore. E' la stessa
   eccezione del mese dell'apertura — se cambi gli orari qui, aprili.
   ------------------------------------------------------------ */
/* ============================================================
   ⭐ I TESTI CHE SI STACCANO DA SOLI (7/11/2026, sua richiesta:
      «da mezzanotte del 13 si staccano tutti, perché il 14 si apre»)
   ------------------------------------------------------------
   Tutto il sito e' scritto da mesi al futuro: «stiamo per aprire»,
   «ti avvisiamo il giorno dell'apertura», «non siamo ancora aperti».
   Il 14 mattina diventano bugie tutte insieme, su dodici pagine.
   Da qui in poi non serve ricordarselo: ogni frase ha la sua versione
   per ciascuno dei TRE MOMENTI, e la pagina sceglie da sola guardando
   il giorno di ROMA (non quello di chi guarda).

     prima -> fino a venerdi' 13 compreso
     oggi  -> il giorno dell'apertura (DATA), cioe' sabato 14
     dopo  -> da domenica 15 in poi

   Manca "oggi"? si usa "dopo". ⚠️ L'interruttore APERTA vince su tutto
   e porta subito a "dopo", per il caso in cui si apra prima.

   ⚠️ NESSUNA DATA E NESSUN ORARIO SCRITTO A MANO QUI DENTRO. Si usano
   i segnaposto, che si riempiono da DATA, INAUGURAZIONE e MONO_ORARI:
     {quando}      sabato 14 novembre 2026
     {dalle} {alle}   16:00 / 21:00
     {primigiorni} Sabato 14 novembre 16:00–21:00. Domenica 15 ...
     {orari}       Lunedi' chiuso. Martedi'–sabato 12:00–21:00 ...
   Se l'apertura slitta si sposta DATA e TUTTE queste frasi la seguono.

   ⚠️ Quello che resta scritto dentro le pagine e' la versione "prima":
   e' la riserva per chi ha il programma spento. Dal 15, con JavaScript
   spento, vedrebbe ancora le frasi vecchie — e' lo stesso patto degli
   orari, e vale per una minoranza piccolissima.
   ============================================================ */
window.MONO_TESTI = {
  /* LA CARTA CHE RACCOGLIE LE EMAIL — dodici pagine, piu' quella
     piccola dentro il film in home. */
  "invito.occhiello": {
    prima: "STIAMO PER APRIRE",
    oggi:  "APRIAMO OGGI",
    dopo:  "SIAMO APERTI"
  },
  "invito.titolo": {
    prima: "Sii tra i primi a entrare in bottega.",
    oggi:  "Ci vediamo oggi, dalle {dalle}.",
    dopo:  "Resta in contatto con la bottega."
  },
  "invito.testo": {
    prima: "Lascia la tua email: ti avvisiamo il giorno dell’apertura e per le prime novità del banco. Niente spam, solo quando serve.",
    dopo:  "Lascia la tua email: ti scriviamo per i piatti del giorno, le novità del banco e le serate. Niente spam, solo quando serve."
  },
  "invito.tasto": {
    prima: "Avvisami all’apertura",
    dopo:  "Tienimi aggiornato"
  },
  /* La spunta del consenso. ⚠️ Cambia solo la CODA della frase: il
     pezzo con il link all'informativa resta dov'e'. Dopo l'apertura
     sparisce «l'avviso di apertura», che non esiste piu'. */
  "consenso.coda": {
    prima: "acconsento a ricevere l’avviso di apertura e le novità del banco.",
    dopo:  "acconsento a ricevere le novità del banco."
  },

  /* LA RIGA SOTTO AL FILM, in home. */
  "home.riga": {
    prima: "Apriamo {quando} · Via Barletta 72D, Santa Rita, Torino.",
    oggi:  "Apriamo oggi, dalle {dalle} · Via Barletta 72D, Santa Rita, Torino.",
    dopo:  "Via Barletta 72D, Santa Rita, Torino."
  },

  /* LE DOMANDE RAPIDE, in home. */
  "faq.domanda": {
    prima: "Quando aprite?",
    oggi:  "A che ora aprite oggi?",
    dopo:  "Quando siete aperti?"
  },
  "faq.risposta": {
    prima: "Apriamo {quando}, in Via Barletta 72D a Santa Rita. {primigiorni}",
    oggi:  "Apriamo oggi, dalle {dalle} alle {alle}, in Via Barletta 72D a Santa Rita.",
    dopo:  "Siamo in Via Barletta 72D, a Santa Rita. {orari}"
  },

  /* LA FRASE ACCANTO AI SOCIAL, in fondo a ogni pagina. ⚠️ Fino al
     7/11 la costruiva il programma dal MESE, e diceva «Seguici. A
     novembre si comincia.» su dodici pagine: era l'ultimo posto dove
     sopravviveva il mese vago. */
  "social.frase": {
    prima: "Seguici. Si comincia {quando}.",
    oggi:  "Seguici. Oggi si comincia.",
    dopo:  "Seguici. Siamo aperti."
  },

  /* LA RIGA DEL CANTIERE, su Dove siamo. */
  "dove.apertura": {
    prima: "Non siamo ancora aperti: apriamo {quando}. Se passi adesso trovi il cantiere — ma puoi lasciarci l’email qui sotto e ti avvisiamo il giorno giusto.",
    oggi:  "Apriamo oggi: ti aspettiamo dalle {dalle} alle {alle}, in Via Barletta 72D a Santa Rita.",
    dopo:  "La bottega è aperta: passa quando vuoi, gli orari sono qui sotto."
  }
};

window.MONO_ORARI = {
  /* Il titolino sopra l'elenco. Finche' la bottega non ha aperto dice
     che sono previsti; dal giorno che alzi APERTA diventa il secondo. */
  titoloPrima: "Orari dall’apertura",
  titoloDopo: "Quando siamo aperti",

  /* ⭐ I GIORNI DELL'INAUGURAZIONE (7/11/2026).
     Sabato 14 e domenica 15 NON seguono gli orari invernali: sabato si
     apre alle 16:00 perche' e' la festa, domenica solo a pranzo. Scritti
     qui perche' il sito non puo' mostrare l'orario invernale del sabato
     a chi passa il 14 e trovarsi la gente davanti alla porta chiusa.
     ⚠️ SPARISCONO DA SOLI: ogni riga ha la sua `data`, e quando il giorno
     e' passato (a Roma) non viene piu' mostrata. Il 16 novembre restano
     solo gli orari invernali, senza che nessuno debba ricordarsi di
     tornare qui a cancellare niente.
     La riga "Dal 16 novembre" NON e' scritta a mano: e' il giorno dopo
     l'ultima data qui sotto. */
  /* 27/11/2026: i due giorni dell'inaugurazione sono passati — si nascondevano
     già da soli dal 16, qui li ho tolti perché non servono più. Se un giorno
     serve un orario fuori dal normale (una festa, una chiusura, un giorno
     di sola cucina) si rimette una riga qui, con la sua `data`: appare e poi
     sparisce da sola. */
  speciali: [],
  titoloSpeciali: "I primi due giorni",

  /* `breve` serve SOLO alla riga stretta del cartellone in home, dove
     tre giorni per esteso non ci starebbero. Gli orari veri (`fasce`)
     sono scritti una volta sola: la forma corta accorcia i GIORNI, mai
     le ore. */
  /* 🕐 27/11/2026 — ORARI DEFINITIVI (suoi): lunedì CHIUSO · da martedì a
     sabato ORARIO CONTINUATO 12:00–21:00 · domenica solo a pranzo, 11:00–14:00
     (la domenica sera si chiude).
     Prima erano: lunedì 17:30–21:30 e martedì–sabato spezzato
     11:00–14:00 + 17:30–21:30.
     ⚠️ Si scrivono SOLO qui: home, Contatti e Dove siamo li leggono da questa
     lista, e la frase «Quando siete aperti?» pure. Dentro le pagine resta la
     copia di riserva per chi ha JavaScript spento: se cambi qui, cambia anche
     quella (è scritta in index.html, contatti/ e dove-siamo/). */
  righe: [
    { giorni: "Lunedì", breve: "Lun", fasce: "chiuso" },
    { giorni: "Martedì–sabato", breve: "Mar–Sab", fasce: "12:00–21:00" },
    { giorni: "Domenica", breve: "Dom", fasce: "11:00–14:00" }
  ]
};

/* ------------------------------------------------------------
   0-BIS) SCHEDA GOOGLE (Google Business) — ⭐ PUNTO UNICO

   Questo e' l'indirizzo della tua scheda su Google Maps. Tutti i
   tasti del sito che dicono "Apri Google Maps" o "Portami da MONO"
   (sono 9, su home, Contatti, Dove siamo e Social) puntano qui.
   Si cambia SOLO in questa riga: non c'e' nessun indirizzo scritto
   a mano nelle pagine.

   Cosa cambia per chi clicca: prima si apriva Maps su una RICERCA
   dell'indirizzo (uno spillo e basta). Ora si apre la SCHEDA DI
   MONO: nome, orari, foto, recensioni e il tasto per le indicazioni.

   ⚠️ Se lasci le virgolette vuote "", i tasti tornano da soli alla
   ricerca per indirizzo che c'era prima: il sito non si rompe mai.

   ⚠️ Deve essere un indirizzo che contiene  google.com/maps  :
   NON usare la versione corta  maps.app.goo.gl , perche' il sito
   riconosce i link della mappa da quel pezzo di testo (serve anche
   per la scritta "PORTAMI" che segue il dito sul tasto).

   Come ritrovarlo: apri la tua scheda su Google Maps dal computer e
   copia l'indirizzo dalla barra del browser.
   ------------------------------------------------------------ */
window.MONO_MAPS_PLACE = "https://www.google.com/maps/place/Mono+Bottega+Gastronomica/@45.0479235,7.6432628,17z/data=!4m6!3m5!1s0x47886d97e18937fd:0x1f3f57a595a94021!8m2!3d45.0479235!4d7.6432628!16s%2Fg%2F11ntg6mdfk";

/* ------------------------------------------------------------
   1) FORMSPREE — 🔌 NON SERVE PIU', lasciare vuoto

   ⚠️ Superato dal 24/7: la raccolta email ora la fa l'APP (vedi
   1-BIS qui sotto), che non ha tetti mensili e tiene i dati in casa.
   Questa casella resta solo come terza scorta: NON riempirla senza
   parlarne, o si finirebbe con le iscrizioni in due posti diversi.

   Come si fa (5 minuti):
     1. vai su  formspree.io  e crea un account gratuito
     2. crea un nuovo form, come destinatario metti
        monobottega@gmail.com
     3. ti danno un indirizzo tipo  https://formspree.io/f/abcdwxyz
     4. incollalo qui sotto fra le virgolette
   ------------------------------------------------------------ */
window.MONO_NEWSLETTER_ENDPOINT = "";

/* ------------------------------------------------------------
   1-BIS) ⭐⭐ APP MONO — QUESTA E' LA STRADA ATTIVA (dal 24/7)

   Le iscrizioni "Avvisami all'apertura" entrano DIRETTAMENTE nell'app
   (app.monobottega.it), dentro il CRM, come contatti con consenso
   marketing. Nessun servizio esterno, nessun tetto, nessun account
   in piu': i dati sono tuoi e stanno dove stanno tutti gli altri.

   Dove le ritrovi:
     - Admin  > "Lista apertura"  = elenco completo + Scarica CSV
     - Counter> "Lista apertura"  = SOLO il numero, mai le email
       (al banco serve sapere che e' arrivata roba da segnalarti)

   Se un giorno vuoi spegnerla: si spegne dal lato APP, mettendo
   LISTA_APERTURA_ENABLED = false in lib/flags.ts. Il sito se ne
   accorge da solo e ripiega sulla mail: non si perde nessuno.
   ------------------------------------------------------------ */
window.MONO_APP_WAITLIST_ENDPOINT = "https://app.monobottega.it/api/waitlist";

/* ------------------------------------------------------------
   1-TER) MODULO GOOGLE — 🔌 SCORTA, OGGI SPENTA
   Preparato e provato il 24/7, poi messo da parte: Google vive
   FUORI dall'app, quindi i dipendenti avrebbero dovuto aprire un
   link esterno con un altro account, e l'app non poteva essere
   avvisata delle nuove iscrizioni. L'app fa tutto meglio.

   Il modulo esiste ancora ed e' valido: si chiama "LISTA EVENTI MONO".
   Indirizzo, numero del campo e account proprietario NON stanno piu'
   qui — questo file lo scarica il browser di chiunque apra il sito.
   (29/7: tolti da qui e messi al sicuro fuori dal sito. Prima c'erano.)

   ⚠️ Sotto restano VUOTI di proposito: vuoti = spento.
   Nota storica: il modulo Google era stato scelto al posto di
   Formspree perche' Formspree gratis si ferma a 50 email al mese.
   Poi e' arrivata la strada dell'app, che le batte entrambe.

   ⚠️ SE UN GIORNO LO RIACCENDI e rifai il modulo da capo, servono
   due cose nuove: l'indirizzo (finisce sempre in /formResponse,
   NON in /viewform) e il numero del campo, diverso per ogni modulo.
   E "Visualizzazione intervistato" DEVE stare su "Chiunque abbia il
   link", altrimenti Google chiede il login e non si iscrive nessuno.
   ------------------------------------------------------------ */
window.MONO_GFORM_ACTION = "";
window.MONO_GFORM_FIELD = "";

/* ------------------------------------------------------------
   2) STATISTICHE DEL SITO — SCEGLI UNA DELLE DUE

   ⭐ CONSIGLIATA: 2A — statistiche SENZA COOKIE (niente banner)
   ------------------------------------------------------------

   2A) CLOUDFLARE WEB ANALYTICS  (gratis, senza cookie)

   Ti dice: quante visite, da dove arrivano, quali pagine guardano,
   quanto ci mette a caricare. Non usa cookie e non segue le persone
   fuori dal sito: per legge NON serve il banner di consenso.

   Come si fa (5 minuti):
     1. vai su  dash.cloudflare.com  e crea un account gratuito
     2. nel menu scegli  Analytics & Logs  >  Web Analytics
     3. premi "Add a site" e scrivi  monobottega.it
     4. ti danno un "token" (una sequenza di lettere e numeri)
     5. incollalo qui sotto fra le virgolette
   ------------------------------------------------------------ */
window.MONO_CF_TOKEN = "49cdcc2e80cf458db73629f60acd9a34";

/* ------------------------------------------------------------
   2B) GOOGLE ANALYTICS 4  (gratis, ma CON cookie)

   Più dettagliato del precedente (percorsi, conversioni, pubblico).
   Il tracciamento dei bottoni è GIÀ scritto dentro il sito: manca
   solo il codice che collega tutto al tuo account.

   ⚠️ ATTENZIONE: usa i cookie e in Italia i cookie di statistica
   richiedono il BANNER DI CONSENSO. Se accendi questo senza banner
   sei fuori norma. Parlane con me prima: ti preparo il banner.

   Come si fa:
     1. vai su  analytics.google.com  con l'account Google di MONO
     2. crea una proprietà per monobottega.it
     3. ti danno un codice che inizia con  G-  (es. G-AB12CD34EF)
     4. incollalo qui sotto fra le virgolette
   ------------------------------------------------------------ */
window.MONO_GA4_ID = "";


/* ============================================================
   Da qui in giù non serve toccare niente.
   ============================================================ */
/* 2A — Cloudflare Web Analytics (senza cookie) */
(function () {
  var token = window.MONO_CF_TOKEN;
  if (!token || !/^[a-z0-9]{16,}$/i.test(token)) return; // spento finché non c'è il token
  var s = document.createElement("script");
  s.defer = true;
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.setAttribute("data-cf-beacon", JSON.stringify({ token: token }));
  document.head.appendChild(s);
})();

/* 2B — Google Analytics 4 (con cookie: serve il banner) */
(function () {
  var id = window.MONO_GA4_ID;
  if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return; // spento finché non c'è il codice

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", id, { anonymize_ip: true });
})();
